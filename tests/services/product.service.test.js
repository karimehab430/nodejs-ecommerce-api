const prismaPath = require.resolve('../../src/config/prisma');

describe('product.service', () => {
  beforeEach(() => jest.resetModules());

  test('createProduct delegates to prisma', async () => {
    const mockPrisma = { product: { create: jest.fn().mockResolvedValue({ id: 'p1' }) } };
    jest.doMock(prismaPath, () => mockPrisma);
    const svc = require('../../src/services/product.service');
    const res = await svc.createProduct({ name: 'x' });
    expect(res).toEqual({ id: 'p1' });
    expect(mockPrisma.product.create).toHaveBeenCalledWith({ data: { name: 'x' } });
  });

  test('getProducts uses order desc', async () => {
    const mockPrisma = { product: { findMany: jest.fn().mockResolvedValue([]) } };
    jest.doMock(prismaPath, () => mockPrisma);
    const svc = require('../../src/services/product.service');
    const res = await svc.getProducts();
    expect(Array.isArray(res)).toBe(true);
    expect(mockPrisma.product.findMany).toHaveBeenCalledWith({ orderBy: { createdAt: 'desc' } });
  });
});
