const prisma = require("../config/prisma");

exports.createProduct = async (data) => {
  return prisma.product.create({
    data,
  });
};

exports.getProducts = async () => {
  return prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
};

exports.getProductbyId = async (id) => {
  return prisma.product.findUnique({
    where: { id },
  });
};

exports.updateProduct = async (id, data) => {
  return prisma.product.update({
    where: { id },
    data,
  });
};

exports.deleteProduct = async (id) => {
  return prisma.product.delete({
    where: { id },
  });
};
