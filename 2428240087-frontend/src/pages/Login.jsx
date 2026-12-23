import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Boxes, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import Alert from '../components/Alert';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Masukkan alamat email yang valid.');
    if (!form.password) return setError('Password wajib diisi.');
    setSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from || '/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login gagal. Periksa koneksi API.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand"><span className="brand-mark"><Boxes size={22} /></span><strong>ProductDesk</strong></div>
        <div className="visual-copy"><span className="eyebrow light">UTS PRAKTIKUM PAW2</span><h1>Semua data produk, <em>satu ruang kerja.</em></h1><p>Kelola katalog dengan alur API yang terstruktur, autentikasi JWT, dan kontrol akses berbasis peran.</p></div>
        <div className="visual-foot"><span>01 / API INTEGRATION</span><span>REACT · VITE · AXIOS</span></div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <span className="eyebrow">SELAMAT DATANG KEMBALI</span>
          <h2>Masuk ke akun</h2>
          <p className="muted">Gunakan akun yang sudah terdaftar untuk melanjutkan.</p>
          <Alert>{error}</Alert>
          <form onSubmit={submit} className="form-stack">
            <label>Email</label>
            <div className="input-wrap"><Mail size={17} /><input name="email" type="email" autoComplete="email" placeholder="nama@email.com" value={form.email} onChange={update} required /></div>
            <label>Password</label>
            <div className="input-wrap"><LockKeyhole size={17} /><input name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Masukkan password" value={form.password} onChange={update} required /><button className="icon-button" type="button" onClick={() => setShowPassword((v) => !v)} aria-label="Tampilkan password">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
            <button className="primary-button full-button" disabled={submitting}>{submitting ? 'Memproses...' : 'Masuk'} <ArrowRight size={17} /></button>
          </form>
          <p className="auth-switch">Belum memiliki akun? <Link to="/register">Daftar sekarang</Link></p>
          <div className="auth-note">Token JWT disimpan di browser dan dikirim melalui header Authorization.</div>
        </div>
      </section>
    </div>
  );
}
