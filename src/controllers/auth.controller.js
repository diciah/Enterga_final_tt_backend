import { generateToken } from '../data/token.js';

export async function login(req, res) {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@gmail.com';
  const adminPassword = process.env.ADMIN_PASSWORD || '123456';

  if (email === adminEmail && password === adminPassword) {
    const token = generateToken({ id: 1, email });
    return res.status(200).json({ token });
  }

  return res.status(401).json({ message: 'Credenciales inválidas' });
}
