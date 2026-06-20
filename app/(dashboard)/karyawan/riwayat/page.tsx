'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function RiwayatKaryawan() {
  const [user, setUser] = useState<any>(null);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchReports(parsedUser.id);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchReports = async (userId: number) => {
    try {
      const res = await fetch(`/api/reports?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setReports(data || []);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Memuat riwayat penilaian...</div>;
  }

  if (!user) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Silakan login terlebih dahulu.</div>;
  }

  return (
    <div className="app-layout">
      <Sidebar role="karyawan" />
      <div className="main-wrapper">
        <Topbar title="Riwayat Penilaian" role="karyawan" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Riwayat & Tren Penilaian</h1>
          </div>

          {/* Trend Chart (Static for now until more data periods exist) */}
          <div className="card mb-24" style={{background:'linear-gradient(to bottom, #FFF, var(--bg-main))'}}>
            <div className="card-title mb-24">Grafik Tren Skor Akhir AKHLAK (Simulasi)</div>
            <svg viewBox="0 0 600 220" style={{width:'100%', maxWidth:'600px', margin:'0 auto', display:'block'}}>
              {/* Grid Lines & Background */}
              <rect x="70" y="20" width="480" height="150" fill="rgba(255,255,255,0.5)" rx="4"/>
              <line x1="70" y1="170" x2="550" y2="170" stroke="var(--border)" strokeWidth="1"/>
              <line x1="70" y1="120" x2="550" y2="120" stroke="var(--border-focus)" strokeWidth="0.5" strokeDasharray="4"/>
              <line x1="70" y1="70" x2="550" y2="70" stroke="var(--border-focus)" strokeWidth="0.5" strokeDasharray="4"/>
              <line x1="70" y1="20" x2="550" y2="20" stroke="var(--border-focus)" strokeWidth="0.5" strokeDasharray="4"/>
              
              {/* Y-Axis Labels */}
              <text x="55" y="174" textAnchor="end" fontSize="12" fill="var(--text-muted)" fontWeight="500">3.0</text>
              <text x="55" y="124" textAnchor="end" fontSize="12" fill="var(--text-muted)" fontWeight="500">3.5</text>
              <text x="55" y="74" textAnchor="end" fontSize="12" fill="var(--text-muted)" fontWeight="500">4.0</text>
              <text x="55" y="24" textAnchor="end" fontSize="12" fill="var(--text-muted)" fontWeight="500">4.5</text>
              
              {/* X-Axis Labels */}
              <text x="150" y="200" textAnchor="middle" fontSize="12" fill="var(--text-main)" fontWeight="600">Sem. 1 2025</text>
              <text x="310" y="200" textAnchor="middle" fontSize="12" fill="var(--text-main)" fontWeight="600">Sem. 2 2025</text>
              <text x="470" y="200" textAnchor="middle" fontSize="12" fill="var(--primary)" fontWeight="700">Sem. 1 2026</text>
              
              {/* Line & Area */}
              <polygon points="150,170 150,120 310,90 470,60 470,170" fill="var(--secondary)" fillOpacity="0.1"/>
              <polyline points="150,120 310,90 470,60" fill="none" stroke="var(--secondary)" strokeWidth="3"/>
              
              {/* Data Points */}
              <circle cx="150" cy="120" r="6" fill="#FFF" stroke="var(--secondary)" strokeWidth="3"/>
              <circle cx="310" cy="90" r="6" fill="#FFF" stroke="var(--secondary)" strokeWidth="3"/>
              <circle cx="470" cy="60" r="8" fill="var(--primary)" stroke="#FFF" strokeWidth="3"/>
              
              {/* Values */}
              <text x="150" y="105" textAnchor="middle" fontSize="14" fill="var(--text-main)" fontWeight="700">3.5</text>
              <text x="310" y="75" textAnchor="middle" fontSize="14" fill="var(--text-main)" fontWeight="700">3.8</text>
              <rect x="445" y="25" width="50" height="22" rx="11" fill="var(--primary)"/>
              <text x="470" y="41" textAnchor="middle" fontSize="12" fill="#FFF" fontWeight="700">{reports.length > 0 ? reports[reports.length-1].final_score.toFixed(1) : '4.1'}</text>
            </svg>
          </div>

          {/* History Cards */}
          {reports.length === 0 ? (
            <div style={{ textAlign: 'center', opacity: 0.5, padding: '20px' }}>Belum ada riwayat penilaian.</div>
          ) : (
            // Reverse so newest is first
            [...reports].reverse().map((report, idx) => {
              const scores = report.scores_breakdown ? (typeof report.scores_breakdown === 'string' ? JSON.parse(report.scores_breakdown) : report.scores_breakdown) : {};
              const isLatest = idx === 0;

              return (
                <div key={report.id} className="card mb-16" style={{ borderLeft: isLatest ? '4px solid var(--primary)' : 'none', opacity: isLatest ? 1 : 0.8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: isLatest ? 'var(--primary)' : 'var(--text-main)' }}>
                        {report.period?.name || `Periode ID ${report.period_id}`}
                      </div>
                      <div className="text-sm text-muted" style={{ marginTop: '4px' }}>Diselesaikan pada {new Date(report.created_at).toLocaleDateString('id-ID')}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Skor Akhir</div>
                        <div style={{ fontSize: '28px', fontWeight: 800, color: isLatest ? 'var(--primary)' : 'var(--text-main)', lineHeight: 1 }}>
                          {report.final_score.toFixed(1)}
                        </div>
                      </div>
                      <span className={`badge ${isLatest ? 'badge-success' : 'badge-outline'}`}>Selesai</span>
                    </div>
                  </div>
                  <div style={{ margin: '16px 0', padding: '12px', background: 'var(--bg-main)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '13px', fontWeight: isLatest ? 600 : 500, color: isLatest ? 'var(--text-main)' : 'var(--text-muted)' }}>
                    {Object.keys(scores).map(key => (
                      <span key={key}>{key}: <span style={{ color: isLatest ? 'var(--primary)' : 'inherit' }}>{scores[key].toFixed(1)}</span></span>
                    ))}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <a href="/karyawan/hasil" className={`btn btn-sm ${isLatest ? 'btn-primary' : 'btn-outline'}`}>Lihat Detail Laporan →</a>
                  </div>
                </div>
              );
            })
          )}

        </main>
      </div>
    </div>
  );
}
