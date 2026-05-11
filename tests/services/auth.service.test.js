const prismaPath = require.resolve('../../src/config/prisma');

describe('auth.service', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  test('register creates a user when email not taken', async () => {
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({ id: '1', email: 'a@b.com' }),
      },
    };
    jest.doMock(prismaPath, () => mockPrisma);
    const bcrypt = require('bcrypt');
    jest.spyOn(bcrypt, 'hash').mockResolvedValue('hashed');

    const authService = require('../../src/services/auth.service');

    const user = await authService.register('a@b.com', 'pass');
    expect(user).toEqual({ id: '1', email: 'a@b.com' });
    expect(mockPrisma.user.create).toHaveBeenCalled();
  });

  test('login returns user and token when credentials valid', async () => {
    const mockUser = { id: '1', email: 'a@b.com', password: 'hashed', role: 'USER' };
    const mockPrisma = {
      user: { findUnique: jest.fn().mockResolvedValue(mockUser) },
    };
    jest.doMock(prismaPath, () => mockPrisma);
    const bcrypt = require('bcrypt');
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
    const jwt = require('jsonwebtoken');
    jest.spyOn(jwt, 'sign').mockReturnValue('token');

    const authService = require('../../src/services/auth.service');
    const result = await authService.login('a@b.com', 'pass');
    expect(result).toHaveProperty('token', 'token');
    expect(result.user).toEqual(mockUser);
  });
});
