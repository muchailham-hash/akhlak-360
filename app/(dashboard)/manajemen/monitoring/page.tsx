'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function MonitoringManajemen() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/monitoring')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Memuat data monitoring...</div>;
  }

  if (!data || data.error) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Gagal memuat data monitoring.</div>;
  }

  const { totalUsers, completedCount, inProgressCount, notStartedCount, departmentProgress, uncompletedUsers, periodName } = data;
  
  // Calculate global KPI percentage
  const globalPercentage = totalUsers > 0 ? Math.round((completedCount / totalUsers) * 100) : 0;

  return (
    <div className="app-layout">
      <Sidebar role="manajemen" />
      <div className="main-wrapper">
        <Topbar title="Monitoring" role="manajemen" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Monitoring Tingkat Partisipasi</h1>
            <div className="page-actions"><select className="form-select" style={{width:'auto'}}><option>{periodName}</option></select></div>
          </div>

          {/* Global Progress */}
          <div className="card mb-24" style={{background:'linear-gradient(to right, var(--primary), var(--secondary))', color:'#FFF'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px'}}>
              <div style={{fontSize:'18px', fontWeight:700}}>Target Partisipasi Perusahaan (KPI: 100%)</div>
              <div style={{fontSize:'24px', fontWeight:800}}>{globalPercentage}%</div>
            </div>
            <div className="progress-bar" style={{height:'12px', background:'rgba(255,255,255,0.2)'}}>
              <div className="progress-fill" style={{width:`${globalPercentage}%`, background:'#FFF', borderRadius:'6px'}}></div>
            </div>
            <div style={{display:'flex', justifyContent:'space-between', marginTop:'8px', fontSize:'13px', opacity:0.8}}>
              <span>0%</span>
              <span>{globalPercentage >= 100 ? 'Target Tercapai!' : 'Sedang Berjalan...'}</span>
              <span>100%</span>
            </div>
          </div>

          <div className="stat-cards cols-3 mb-24">
            <div className="stat-card success">
              <div className="stat-label">Selesai Menilai</div>
              <div className="stat-value">{completedCount}</div>
              <div className="stat-sub"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> {globalPercentage}% dari total</div>
            </div>
            <div className="stat-card warning">
              <div className="stat-label">Dalam Proses</div>
              <div className="stat-value">{inProgressCount}</div>
              <div className="stat-sub neutral" style={{color:'var(--text-main)'}}>{totalUsers > 0 ? Math.round((inProgressCount/totalUsers)*100) : 0}% dari total</div>
            </div>
            <div className="stat-card danger">
              <div className="stat-label">Belum Mulai</div>
              <div className="stat-value">{notStartedCount}</div>
              <div className="stat-sub negative"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg> {totalUsers > 0 ? Math.round((notStartedCount/totalUsers)*100) : 0}% dari total</div>
            </div>
          </div>

          <div className="card mb-24">
            <div className="card-title mb-16">Progress Bar per Divisi</div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px'}}>
              <div style={{display:'flex', flexDirection:'column', gap:'16px'}}>
                {departmentProgress.map((dept: any, idx: number) => {
                  if (idx % 2 !== 0) return null;
                  return (
                    <div key={dept.department}>
                      <div className="progress-label">
                        <span>{dept.department}</span>
                        <span style={{color: dept.percentage === 100 ? 'var(--success)' : 'inherit', fontWeight: dept.percentage === 100 ? 700 : 400}}>
                          {dept.percentage}% {dept.percentage === 100 ? '✓' : ''}
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width:`${dept.percentage}%`, background: dept.percentage === 100 ? 'var(--success)' : (dept.percentage < 50 ? 'var(--danger)' : 'var(--primary)')}}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{display:'flex', flexDirection:'column', gap:'16px'}}>
                {departmentProgress.map((dept: any, idx: number) => {
                  if (idx % 2 === 0) return null;
                  return (
                    <div key={dept.department}>
                      <div className="progress-label">
                        <span>{dept.department}</span>
                        <span style={{color: dept.percentage === 100 ? 'var(--success)' : 'inherit', fontWeight: dept.percentage === 100 ? 700 : 400}}>
                          {dept.percentage}% {dept.percentage === 100 ? '✓' : ''}
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width:`${dept.percentage}%`, background: dept.percentage === 100 ? 'var(--success)' : (dept.percentage < 50 ? 'var(--danger)' : 'var(--primary)')}}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Daftar Karyawan Belum Selesai (Top Priority)</div>
              <button className="btn btn-sm btn-outline">Lihat Semua Karyawan</button>
            </div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Nama Karyawan</th><th>Divisi</th><th>Jabatan</th><th>Status Penilaian</th><th>Aksi</th></tr></thead>
                <tbody>
                  {uncompletedUsers.length === 0 ? (
                    <tr><td colSpan={5} style={{textAlign:'center', opacity:0.5}}>Semua Karyawan Telah Selesai.</td></tr>
                  ) : (
                    uncompletedUsers.map((u: any) => (
                      <tr key={u.id}>
                        <td><div style={{fontWeight:600}}>{u.name}</div><div className="text-xs text-muted">{u.nik}</div></td>
                        <td>{u.department}</td>
                        <td>{u.role === 'atasan' ? 'Manager/Supervisor' : 'Staff'}</td>
                        <td>
                          <span className={`badge badge-${u.status === 'Belum Mulai' ? 'danger' : 'warning'}`}>
                            {u.status}
                          </span>
                        </td>
                        <td><button className="btn btn-sm btn-outline" onClick={() => alert(`Email reminder sent to ${u.name}`)}>Kirim Reminder</button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
