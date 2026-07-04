import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secretKey = process.env.JWT_SECRET_KEY;

export const generateToken = (userData) => {
  const user = { id: userData.id, email: userData.email };
  return jwt.sign(user, secretKey, { expiresIn: '1h' });
};
