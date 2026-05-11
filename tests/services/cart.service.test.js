const prismaPath = require.resolve('../../src/config/prisma');

describe('cart.service', () => {
  beforeEach(() => jest.resetModules());

  test('addToCart creates cart and item when none exists', async () => {
    const mockPrisma = {
      cart: { findUnique: jest.fn().mockResolvedValue(null), create: jest.fn().mockResolvedValue({ id: 'c1' }) },
      cartItem: { findUnique: jest.fn().mockResolvedValue(null), create: jest.fn().mockResolvedValue({ id: 'ci1' }) },
    };
    jest.doMock(prismaPath, () => mockPrisma);
    const svc = require('../../src/services/cart.service');
    const res = await svc.addToCart('u1', 'p1', 2);
    expect(res).toEqual({ id: 'ci1' });
    expect(mockPrisma.cart.create).toHaveBeenCalled();
    expect(mockPrisma.cartItem.create).toHaveBeenCalled();
  });
});
