import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth-service/src/auth/auth.service';
import { PrismaService } from '../auth-service/src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;

  beforeEach(async () => {
  const module: TestingModule = await Test.createTestingModule({
    providers: [
      AuthService,
      PrismaService,
      {
        provide: JwtService,
        useValue: new JwtService({ secret: 'test_secret' }), // clé fictive pour les tests
      },
    ],
  }).compile();

  service = module.get<AuthService>(AuthService);
  prisma = module.get<PrismaService>(PrismaService);
});


  describe('register', () => {
    it('should create a new user with hashed password', async () => {
      prisma.user.findUnique = jest.fn().mockResolvedValue(null);
      prisma.user.create = jest.fn().mockResolvedValue({
        id: '1',
        email: 'test@test.com',
        password: await argon2.hash('StrongPass1!'),
        role: 'OPERATOR',
      });

      const result = await service.register({
        email: 'test@test.com',
        password: 'StrongPass1!',
      });

      expect(result.user.email).toBe('test@test.com');
      expect(await argon2.verify(result.user.password, 'StrongPass1!')).toBe(true);
    });

    it('should throw if email already exists', async () => {
      prisma.user.findUnique = jest.fn().mockResolvedValue({ id: '1', email: 'test@test.com' });

      await expect(
        service.register({ email: 'test@test.com', password: 'StrongPass1!' }),
      ).rejects.toThrow('Email already in use');
    });
  });

  describe('login', () => {
    it('should return token if credentials are valid', async () => {
      const hashed = await argon2.hash('StrongPass1!');
      prisma.user.findUnique = jest.fn().mockResolvedValue({
        id: '1',
        email: 'test@test.com',
        password: hashed,
        role: 'OPERATOR',
      });

      const result = await service.login({
        email: 'test@test.com',
        password: 'StrongPass1!',
      });

      expect(result.accessToken).toBeDefined();
      expect(result.user.email).toBe('test@test.com');
    });

    it('should throw if credentials are invalid', async () => {
      prisma.user.findUnique = jest.fn().mockResolvedValue(null);

      await expect(
        service.login({ email: 'wrong@test.com', password: 'StrongPass1!' }),
      ).rejects.toThrow('Invalid credentials');
    });
  });

  describe('updateRole', () => {
    it('should update user role', async () => {
      prisma.user.update = jest.fn().mockResolvedValue({
        id: '1',
        email: 'test@test.com',
        role: 'ADMIN',
      });

      const result = await service.updateRole('1', 'ADMIN');
      expect(result.role).toBe('ADMIN');
    });
  });
});
