const Kategori = require('../models/kategoriModel');
const Produk = require('../models/produkModel');

exports.create = async (req, res) => {
  try {
    const kode = String(req.body.kode || '').trim().toUpperCase();
    const nama = String(req.body.nama || '').trim();

    if (!kode || !nama) {
      return res.status(400).json({ message: 'Kode dan nama kategori wajib diisi.' });
    }
    if (!/^[A-Za-z0-9_-]+$/.test(kode)) {
      return res.status(400).json({ message: 'Kode hanya boleh berisi huruf, angka, strip, atau garis bawah.' });
    }

    const existing = await Kategori.findOne({ kode });
    if (existing) {
      return res.status(409).json({ message: 'Kode kategori sudah digunakan.' });
    }

    const kategori = await Kategori.create({ kode, nama });
    res.status(201).json(kategori);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Kode kategori sudah digunakan.' });
    }
    res.status(400).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  res.json(await Kategori.find().sort({ nama: 1 }));
};

exports.update = async (req, res) => {
  try {
    const kode = String(req.body.kode || '').trim().toUpperCase();
    const nama = String(req.body.nama || '').trim();

    if (!kode || !nama) {
      return res.status(400).json({ message: 'Kode dan nama kategori wajib diisi.' });
    }
    if (!/^[A-Za-z0-9_-]+$/.test(kode)) {
      return res.status(400).json({ message: 'Kode hanya boleh berisi huruf, angka, strip, atau garis bawah.' });
    }

    const existing = await Kategori.findOne({ kode, _id: { $ne: req.params.id } });
    if (existing) {
      return res.status(409).json({ message: 'Kode kategori sudah digunakan.' });
    }

    const kategori = await Kategori.findByIdAndUpdate(
      req.params.id,
      { kode, nama },
      { returnDocument: 'after', runValidators: true }
    );
    if (!kategori) {
      return res.status(404).json({ message: 'Kategori tidak ditemukan.' });
    }
    res.json(kategori);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Kode kategori sudah digunakan.' });
    }
    res.status(400).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  const jumlahProduk = await Produk.countDocuments({ kategoriId: req.params.id });
  if (jumlahProduk > 0) {
    return res.status(409).json({
      message: `Kategori tidak dapat dihapus karena digunakan oleh ${jumlahProduk} produk.`,
    });
  }

  const kategori = await Kategori.findByIdAndDelete(req.params.id);
  if (!kategori) {
    return res.status(404).json({ message: 'Kategori tidak ditemukan.' });
  }
  res.status(204).send();
};