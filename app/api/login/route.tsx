import { NextResponse } from 'next/server';
import * as Yup from 'yup';
import jwt from 'jsonwebtoken';

// 1. Update Schema to validate 'username' instead of 'email'
const loginSchema = Yup.object().shape({
  username: Yup.string().required('Username is required'),
  password: Yup.string().min(6).required('Password is required'),
});

// 2. Update Mock User with 'admin' username
const MOCK_USER = {
  id: 'user_12345',
  name: 'Admin User',
  username: 'admin', // Set username to admin
  // This hash represents 'admin123' (in a real app, you generate this using bcrypt)
  passwordHash: '$2a$10$...'
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 3. Validate data
    try {
      await loginSchema.validate(body);
    } catch (err: any) {
      return NextResponse.json({ message: err.errors[0] }, { status: 400 });
    }

    // 4. Destructure username instead of email
    const { username, password } = body;

    // 5. Check if username matches 'admin'
    const user = username === MOCK_USER.username ? MOCK_USER : null;

    // 6. Check if password matches 'admin123'
    const isMockMatch = password === 'admin123';

    if (!user || !isMockMatch) {
      return NextResponse.json(
        { message: 'Invalid username or password' },
        { status: 401 }
      );
    }

    // 7. Generate Token with username payload
    const token = jwt.sign(
      {
        userId: user.id,
        username: user.username
      },
      process.env.JWT_SECRET || 'default_secret_key', // Ensure a fallback or env var exists
      { expiresIn: '1d' }
    );

    return NextResponse.json({
      message: 'Login successful',
      token: token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}