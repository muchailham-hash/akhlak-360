'use client';
import { useState, useEffect } from 'react';
import Sidebar from '../../../../components/Sidebar';
import Topbar from '../../../../components/Topbar';
import { Construction } from 'lucide-react';

export default function BerandaAtasan() {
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
      <Sidebar role="atasan" />
      <div className="main-wrapper">
        <Topbar title="Beranda" role="atasan" />
        <main className="main-content">
          <div className="welcome-bar">
            <div className="welcome-title">Selamat Datang, {user ? user.name : 'Atasan'}</div>
            <div className="welcome-sub">Jadwal Evaluasi AKHLAK: Semester 1 2026 | Sisa Waktu: 5 Hari</div>
          </div>

          <div className="stat-cards cols-3 mb-24">
            <div className="stat-card primary">
              <div className="stat-label">Total Bawahan Langsung</div>
              <div className="stat-value">{todos.filter(t => t.type === 'bawahan').length}</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Total Rekan (Peer)</div>
              <div className="stat-value">{todos.filter(t => t.type === 'peer').length}</div>
            </div>
            <div className="stat-card accent">
              <div className="stat-label">Belum Dinilai</div>
              <div className="stat-value">{todos.length}</div>
              <div className="stat-sub negative"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg> Mendekati deadline</div>
            </div>
          </div>

          <div>
            <div className="card">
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
          </div>
        </main>
      </div>
    </div>
  );
}
