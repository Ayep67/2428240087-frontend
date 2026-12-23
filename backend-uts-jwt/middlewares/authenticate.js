const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

module.exports = async function authenticate(req, res, next) {
  const authorization = req.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Token JWT tidak ditemukan. Silakan login.' });
  }

  try {
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET belum dikonfigurasi');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.sub);
    if (!user) return res.status(401).json({ message: 'Akun untuk token ini tidak ditemukan.' });
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token tidak valid atau sudah kedaluwarsa.' });
  }
};
