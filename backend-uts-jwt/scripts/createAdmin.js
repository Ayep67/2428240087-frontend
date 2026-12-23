require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/userModel');

async function main() {
  const { DB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'Administrator' } = process.env;
  if (!DB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Isi DB_URI, ADMIN_EMAIL, dan ADMIN_PASSWORD di .env sebelum menjalankan npm run create:admin');
  }
  if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD minimal 8 karakter.');

  await mongoose.connect(DB_URI);
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    existing.nama = ADMIN_NAME;
    existing.role = 'admin';
    existing.password = ADMIN_PASSWORD;
    await existing.save();
    console.log(`Akun ${email} diperbarui menjadi admin.`);
  } else {
    const user = await User.create({ nama: ADMIN_NAME, email, password: ADMIN_PASSWORD, role: 'admin' });
    console.log(`Akun admin ${user.email} berhasil dibuat.`);
  }
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error.message);
  try { await mongoose.disconnect(); } catch { /* no-op */ }
  process.exit(1);
});
