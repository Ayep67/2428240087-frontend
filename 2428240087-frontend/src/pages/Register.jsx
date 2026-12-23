import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Boxes, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import Alert from '../components/Alert';

const initialForm = { profile: { nama: '' }, account: { email: '', password: '', konfirmasiPassword: '' } };

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Contoh nested state: profile dan account diperbarui tanpa menimpa object saudaranya.
  function updateProfile(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, profile: { ...current.profile, [name]: value } }));
  }
  function updateAccount(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, account: { ...current.account, [name]: value } }));
  }

  function validate() {
    if (form.profile.nama.trim().length < 2) return 'Nama minimal 2 karakter.';
    if (!/^\S+@\S+\.\S+$/.test(form.account.email)) return 'Format email tidak valid.';
    if (form.account.password.length < 8) return 'Password minimal 8 karakter.';
    if (form.account.password !== form.account.konfirmasiPassword) return 'Konfirmasi password tidak sama.';
    return '';
  }

  async function submit(event) {
    event.preventDefault();
    setError(''); setSuccess('');
    const message = validate();
    if (message) return setError(message);
    setSubmitting(true);
    try {
      await register({ nama: form.profile.nama.trim(), email: form.account.email.trim(), password: form.account.password });
      setSuccess('Registrasi berhasil. Silakan masuk dengan akun yang baru dibuat.');
      setTimeout(() => navigate('/login', { replace: true }), 900);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registrasi gagal.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-visual register-visual">
        <div className="auth-brand"><span className="brand-mark"><Boxes size={22} /></span><strong>ProductDesk</strong></div>
        <div className="visual-copy"><span className="eyebrow light">BUAT AKUN BARU</span><h1>Mulai kelola data dengan <em>lebih rapi.</em></h1><p>Registrasi menggunakan validasi sisi klien dan pengelolaan state bersarang pada React.</p></div>
        <div className="visual-foot"><span>02 / FORM VALIDATION</span><span>CLIENT-SIDE CHECK</span></div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <span className="eyebrow">REGISTRASI PENGGUNA</span><h2>Buat akun</h2><p className="muted">Akun baru akan dibuat dengan peran pengguna biasa.</p>
          <Alert>{error}</Alert><Alert type="success">{success}</Alert>
          <form onSubmit={submit} className="form-stack">
            <label>Nama lengkap</label><div className="input-wrap"><UserRound size={17} /><input name="nama" placeholder="Nama lengkap" value={form.profile.nama} onChange={updateProfile} required /></div>
            <label>Email</label><div className="input-wrap"><Mail size={17} /><input name="email" type="email" placeholder="nama@email.com" value={form.account.email} onChange={updateAccount} required /></div>
            <label>Password</label><div className="input-wrap"><LockKeyhole size={17} /><input name="password" type="password" placeholder="Minimal 8 karakter" value={form.account.password} onChange={updateAccount} required /></div>
            <label>Konfirmasi password</label><div className="input-wrap"><LockKeyhole size={17} /><input name="konfirmasiPassword" type="password" placeholder="Ulangi password" value={form.account.konfirmasiPassword} onChange={updateAccount} required /></div>
            <button className="primary-button full-button" disabled={submitting}>{submitting ? 'Membuat akun...' : 'Daftar'} <ArrowRight size={17} /></button>
          </form>
          <p className="auth-switch">Sudah memiliki akun? <Link to="/login">Masuk</Link></p>
        </div>
      </section>
    </div>
  );
}
