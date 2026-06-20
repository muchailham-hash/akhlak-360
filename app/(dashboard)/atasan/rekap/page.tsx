'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function RekapAtasan() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setUser(u);
      
      fetch(`/api/reports?supervisorId=${u.id}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setReports(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const handleExport = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ format: 'excel', type: 'rekap_tim', supervisorId: user.id })
      });
      
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Laporan_Rekap_Tim.xlsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        alert('Gagal menghasilkan laporan');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const calculateAverage = () => {
    if (reports.length === 0) return 0;
    const sum = reports.reduce((acc, r) => acc + r.final_score, 0);
    return (sum / reports.length).toFixed(2);
  };

  const getHighest = () => {
    if (reports.length === 0) return null;
    return reports.reduce((prev, current) => (prev.final_score > current.final_score) ? prev : current);
  };

  const getLowest = () => {
    if (reports.length === 0) return null;
    return reports.reduce((prev, current) => (prev.final_score < current.final_score) ? prev : current);
  };

  const avgScore = calculateAverage();
  const highest = getHighest();
  const lowest = getLowest();

  return (
    <div className="app-layout">
      <Sidebar role="atasan" />
      <div className="main-wrapper">
        <Topbar title="Rekap Penilaian" role="atasan" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Rekap Penilaian Tim</h1>
          </div>

          <div className="filter-bar">
            <select className="form-select"><option>Semester 1 — 2026</option></select>
            <button className="btn btn-primary" style={{minWidth:'auto'}}>Tampilkan</button>
          </div>

          <div className="stat-cards cols-3">
            <div className="stat-card primary">
              <div className="stat-label">Rata-rata Skor Tim</div>
              <div className="stat-value">{avgScore}</div>
              <div className="stat-sub"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/></svg> Berdasarkan {reports.length} karyawan</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Skor Tertinggi</div>
              <div className="stat-value">{highest ? highest.final_score.toFixed(2) : '-'}</div>
              <div className="stat-sub neutral" style={{color:'var(--text-main)'}}>{highest ? highest.user.name : '-'}</div>
            </div>
            <div className="stat-card accent">
              <div className="stat-label">Skor Terendah</div>
              <div className="stat-value">{lowest ? lowest.final_score.toFixed(2) : '-'}</div>
              <div className="stat-sub neutral" style={{color:'var(--text-main)'}}>{lowest ? lowest.user.name : '-'}</div>
            </div>
          </div>

          <div className="card mt-24">
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama Bawahan</th>
                    <th>Jabatan</th>
                    <th>A</th><th>K</th><th>H</th><th>L</th><th>A</th><th>K</th>
                    <th>Skor Akhir</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={10} style={{textAlign:'center'}}>Memuat data penilaian tim...</td></tr>
                  ) : reports.length === 0 ? (
                    <tr><td colSpan={10} style={{textAlign:'center', opacity:0.6}}>Belum ada data penilaian untuk tim Anda.</td></tr>
                  ) : (
                    reports.map((r, idx) => {
                      const breakdown = r.score_breakdown || {};
                      return (
                        <tr key={r.id}>
                          <td>{idx + 1}</td>
                          <td><div style={{fontWeight:600}}>{r.user.name}</div><div className="text-xs text-muted">{r.user.nik}</div></td>
                          <td><span style={{textTransform:'capitalize'}}>{r.user.role}</span></td>
                          <td>{breakdown.Amanah?.toFixed(1) || '-'}</td>
                          <td>{breakdown.Kompeten?.toFixed(1) || '-'}</td>
                          <td>{breakdown.Harmonis?.toFixed(1) || '-'}</td>
                          <td>{breakdown.Loyal?.toFixed(1) || '-'}</td>
                          <td>{breakdown.Adaptif?.toFixed(1) || '-'}</td>
                          <td>{breakdown.Kolaboratif?.toFixed(1) || '-'}</td>
                          <td><strong style={{color:'var(--primary)', fontSize:'16px'}}>{r.final_score.toFixed(2)}</strong></td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            <div style={{marginTop:'20px', textAlign:'right'}}>
              <button className="btn btn-outline" onClick={handleExport} disabled={reports.length === 0}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Export Excel
              </button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
