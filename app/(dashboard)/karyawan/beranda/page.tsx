'use client';
import { useState, useEffect } from 'react';
import Sidebar from '../../../../components/Sidebar';
import Topbar from '../../../../components/Topbar';
import { Target, Award, ArrowUpCircle } from 'lucide-react';

export default function KaryawanBeranda() {
  const [todos, setTodos] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const u = JSON.parse(saved);
      setUser(u);
      fetch(`/api/assessments/todo/${u.id}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setTodos(data);
        })
        .catch(console.error);
    }
  }, []);

  return (
    <div className="app-layout">
      <Sidebar role="karyawan" />
      <div className="main-wrapper">
        <Topbar title="Beranda Pegawai" role="karyawan" />
        <main className="main-content">
          
          <div className="welcome-bar" style={{ background: 'linear-gradient(135deg, var(--secondary), var(--primary))' }}>
            <div className="welcome-title">Selamat Datang, {user ? user.name : 'Karyawan'}</div>
            <div className="welcome-sub">{user ? `Role: ${user.role} | Divisi: ${user.department}` : ''}</div>
          </div>

          <div className="grid-3">
            <div className="stat-card primary">
              <div className="stat-label">Skor Akhir AKHLAK</div>
              <div className="stat-value">4.2 <span style={{fontSize:'16px', color:'#6B7280'}}>/ 5.0</span></div>
              <div className="stat-sub"><Award size={14} style={{marginRight:'4px'}}/> Di atas rata-rata divisi</div>
            </div>
            <div className="stat-card accent">
              <div className="stat-label">Tugas Evaluasi</div>
              <div className="stat-value">{todos.length}</div>
              <div className="stat-sub neutral"><Target size={14} style={{marginRight:'4px'}}/> Perlu diselesaikan</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Rencana Pengembangan (IDP)</div>
              <div className="stat-value">2</div>
              <div className="stat-sub"><ArrowUpCircle size={14} style={{marginRight:'4px'}}/> Area pengembangan: Adaptif</div>
            </div>
          </div>

          <div className="card mt-24">
            <div className="card-header">
              <div className="card-title">Tugas Menunggu (To-Do)</div>
            </div>
            {todos.length === 0 ? (
              <div style={{padding: '24px', textAlign: 'center', color: 'var(--text-muted)'}}>
                Tidak ada tugas evaluasi saat ini. Semua sudah selesai!
              </div>
            ) : (
              todos.map(todo => (
                <div className="team-row" key={todo.evaluatee_id}>
                  <span className="avatar avatar-sm">{todo.name.substring(0, 2).toUpperCase()}</span>
                  <div className="team-info">
                    <div className="team-name">{todo.name}</div>
                    <div className="team-sub" style={{textTransform: 'capitalize'}}>{todo.type} | {todo.description}</div>
                  </div>
                  <a href={`/karyawan/form-penilaian?targetId=${todo.evaluatee_id}&type=${todo.type}`} className="btn btn-sm btn-dark" style={{textDecoration: 'none'}}>
                    Isi Sekarang
                  </a>
                </div>
              ))
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
