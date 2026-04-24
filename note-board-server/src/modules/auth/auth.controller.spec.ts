import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { SignupDTO } from './dto/signup.dto';
import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';

// Mock the AuthService
const mockAuthService = {
  signIn: jest.fn(),
  signUp: jest.fn(),
};

describe('Test Auth APIs...', () => {
  let app: NestFastifyApplication;
  let authService: AuthService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compile();

    app = moduleFixture.createNestApplication<NestFastifyApplication>(
      new FastifyAdapter(),
    );

    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

    await app.init();
    await app.getHttpAdapter().getInstance().ready();
    authService = moduleFixture.get<AuthService>(AuthService);
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /auth/signin', () => {
    it('✅ should return 200 and token+user when valid bearer token is provided', async () => {
      const token = 'valid.firebase.token';
      const fakeUser = { id: '123', email: 'test@example.com', fullname: 'Test User' };
      const serviceResponse = { token, user: fakeUser };
      mockAuthService.signIn.mockResolvedValue(serviceResponse);

      const response = await request(app.getHttpServer())
        .post('/auth/signin')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body).toEqual({
        message: 'Logged In successfully',
        token,
        user: fakeUser,
      });
      expect(mockAuthService.signIn).toHaveBeenCalledWith(token);
    });

    it('❌ should return 400 when Authorization header is missing', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/signin')
        .expect(400);

      expect(response.body.message).toBe('Authorization token is required');
      expect(mockAuthService.signIn).not.toHaveBeenCalled();
    });

    it('❌ should return 400 when Authorization header has no Bearer prefix', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/signin')
        .set('Authorization', null)
        .expect(400);

      expect(response.body.message).toBe('Authorization token is required');
      expect(mockAuthService.signIn).not.toHaveBeenCalled();
    });

    it('❌ should return 400 when token is empty after Bearer', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/signin')
        .set('Authorization', 'Bearer ')
        .expect(400);

      expect(response.body.message).toBe('Authorization token is required');
    });
  });

  describe('POST /auth/signup', () => {
    const validSignupDto: SignupDTO = {
      email: 'test@example.com',
      password: 'secret123',
      fullname: 'John Doe',
    };

    it('✅ should return 201 and created user for valid DTO', async () => {
      const fakeUserRecord = {
        uid: 'abc123',
        email: validSignupDto.email,
        displayName: validSignupDto.fullname,
      };
      mockAuthService.signUp.mockResolvedValue(fakeUserRecord);

      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(validSignupDto)
        .expect(201);

      expect(response.body).toEqual({
        message: 'User created successfully',
        user: fakeUserRecord,
      });
      expect(mockAuthService.signUp).toHaveBeenCalledWith(validSignupDto);
    });

    // // ---- DTO validation tests (thanks to ValidationPipe) ----
    it('❌ should return 400 when email is missing', async () => {
      const invalidDto = { password: 'secret123', fullname: 'John' };
      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(invalidDto)
        .expect(400);

      expect(response.body.message).toContain('email should not be empty');
      expect(response.body.message).toContain('email must be an email');
      expect(mockAuthService.signUp).not.toHaveBeenCalled();
    });

    it('❌ should return 400 when email is not a valid email', async () => {
      const invalidDto = { ...validSignupDto, email: 'not-an-email' };
      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(invalidDto)
        .expect(400);

      expect(response.body.message).toContain('email must be an email');
      expect(mockAuthService.signUp).not.toHaveBeenCalled();
    });

    it('❌ should return 400 when password is shorter than 6 characters', async () => {
      const invalidDto = { ...validSignupDto, password: '123' };
      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(invalidDto)
        .expect(400);

      expect(response.body.message).toContain('password must be longer than or equal to 6 characters');
      expect(mockAuthService.signUp).not.toHaveBeenCalled();
    });

    it('❌ should return 400 when fullname is too short (< 2)', async () => {
      const invalidDto = { ...validSignupDto, fullname: 'J' };
      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(invalidDto)
        .expect(400);

      expect(response.body.message).toContain('fullname must be longer than or equal to 2 characters');
      expect(mockAuthService.signUp).not.toHaveBeenCalled();
    });

    it('❌ should return 400 when fullname is not a string', async () => {
      const invalidDto = { ...validSignupDto, fullname: 123 };
      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(invalidDto)
        .expect(400);

      expect(response.body.message).toContain('fullname must be a string');
    });

    it('❌ should propagate service error (e.g., duplicate email)', async () => {
      const error = new BadRequestException('Email already exists');
      mockAuthService.signUp.mockRejectedValue(error);

      const response = await request(app.getHttpServer())
        .post('/auth/signup')
        .send(validSignupDto)
        .expect(400);

      expect(response.body.message).toContain('Email already exists');
      expect(mockAuthService.signUp).toHaveBeenCalledWith(validSignupDto);
    });
  });
});

