import { useEffect, useState } from 'react';
import { FolderKanban, Plus, RefreshCw, X } from 'lucide-react';
import { categoryApi } from '../api/categoryApi';
import { useAuth } from '../auth/AuthContext';
import Alert from '../components/Alert';

export default function Categories() {
  const { isAdmin } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ kode: '', nama: '' });
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true); setError('');
    try { setCategories(await categoryApi.list()); }
    catch (err) { setError(err.response?.data?.message || 'Tidak dapat mengambil kategori.'); }
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  function openCreate() {
    setForm({ kode: '', nama: '' });
    setFormError('');
    setModalOpen(true);
  }

  async function submit(event) {
    event.preventDefault();
    setFormError('');
    const kode = form.kode.trim();
    const nama = form.nama.trim();
    if (!kode || !nama) return setFormError('Kode dan nama kategori wajib diisi.');

    setBusy(true);
    try {
      await categoryApi.create({ kode: kode.toUpperCase(), nama });
      setModalOpen(false);
      setNotice('Kategori berhasil ditambahkan.');
      await load();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Gagal menambahkan kategori.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <div className="page-heading"><div><span className="eyebrow">MASTER DATA</span><h1>Kategori</h1><p>Daftar kategori yang digunakan untuk mengelompokkan produk.</p></div><div className="action-row">{isAdmin && <button className="primary-button" onClick={openCreate}><Plus size={17} /> Tambah kategori</button>}<button className="secondary-button" onClick={load} disabled={loading}><RefreshCw size={16} /> Segarkan</button></div></div>
    <Alert>{error}</Alert>
    {notice && <div className="notice-line"><Alert type="success">{notice}</Alert><button className="notice-close" onClick={() => setNotice('')} aria-label="Tutup notifikasi"><X size={16} /></button></div>}
    <section className="category-grid">
      {loading ? <div className="content-card empty-state"><span className="spinner" />Memuat kategori...</div> : categories.length === 0 ? <div className="content-card empty-state"><FolderKanban size={25} /><strong>Belum ada kategori</strong></div> : categories.map((item) => <article className="category-card" key={item._id}><div className="category-icon"><FolderKanban size={20} /></div><span className="code-chip">{item.kode}</span><h3>{item.nama}</h3><small>Referensi kategori produk</small></article>)}
    </section>
    <div className="permission-note"><span className="permission-key">i</span><span>Semua pengguna dapat melihat kategori. Hanya akun admin yang dapat menambahkan kategori.</span></div>

    {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="category-modal-title">
        <div className="modal-heading"><div><span className="eyebrow">MASTER DATA</span><h2 id="category-modal-title">Tambah kategori</h2></div><button className="square-button" onClick={() => setModalOpen(false)} aria-label="Tutup"><X size={18} /></button></div>
        <Alert>{formError}</Alert>
        <form onSubmit={submit} className="modal-form">
          <div className="form-grid">
            <div><label htmlFor="category-code">Kode kategori</label><input id="category-code" value={form.kode} onChange={(event) => setForm((current) => ({ ...current, kode: event.target.value }))} placeholder="ELEKTRONIK" maxLength={30} required /></div>
            <div><label htmlFor="category-name">Nama kategori</label><input id="category-name" value={form.nama} onChange={(event) => setForm((current) => ({ ...current, nama: event.target.value }))} placeholder="Elektronik" maxLength={100} required /></div>
          </div>
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Batal</button><button className="primary-button" disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan kategori'}</button></div>
        </form>
      </section>
    </div>}
  </>;
}
