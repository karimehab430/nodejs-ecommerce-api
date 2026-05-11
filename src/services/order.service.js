const prisma = require("../config/prisma");

exports.createOrder = async (userId, items) => {
  let total = 0;

  const orderItems = await Promise.all(
    items.map(async (item) => {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) throw new Error("Product not found");

      if (product.stock < item.quantity)
        throw new Error(`Not enough stock for ${product.name}`);

      total += product.price * item.quantity;

      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      };
    }),
  );

  const order = await prisma.$transaction(async (tx) => {
    const newOrder = await tx.order.create({
      data: {
        userId,
        total,
        items: {
          create: orderItems,
        },
      },
      include: { items: true },
    });
    for (const item of items) {
      await tx.product.updateMany({
        where: { id: item.productId, stock: { gte: item.quantity } },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }
    return newOrder;
  });
  return order;
};

exports.getMyOrders = async (userId) => {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

exports.getAllOrders = async () => {
  return prisma.order.findMany({
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};

exports.updateOrderStatus = async (OrderId, status) => {
  return prisma.order.update({
    where: { id: OrderId },
    data: { status },
  });
};

exports.cancelOrder = async (orderId, userId) => {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) throw new Error("Order not found");

    if (order.userId !== userId) throw new Error("Unauthorized");

    if (order.status !== "PENDING") throw new Error("Cannot cancel this order");

    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            increment: item.quantity,
          },
        },
      });
    }
    return tx.order.update({
      where: { id: orderId },
      data: { status: "CANCELLED" },
    });
  });
};

exports.checkout = async (userId) => {
  return prisma.$transaction(async (tx) => {
    const cart = await tx.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    const order = await exports.createOrder(userId, cart.items);

    await tx.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return order;
  });
};
