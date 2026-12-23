import { useEffect, useMemo, useState } from 'react';
import { Edit3, Plus, Search, Trash2, X, Package, RefreshCw } from 'lucide-react';
import { productApi } from '../api/productApi';
import { categoryApi } from '../api/categoryApi';
import { useAuth } from '../auth/AuthContext';
import Alert from '../components/Alert';

const blankForm = {
  sku: '', nama: '', harga: '', garansi: '',
  spesifikasi: { daya: '', warna: '' }, kategoriId: '',
};

export default function Products() {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pageInfo, setPageInfo] = useState({ page: 1, total: 0, totalPages: 1, limit: 10 });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankForm);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadProducts(nextPage = pageInfo.page) {
    setLoading(true);
    try {
      const params = { page: nextPage, limit: pageInfo.limit };
      if (category) params.kategori = category;
      const result = await productApi.list(params);
      setProducts(result.data || []);
      setPageInfo({ page: result.page || nextPage, total: result.total || 0, totalPages: result.totalPages || 1, limit: result.limit || 10 });
    } catch (err) {
      setNotice(err.response?.data?.message || 'Gagal memuat produk.');
    } finally { setLoading(false); }
  }

  async function loadCategories() {
    try { setCategories(await categoryApi.list()); }
    catch (err) { setNotice(err.response?.data?.message || 'Gagal memuat kategori.'); }
  }

  useEffect(() => { loadCategories(); }, []);
  useEffect(() => { loadProducts(1); }, [category]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((item) => [item.nama, item.sku, item.kategoriId?.nama].some((value) => String(value || '').toLowerCase().includes(query)));
  }, [products, search]);

  function openCreate() {
    setEditing(null); setForm(blankForm); setFormError(''); setModalOpen(true);
  }
  function openEdit(item) {
    setEditing(item);
    setForm({
      sku: item.sku || '', nama: item.nama || '', harga: String(item.harga ?? ''), garansi: item.garansi || '',
      spesifikasi: { daya: item.spesifikasi?.daya || '', warna: item.spesifikasi?.warna || '' },
      kategoriId: item.kategoriId?._id || item.kategoriId || '',
    });
    setFormError(''); setModalOpen(true);
  }
  function updateField(event) {
    const { name, value } = event.target;
    if (name.startsWith('spesifikasi.')) {
      const nestedName = name.split('.')[1];
      setForm((current) => ({ ...current, spesifikasi: { ...current.spesifikasi, [nestedName]: value } }));
    } else {
      setForm((current) => ({ ...current, [name]: value }));
    }
  }

  function validate() {
    if (!form.sku.trim()) return 'SKU wajib diisi.';
    if (!form.nama.trim()) return 'Nama produk wajib diisi.';
    if (form.harga === '' || Number(form.harga) < 0 || !Number.isFinite(Number(form.harga))) return 'Harga harus berupa angka 0 atau lebih.';
    if (!form.garansi.trim()) return 'Informasi garansi wajib diisi.';
    return '';
  }

  async function submit(event) {
    event.preventDefault(); setFormError('');
    const problem = validate();
    if (problem) return setFormError(problem);
    setBusy(true);
    const payload = {
      sku: form.sku.trim(), nama: form.nama.trim(), harga: Number(form.harga), garansi: form.garansi.trim(),
      spesifikasi: { daya: form.spesifikasi.daya.trim(), warna: form.spesifikasi.warna.trim() },
      ...(form.kategoriId ? { kategoriId: form.kategoriId } : {}),
    };
    try {
      if (editing) await productApi.update(editing._id, payload);
      else await productApi.create(payload);
      setModalOpen(false); setNotice(editing ? 'Produk berhasil diperbarui.' : 'Produk berhasil ditambahkan.');
      await loadProducts(editing ? pageInfo.page : 1);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Simpan data gagal. Pastikan sudah login dan backend telah dipasang patch JWT.');
    } finally { setBusy(false); }
  }

  async function remove(item) {
    if (!isAdmin) return;
    if (!window.confirm(`Hapus produk “${item.nama}”?`)) return;
    try {
      await productApi.remove(item._id);
      setNotice('Produk berhasil dihapus.');
      await loadProducts(pageInfo.page);
    } catch (err) {
      setNotice(err.response?.data?.message || 'Hapus produk gagal.');
    }
  }

  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">MASTER DATA</span><h1>Data Produk</h1><p>Kelola katalog produk melalui endpoint RESTful API.</p></div>
        <button className="primary-button" onClick={openCreate}><Plus size={17} /> Tambah produk</button>
      </div>
      {notice && <div className="notice-line"><Alert type="info">{notice}</Alert><button className="notice-close" onClick={() => setNotice('')} aria-label="Tutup notifikasi"><X size={16} /></button></div>}
      <section className="content-card">
        <div className="toolbar">
          <div className="search-box"><Search size={17} /><input placeholder="Cari nama atau SKU pada halaman ini..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
          <select className="filter-select" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">Semua kategori</option>{categories.map((item) => <option key={item._id} value={item.kode}>{item.kode} — {item.nama}</option>)}</select>
          <button className="square-button" onClick={() => loadProducts(pageInfo.page)} title="Muat ulang"><RefreshCw size={16} /></button>
        </div>
        {loading ? <div className="empty-state"><span className="spinner" />Memuat produk...</div> : visibleProducts.length === 0 ? <div className="empty-state"><Package size={27} /><strong>Produk tidak ditemukan</strong><span>Ubah kata kunci atau tambahkan produk baru.</span></div> : (
          <div className="table-wrap"><table><thead><tr><th>Produk</th><th>SKU</th><th>Kategori</th><th>Spesifikasi</th><th>Harga</th><th>Garansi</th><th>Aksi</th></tr></thead><tbody>
            {visibleProducts.map((item) => <tr key={item._id}>
              <td><strong>{item.nama}</strong></td><td><span className="code-chip">{item.sku}</span></td><td>{item.kategoriId?.nama || '—'}</td>
              <td><span>{item.spesifikasi?.daya || '—'}</span><small className="table-sub">{item.spesifikasi?.warna || '—'}</small></td><td><strong>{formatRupiah(item.harga)}</strong></td><td>{item.garansi || '—'}</td>
              <td><div className="action-row"><button className="action-button" title="Edit produk" onClick={() => openEdit(item)}><Edit3 size={16} /></button>{isAdmin && <button className="action-button danger" title="Hapus produk (admin)" onClick={() => remove(item)}><Trash2 size={16} /></button>}</div></td>
            </tr>)}
          </tbody></table></div>
        )}
        <div className="table-bottom"><span>Menampilkan {visibleProducts.length} dari {pageInfo.total} produk pada halaman ini</span><div className="pagination"><button disabled={pageInfo.page <= 1 || loading} onClick={() => loadProducts(pageInfo.page - 1)}>Sebelumnya</button><span>{pageInfo.page} / {pageInfo.totalPages}</span><button disabled={pageInfo.page >= pageInfo.totalPages || loading} onClick={() => loadProducts(pageInfo.page + 1)}>Berikutnya</button></div></div>
      </section>
      <div className="permission-note"><span className="permission-key">i</span><span>Tambah dan edit memerlukan login. Tombol hapus hanya ditampilkan untuk akun dengan role <strong>admin</strong>; backend juga wajib memverifikasi role tersebut.</span></div>

      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
          <div className="modal-heading"><div><span className="eyebrow">FORM PRODUK</span><h2 id="product-modal-title">{editing ? 'Edit produk' : 'Tambah produk'}</h2></div><button className="square-button" onClick={() => setModalOpen(false)} aria-label="Tutup"><X size={18} /></button></div>
          <Alert>{formError}</Alert>
          <form onSubmit={submit} className="modal-form">
            <div className="form-grid"><div><label>SKU</label><input name="sku" value={form.sku} onChange={updateField} placeholder="SKU-001" required /></div><div><label>Nama produk</label><input name="nama" value={form.nama} onChange={updateField} placeholder="Nama produk" required /></div>
              <div><label>Harga (Rp)</label><input name="harga" type="number" min="0" value={form.harga} onChange={updateField} placeholder="150000" required /></div><div><label>Garansi</label><input name="garansi" value={form.garansi} onChange={updateField} placeholder="1 tahun" required /></div>
              <div><label>Daya</label><input name="spesifikasi.daya" value={form.spesifikasi.daya} onChange={updateField} placeholder="450 watt" /></div><div><label>Warna</label><input name="spesifikasi.warna" value={form.spesifikasi.warna} onChange={updateField} placeholder="Hitam" /></div>
              <div className="form-span"><label>Kategori</label><select name="kategoriId" value={form.kategoriId} onChange={updateField}><option value="">Tanpa kategori</option>{categories.map((item) => <option key={item._id} value={item._id}>{item.kode} — {item.nama}</option>)}</select></div>
            </div>
            <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Batal</button><button className="primary-button" disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan data'}</button></div>
          </form>
        </section>
      </div>}
    </>
  );
}

function formatRupiah(value) { return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0)); }
