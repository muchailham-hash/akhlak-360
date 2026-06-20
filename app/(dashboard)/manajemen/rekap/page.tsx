'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function RekapManajemen() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Stats
  const [totalResponden, setTotalResponden] = useState(0);
  const [avgScore, setAvgScore] = useState(0);
  const [highest, setHighest] = useState<any>(null);
  const [lowest, setLowest] = useState<any>(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await fetch('/api/reports');
      if (res.ok) {
        const data = await res.json();
        
        // Sort descending by score
        const sorted = data.sort((a: any, b: any) => b.final_score - a.final_score);
        setReports(sorted);
        
        if (sorted.length > 0) {
          setTotalResponden(sorted.length);
          const sum = sorted.reduce((acc: number, r: any) => acc + r.final_score, 0);
          setAvgScore(sum / sorted.length);
          setHighest(sorted[0]);
          setLowest(sorted[sorted.length - 1]);
        }
      }
    } catch (error) {
      console.error('Error fetching all reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportExcel = async () => {
    try {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ format: 'excel', type: 'reports' })
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'laporan.xlsx';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        alert('Gagal mengekspor data');
      }
    } catch (error) {
      console.error('Error exporting:', error);
      alert('Terjadi kesalahan saat export');
    }
  };

  const handleExportPDF = async () => {
    try {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ format: 'pdf', type: 'reports' })
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'laporan.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        alert('Gagal mengekspor data');
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Terjadi kesalahan saat export');
    }
  };

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Memuat rekapitulasi data...</div>;
  }

  return (
    <div className="app-layout">
      <Sidebar role="manajemen" />
      <div className="main-wrapper">
        <Topbar title="Rekap Penilaian" role="manajemen" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Rekapitulasi Nilai Seluruh Karyawan</h1>
            <div className="page-actions">
              <button className="btn btn-outline" onClick={handleExportPDF}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Export PDF
              </button>
              <button className="btn btn-primary" onClick={handleExportExcel}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Export Excel
              </button>
            </div>
          </div>

          <div className="filter-bar">
            <select className="form-select"><option>Semua Periode</option></select>
            <select className="form-select"><option>Semua Divisi</option></select>
            <select className="form-select"><option>Semua Jabatan</option></select>
            <button className="btn btn-primary" onClick={() => alert('Filter data sedang dalam pengembangan')} style={{minWidth:'auto'}}>Terapkan Filter</button>
          </div>

          <div className="stat-cards mb-24">
            <div className="stat-card">
              <div className="stat-label">Total Responden Selesai</div>
              <div className="stat-value">{totalResponden}</div>
              <div className="stat-sub neutral">Karyawan</div>
            </div>
            <div className="stat-card primary">
              <div className="stat-label">Rata-rata Perusahaan</div>
              <div className="stat-value">{avgScore.toFixed(2)}</div>
              <div className="stat-sub success">Skor Gabungan</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Skor Tertinggi</div>
              <div className="stat-value">{highest?.final_score?.toFixed(1) || '-'}</div>
              <div className="stat-sub neutral">{highest?.user?.name || '-'}</div>
            </div>
            <div className="stat-card danger">
              <div className="stat-label">Skor Terendah</div>
              <div className="stat-value">{lowest?.final_score?.toFixed(1) || '-'}</div>
              <div className="stat-sub neutral">{lowest?.user?.name || '-'}</div>
            </div>
          </div>

          <div className="grid-2 mb-24">
            {/* Summary Table */}
            <div className="card" style={{gridColumn: 'span 2'}}>
              <div className="card-title mb-16">Peringkat Karyawan Berdasarkan Skor Akhir</div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Karyawan</th>
                      <th>Divisi</th>
                      <th>A</th>
                      <th>K</th>
                      <th>H</th>
                      <th>L</th>
                      <th>A</th>
                      <th>K</th>
                      <th>Skor Akhir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.length === 0 ? (
                      <tr><td colSpan={10} style={{textAlign:'center', opacity:0.5}}>Belum ada data laporan</td></tr>
                    ) : (
                      reports.map((report, idx) => {
                        const scores = report.scores_breakdown ? (typeof report.scores_breakdown === 'string' ? JSON.parse(report.scores_breakdown) : report.scores_breakdown) : {};
                        let rankStyle = {};
                        if (idx === 0) rankStyle = { background: '#FEF3C7', color: '#D97706' };
                        else if (idx === 1) rankStyle = { background: '#F3F4F6', color: '#4B5563' };
                        else if (idx === 2) rankStyle = { background: '#FEF08A', color: '#854D0E' };

                        return (
                          <tr key={report.id}>
                            <td>
                              {idx < 3 ? (
                                <span className="badge" style={{...rankStyle, padding: '4px 8px'}}>#{idx + 1}</span>
                              ) : (
                                idx + 1
                              )}
                            </td>
                            <td>
                              <div style={{fontWeight: 600}}>{report.user?.name || 'Unknown User'}</div>
                              <div className="text-xs text-muted">{report.user?.nik || '-'}</div>
                            </td>
                            <td>{report.user?.department || '-'}</td>
                            <td>{scores['Amanah']?.toFixed(1) || '-'}</td>
                            <td>{scores['Kompeten']?.toFixed(1) || '-'}</td>
                            <td>{scores['Harmonis']?.toFixed(1) || '-'}</td>
                            <td>{scores['Loyal']?.toFixed(1) || '-'}</td>
                            <td>{scores['Adaptif']?.toFixed(1) || '-'}</td>
                            <td>{scores['Kolaboratif']?.toFixed(1) || '-'}</td>
                            <td><strong style={{color: 'var(--primary)', fontSize: '16px'}}>{report.final_score.toFixed(2)}</strong></td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
