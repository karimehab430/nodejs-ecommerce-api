const prismaPath = require.resolve('../../src/config/prisma');

describe('order.service', () => {
  beforeEach(() => jest.resetModules());

  test('getMyOrders calls prisma with userId', async () => {
    const mockPrisma = { order: { findMany: jest.fn().mockResolvedValue([]) } };
    jest.doMock(prismaPath, () => mockPrisma);
    const svc = require('../../src/services/order.service');
    const res = await svc.getMyOrders('u1');
    expect(Array.isArray(res)).toBe(true);
    expect(mockPrisma.order.findMany).toHaveBeenCalledWith({ where: { userId: 'u1' }, include: { items: { include: { product: true } } }, orderBy: { createdAt: 'desc' } });
  });
});
