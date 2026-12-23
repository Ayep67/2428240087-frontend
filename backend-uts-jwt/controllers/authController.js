const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

function createToken(user) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET belum dikonfigurasi pada .env');
  return jwt.sign(
    { sub: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
}

exports.register = async (req, res) => {
  const { nama, email, password } = req.body || {};
  if (!nama || !email || !password) {
    return res.status(400).json({ message: 'nama, email, dan password wajib diisi' });
  }
  if (String(nama).trim().length < 2) {
    return res.status(400).json({ message: 'nama minimal 2 karakter' });
  }
  if (!/^\S+@\S+\.\S+$/.test(String(email))) {
    return res.status(400).json({ message: 'format email tidak valid' });
  }
  if (String(password).length < 8) {
    return res.status(400).json({ message: 'password minimal 8 karakter' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = await User.findOne({ email: normalizedEmail });
  if (exists) return res.status(409).json({ message: 'email sudah terdaftar' });

  const user = await User.create({ nama: String(nama).trim(), email: normalizedEmail, password: String(password), role: 'user' });
  return res.status(201).json({ message: 'Registrasi berhasil', user: user.toSafeObject() });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'email dan password wajib diisi' });

  const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(String(password)))) {
    return res.status(401).json({ message: 'email atau password salah' });
  }

  return res.json({ message: 'Login berhasil', token: createToken(user), user: user.toSafeObject() });
};

exports.me = async (req, res) => res.json({ user: req.user.toSafeObject() });
