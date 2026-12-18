
import { describe, expect, it } from '@jest/globals';
import User from '../../src/models/User.js';

describe('User model', () => {
  it('accepts a valid user', async () => {
    const user = new User({
      name: 'Test Student',
      email: 'student@example.com',
      password: 'password123',
    });

    await expect(user.validate()).resolves.toBeUndefined();
  });

  it('requires name, email and password', async () => {
    const user = new User({});

    await expect(user.validate()).rejects.toMatchObject({
      errors: {
        name: expect.anything(),
        email: expect.anything(),
        password: expect.anything(),
      },
    });
  });

  it('does not allow names shorter than 2 characters', async () => {
    const user = new User({
      name: 'A',
      email: 'student@example.com',
      password: 'password123',
    });

    await expect(user.validate()).rejects.toMatchObject({
      errors: {
        name: expect.anything(),
      },
    });
  });

  it('marks email as unique and password as excluded by default', () => {
    expect(User.schema.path('email').options.unique).toBe(true);
    expect(User.schema.path('password').options.select).toBe(false);
  });
});
