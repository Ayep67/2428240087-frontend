import { useEffect, useState } from 'react';
import { ArrowUpRight, Boxes, FolderKanban, Package, RefreshCw, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { categoryApi } from '../api/categoryApi';
import { useAuth } from '../auth/AuthContext';
import Alert from '../components/Alert';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [summary, setSummary] = useState({ products: 0, categories: 0, recent: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true); setError('');
    try {
      const [products, categories] = await Promise.all([
        productApi.list({ page: 1, limit: 5 }), categoryApi.list(),
      ]);
      setSummary({ products: products.total ?? products.data?.length ?? 0, categories: categories.length ?? 0, recent: products.data || [] });
    } catch (err) {
      setError(err.response?.data?.message || 'Tidak dapat mengambil data. Periksa server backend dan VITE_API_URL.');
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">OVERVIEW</span><h1>Selamat datang, {user?.nama || 'Pengguna'}.</h1><p>Berikut ringkasan data yang tersimpan pada API UTS kamu.</p></div>
        <button className="secondary-button" onClick={load} disabled={loading}><RefreshCw size={16} className={loading ? 'spin' : ''} /> Segarkan</button>
      </div>
      <Alert>{error}</Alert>
      <div className="metric-grid">
        <article className="metric-card"><div className="metric-icon icon-blue"><Package size={19} /></div><span>Total produk</span><strong>{loading ? '—' : summary.products}</strong><small>Data dari endpoint /produk</small></article>
        <article className="metric-card"><div className="metric-icon icon-violet"><FolderKanban size={19} /></div><span>Total kategori</span><strong>{loading ? '—' : summary.categories}</strong><small>Data dari endpoint /kategori</small></article>
        <article className="metric-card"><div className="metric-icon icon-green"><ShieldCheck size={19} /></div><span>Akses akun</span><strong>{isAdmin ? 'Admin' : 'User'}</strong><small>{isAdmin ? 'Dapat menghapus produk' : 'Tidak dapat menghapus produk'}</small></article>
      </div>
      <section className="content-card recent-card">
        <div className="section-heading"><div><span className="eyebrow">DATA TERBARU</span><h2>Produk terbaru</h2></div><Link className="text-link" to="/produk">Lihat semua <ArrowUpRight size={15} /></Link></div>
        {loading ? <div className="empty-state"><span className="spinner" />Memuat data...</div> : summary.recent.length === 0 ? <div className="empty-state"><Boxes size={25} /><strong>Belum ada produk</strong><span>Tambahkan data produk pertama melalui halaman Data Produk.</span></div> : (
          <div className="table-wrap"><table><thead><tr><th>Produk</th><th>SKU</th><th>Kategori</th><th>Harga</th></tr></thead><tbody>
            {summary.recent.map((item) => <tr key={item._id}><td><strong>{item.nama}</strong><small className="table-sub">{item.garansi || '—'}</small></td><td><span className="code-chip">{item.sku}</span></td><td>{item.kategoriId?.nama || 'Tanpa kategori'}</td><td>{formatRupiah(item.harga)}</td></tr>)}
          </tbody></table></div>
        )}
      </section>
      <div className="integration-note"><div className="note-icon"><Boxes size={18} /></div><div><strong>Integrasi frontend aktif</strong><p>Vite menyajikan React, Axios mengirim request ke Express API, dan JWT menjaga sesi pengguna.</p></div></div>
    </>
  );
}

function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
}
