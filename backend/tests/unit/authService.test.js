jest.mock('../../app/models/userModel');
jest.mock('bcrypt');
jest.mock('jsonwebtoken');

const bcrypt    = require('bcrypt');
const jwt       = require('jsonwebtoken');
const userModel = require('../../app/models/userModel');
const authService = require('../../app/services/authService');

const user = (overrides = {}) => ({
  user_id: 1,
  username: 'janedoe',
  password_hash: 'hashed-secret123',
  full_name: 'Jane Doe',
  created_at: '2026-07-01T00:00:00.000Z',
  ...overrides,
});

beforeEach(() => {
  jest.clearAllMocks();
  process.env.JWT_SECRET = 'test-secret';
});

describe('authService.register', () => {
  it('rejects when the username is already taken', async () => {
    userModel.findByUsername.mockResolvedValue({ rows: [user()] });

    await expect(
      authService.register({ username: 'janedoe', password: 'secret123', full_name: 'Jane Doe' })
    ).rejects.toMatchObject({ statusCode: 409 });

    expect(userModel.insert).not.toHaveBeenCalled();
  });

  it('hashes the password and creates the user', async () => {
    userModel.findByUsername.mockResolvedValue({ rows: [] });
    bcrypt.hash.mockResolvedValue('hashed-secret123');
    userModel.insert.mockResolvedValue({ rows: [user()] });

    const result = await authService.register({
      username: 'janedoe', password: 'secret123', full_name: 'Jane Doe',
    });

    expect(bcrypt.hash).toHaveBeenCalledWith('secret123', 12);
    expect(userModel.insert).toHaveBeenCalledWith({
      username: 'janedoe', password_hash: 'hashed-secret123', full_name: 'Jane Doe',
    });
    expect(result).toEqual(user());
  });
});

describe('authService.login', () => {
  it('rejects when the username does not exist', async () => {
    userModel.findByUsername.mockResolvedValue({ rows: [] });

    await expect(
      authService.login({ username: 'nobody', password: 'secret123' })
    ).rejects.toMatchObject({ statusCode: 401 });

    expect(bcrypt.compare).not.toHaveBeenCalled();
  });

  it('rejects when the password is invalid', async () => {
    userModel.findByUsername.mockResolvedValue({ rows: [user()] });
    bcrypt.compare.mockResolvedValue(false);

    await expect(
      authService.login({ username: 'janedoe', password: 'wrong' })
    ).rejects.toMatchObject({ statusCode: 401 });

    expect(jwt.sign).not.toHaveBeenCalled();
  });

  it('returns the user (without password_hash) and a signed token on success', async () => {
    userModel.findByUsername.mockResolvedValue({ rows: [user()] });
    bcrypt.compare.mockResolvedValue(true);
    jwt.sign.mockReturnValue('signed.jwt.token');

    const result = await authService.login({ username: 'janedoe', password: 'secret123' });

    expect(jwt.sign).toHaveBeenCalledWith(
      { user_id: 1, username: 'janedoe' },
      'test-secret',
      { expiresIn: '8h' }
    );
    expect(result.token).toBe('signed.jwt.token');
    expect(result.user).not.toHaveProperty('password_hash');
    expect(result.user.username).toBe('janedoe');
  });
});

describe('authService.getMe', () => {
  it('rejects when the user does not exist', async () => {
    userModel.findById.mockResolvedValue({ rows: [] });

    await expect(authService.getMe(999)).rejects.toMatchObject({ statusCode: 404 });
  });

  it('returns the user when found', async () => {
    userModel.findById.mockResolvedValue({ rows: [user()] });

    const result = await authService.getMe(1);

    expect(result).toEqual(user());
  });
});
