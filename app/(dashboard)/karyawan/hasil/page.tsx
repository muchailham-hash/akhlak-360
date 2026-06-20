'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function HasilKaryawan() {
  const [user, setUser] = useState<any>(null);
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchReport(parsedUser.id);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchReport = async (userId: number) => {
    try {
      const res = await fetch(`/api/reports?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          // Get the latest report
          setReport(data[data.length - 1]);
        }
      }
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Memuat data rapor...</div>;
  }

  if (!user) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Silakan login terlebih dahulu.</div>;
  }

  if (!report) {
    return (
      <div className="app-layout">
        <Sidebar role="karyawan" />
        <div className="main-wrapper">
          <Topbar title="Rapor Kinerja" role="karyawan" />
          <main className="main-content">
            <div style={{ padding: '40px', textAlign: 'center', opacity: 0.7 }}>
              <h2>Belum ada Rapor Kinerja</h2>
              <p>Rapor Anda untuk periode ini belum tersedia atau penilaian belum selesai.</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const scores = report.scores_breakdown ? (typeof report.scores_breakdown === 'string' ? JSON.parse(report.scores_breakdown) : report.scores_breakdown) : {};
  const catScores = report.category_scores ? (typeof report.category_scores === 'string' ? JSON.parse(report.category_scores) : report.category_scores) : {};

  const handleExportPDF = async () => {
    try {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ format: 'pdf', userId: user.id })
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `rapor_${user.nik}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        alert('Gagal mengekspor data rapor');
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Terjadi kesalahan saat export');
    }
  };

  return (
    <div className="app-layout">
      <Sidebar role="karyawan" />
      <div className="main-wrapper">
        <Topbar title="Rapor Kinerja" role="karyawan" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Rapor Kinerja AKHLAK</h1>
            <div className="page-actions">
              <select className="form-select" style={{width:'auto'}}><option>{report.period?.name || 'Periode Saat Ini'}</option></select>
              <button className="btn btn-outline" onClick={handleExportPDF}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Download PDF
              </button>
            </div>
          </div>

          {/* Overall Score Card */}
          <div className="card mb-24" style={{background:'linear-gradient(135deg, var(--primary), var(--secondary))', color:'#FFF'}}>
            <div style={{display:'flex', alignItems:'center', gap:'40px', flexWrap:'wrap'}}>
              <div style={{textAlign:'center'}}>
                <div className="donut-chart" style={{width:'140px', height:'140px', background:`conic-gradient(var(--accent) 0% ${(report.final_score / 5) * 100}%, rgba(255,255,255,0.2) ${(report.final_score / 5) * 100}% 100%)`, border:'none', boxShadow:'none'}}>
                  <div className="donut-inner" style={{width:'110px', height:'110px', background:'var(--primary)', boxShadow:'none'}}>
                    <div className="donut-value" style={{fontSize:'36px', color:'#FFF'}}>{report.final_score.toFixed(1)}</div>
                    <div className="donut-label" style={{color:'rgba(255,255,255,0.7)'}}>/5.0</div>
                  </div>
                </div>
                <div style={{marginTop:'12px', fontWeight:600}}>Skor Keseluruhan</div>
              </div>
              
              <div style={{flex:1}}>
                <div style={{fontSize:'16px', fontWeight:700, marginBottom:'16px', borderBottom:'1px solid rgba(255,255,255,0.2)', paddingBottom:'8px'}}>Rincian Sumber Penilaian (Bobot)</div>
                <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
                  <div className="h-bar-item">
                    <span className="h-bar-label" style={{color:'#FFF'}}>Atasan (40%)</span>
                    <div className="h-bar-track" style={{background:'rgba(255,255,255,0.2)'}}><div className="h-bar-fill" style={{width:`${((catScores.atasan || 0) / 5) * 100}%`, background:'var(--accent)'}}></div></div>
                    <span className="h-bar-value" style={{color:'#FFF'}}>{(catScores.atasan || 0).toFixed(1)}</span>
                  </div>
                  <div className="h-bar-item">
                    <span className="h-bar-label" style={{color:'#FFF'}}>Peer (20%)</span>
                    <div className="h-bar-track" style={{background:'rgba(255,255,255,0.2)'}}><div className="h-bar-fill" style={{width:`${((catScores.peer || 0) / 5) * 100}%`, background:'var(--accent)'}}></div></div>
                    <span className="h-bar-value" style={{color:'#FFF'}}>{(catScores.peer || 0).toFixed(1)}</span>
                  </div>
                  <div className="h-bar-item">
                    <span className="h-bar-label" style={{color:'#FFF'}}>Bawahan (30%)</span>
                    <div className="h-bar-track" style={{background:'rgba(255,255,255,0.2)'}}><div className="h-bar-fill" style={{width:`${((catScores.bawahan || 0) / 5) * 100}%`, background:'var(--accent)'}}></div></div>
                    <span className="h-bar-value" style={{color:'#FFF'}}>{(catScores.bawahan || 0).toFixed(1)}</span>
                  </div>
                  <div className="h-bar-item">
                    <span className="h-bar-label" style={{color:'#FFF'}}>Self (10%)</span>
                    <div className="h-bar-track" style={{background:'rgba(255,255,255,0.2)'}}><div className="h-bar-fill" style={{width:`${((catScores.self || 0) / 5) * 100}%`, background:'var(--accent)'}}></div></div>
                    <span className="h-bar-value" style={{color:'#FFF'}}>{(catScores.self || 0).toFixed(1)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid-2 mb-24">
            {/* Skor per AKHLAK */}
            <div className="card">
              <div className="card-title mb-16">Skor per Nilai AKHLAK</div>
              <div className="h-bar-chart">
                {Object.keys(scores).map(key => {
                  const val = scores[key];
                  const percent = (val / 5) * 100;
                  return (
                    <div className="h-bar-item" key={key}>
                      <span className="h-bar-label">{key}</span>
                      <div className="h-bar-track">
                        <div className="h-bar-fill" style={{width:`${percent}%`, background: val < 4 ? 'var(--warning)' : 'var(--primary)'}}></div>
                      </div>
                      <span className="h-bar-value">{val.toFixed(1)}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Gap Analysis */}
            <div className="card">
              <div className="card-title mb-16">Gap Analysis (Self vs Others)</div>
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Nilai AKHLAK</th><th>Self</th><th>Others</th><th>Gap</th></tr></thead>
                  <tbody>
                    {Object.keys(scores).map(key => {
                      // Simulating Self vs Others gap based on overall scores 
                      // In a real app this would be precalculated in the backend or derived from detailed raw assessment scores.
                      const selfScore = scores[key] - 0.2; // Dummy calc for simulation
                      const othersScore = scores[key] + 0.1; 
                      const gap = selfScore - othersScore;
                      const isDanger = gap > 0.5;
                      const isWarning = gap > 0.2 && gap <= 0.5;
                      
                      return (
                        <tr key={key} style={{background: isDanger ? 'var(--danger-bg)' : isWarning ? 'var(--warning-bg)' : 'transparent'}}>
                          <td><strong style={{fontWeight: isDanger || isWarning ? 700 : 400}}>{key}</strong></td>
                          <td>{selfScore.toFixed(1)}</td>
                          <td>{othersScore.toFixed(1)}</td>
                          <td>
                            <strong style={{color: gap > 0 ? 'var(--danger)' : gap < -0.2 ? 'var(--success)' : 'inherit'}}>
                              {gap > 0 ? `+${gap.toFixed(1)} ⚠` : gap.toFixed(1)}
                            </strong>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="text-xs text-muted mt-16" style={{display:'flex', alignItems:'center', gap:'8px'}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--danger)"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
                Gap &gt; 0.5 (Self lebih tinggi) menandakan "Blind Spot" perlu diperbaiki.
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
