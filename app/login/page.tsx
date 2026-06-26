"use client";
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRoleSelect = (dummyEmail, dummyPass) => {
    setUsername(dummyEmail);
    setPassword(dummyPass);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const data = await res.json();
        const user = data.user || data; // handle both wrapped and unwrapped just in case
        
        localStorage.setItem('user', JSON.stringify(user));

        if (user.role === 'admin') router.push('/admin/beranda');
        else if (user.role === 'karyawan') router.push('/karyawan/beranda');
        else if (user.role === 'atasan') router.push('/atasan/beranda');
        else if (user.role === 'manajemen') router.push('/manajemen/beranda');
        else router.push('/karyawan/beranda'); // fallback
      } else {
        const err = await res.json();
        alert(err.error || 'Login gagal, periksa kredensial Anda');
      }
    } catch (err) {
      alert('Terjadi kesalahan pada server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-layout">
      {/* Left Side */}
      <div className="login-left">
        <div className="login-brand">
          Sistem Penilaian 360°<br/>Core Values AKHLAK
        </div>
        <div className="login-tagline">
          Platform Digital Evaluasi Perilaku Karyawan<br/>PT Energi Nusantara
        </div>
        <div style={{ marginTop: '40px', zIndex: 1 }}>
          <svg width="240" height="240" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="rgba(255,255,255,0.2)" d="M42.7,-70.7C55.9,-61.7,67.6,-50.2,75.4,-36.5C83.2,-22.8,87.1,-6.9,84.4,8.1C81.7,23.1,72.4,37.2,60.8,48.6C49.2,60,35.3,68.7,20.1,73.6C4.9,78.5,-11.6,79.5,-26.6,74.7C-41.6,69.9,-55.1,59.3,-64.5,46.1C-73.9,32.9,-79.2,16.5,-79.8,-0.4C-80.4,-17.3,-76.3,-34.6,-66.5,-47.9C-56.7,-61.2,-41.2,-70.5,-26.5,-75.4C-11.8,-80.3,29.5,-79.7,42.7,-70.7Z" transform="translate(100 100)" />
          </svg>
        </div>
      </div>

      {/* Right Side */}
      <div className="login-right">
        <div className="login-card">
          <div className="login-logo">360°</div>

          <div className="login-title">Selamat Datang</div>
          <div className="login-subtitle">Masuk ke akun Anda untuk melanjutkan</div>

          <form onSubmit={handleLogin} style={{ marginTop: '24px' }}>
            <div className="form-group">
              <label className="form-label">Username (Email atau NIK)</label>
              <div className="form-input-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </span>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Masukkan username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
                </span>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="Masukkan password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="login-options">
              <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-muted)'}}>
                <input type="checkbox" style={{width: '16px', height: '16px', accentColor: 'var(--primary)'}} /> Ingat Saya
              </label>
              <a href="#" style={{fontWeight: 500}}>Lupa Password?</a>
            </div>

            <button type="submit" className="btn btn-primary" style={{width: '100%', padding: '12px', fontSize: '15px', marginBottom: '16px', justifyContent: 'center'}} disabled={loading}>
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          {/* Quick Login Demo Buttons */}
          <div style={{ marginTop: '16px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px', background: '#FAFAFA' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)', marginBottom: '12px', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Quick Login (Demo)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={() => { handleRoleSelect('manajemen@energi.co.id', 'manajemen123'); }}
                style={{ padding: '10px 8px', borderRadius: 'var(--radius-md)', border: '1px solid #e0e0e0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', fontWeight: 600, fontSize: '13px', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(102,126,234,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                🏢 Manajemen
              </button>
              <button
                type="button"
                onClick={() => { handleRoleSelect('admin@energi.co.id', 'admin123'); }}
                style={{ padding: '10px 8px', borderRadius: 'var(--radius-md)', border: '1px solid #e0e0e0', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#fff', fontWeight: 600, fontSize: '13px', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(245,87,108,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                ⚙️ Admin HR
              </button>
              <button
                type="button"
                onClick={() => { handleRoleSelect('atasan@energi.co.id', 'atasan123'); }}
                style={{ padding: '10px 8px', borderRadius: 'var(--radius-md)', border: '1px solid #e0e0e0', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#fff', fontWeight: 600, fontSize: '13px', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(79,172,254,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                👔 Atasan
              </button>
              <button
                type="button"
                onClick={() => { handleRoleSelect('karyawan@energi.co.id', 'karyawan123'); }}
                style={{ padding: '10px 8px', borderRadius: 'var(--radius-md)', border: '1px solid #e0e0e0', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#fff', fontWeight: 600, fontSize: '13px', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(67,233,123,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                👤 Karyawan
              </button>
            </div>
          </div>

          <div className="login-footer">© 2026 PT Energi Nusantara. All rights reserved.</div>
        </div>
      </div>
    </div>
  );
}

