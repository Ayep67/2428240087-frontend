// Menambahkan contoh kategori dan produk tanpa menghapus data yang sudah ada.
require('dotenv').config();
const mongoose = require('mongoose');
const Kategori = require('./models/kategoriModel');
const Produk = require('./models/produkModel');

async function main() {
  if (!process.env.DB_URI) throw new Error('DB_URI belum diatur pada .env');
  await mongoose.connect(process.env.DB_URI);

  const kategoriData = [
    { kode: 'ELK', nama: 'Elektronik' },
    { kode: 'AKS', nama: 'Aksesori' },
    { kode: 'RMT', nama: 'Rumah Tangga' },
  ];
  const kategori = {};
  for (const item of kategoriData) {
    kategori[item.kode] = await Kategori.findOneAndUpdate(
      { kode: item.kode }, { $setOnInsert: item }, { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  const produkData = [
    { sku: 'ELK-001', nama: 'Monitor 24 inci', harga: 1850000, garansi: '1 tahun', spesifikasi: { daya: '35 watt', warna: 'Hitam' }, kategoriId: kategori.ELK._id },
    { sku: 'AKS-001', nama: 'Keyboard Wireless', harga: 275000, garansi: '6 bulan', spesifikasi: { daya: 'USB-C', warna: 'Abu-abu' }, kategoriId: kategori.AKS._id },
    { sku: 'RMT-001', nama: 'Lampu Meja LED', harga: 125000, garansi: '3 bulan', spesifikasi: { daya: '8 watt', warna: 'Putih' }, kategoriId: kategori.RMT._id },
  ];
  for (const item of produkData) {
    await Produk.findOneAndUpdate({ sku: item.sku }, { $setOnInsert: item }, { upsert: true, new: true, setDefaultsOnInsert: true });
  }
  console.log('Seed kategori dan produk contoh selesai. Data lama tidak dihapus.');
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error.message);
  try { await mongoose.disconnect(); } catch { /* no-op */ }
  process.exit(1);
});
