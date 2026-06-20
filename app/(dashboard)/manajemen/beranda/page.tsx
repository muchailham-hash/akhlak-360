'use client';
import Sidebar from '../../../../components/Sidebar';
import Topbar from '../../../../components/Topbar';
import { Construction } from 'lucide-react';

export default function BerandaManajemen() {
  return (
    <div className="app-layout">
      <Sidebar role="manajemen" />
      <div className="main-wrapper">
        <Topbar title="Beranda Analitik" role="manajemen" />
        <main className="main-content">
          <div className="welcome-bar">
            <div className="welcome-title">Enterprise Analytics Dashboard</div>
            <div className="welcome-sub">Pemantauan Implementasi Core Values AKHLAK PT Energi Nusantara</div>
          </div>

          <div className="stat-cards cols-4 mb-24">
            <div className="stat-card primary">
              <div className="stat-label">Total Karyawan</div>
              <div className="stat-value">1,248</div>
              <div className="stat-sub"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/></svg> +12 dari bulan lalu</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Tingkat Partisipasi</div>
              <div className="stat-value">84%</div>
              <div className="stat-sub"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/></svg> 1,048 sudah menilai</div>
            </div>
            <div className="stat-card accent">
              <div className="stat-label">Rata-rata Skor AKHLAK</div>
              <div className="stat-value">4.2</div>
              <div className="stat-sub neutral"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg> Stabil (Skala 5)</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Departemen Dinilai</div>
              <div className="stat-value">24</div>
              <div className="stat-sub"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/></svg> 100% Tercakup</div>
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-header">
                <div className="card-title">Distribusi Skor AKHLAK Keseluruhan</div>
              </div>
              <div style={{display:'flex', gap:'24px', alignItems:'center'}}>
                <div className="donut-chart">
                  <div className="donut-inner">
                    <div className="donut-value">4.2</div>
                    <div className="donut-label">Sangat Baik</div>
                  </div>
                  <svg width="160" height="160" viewBox="0 0 160 160" style={{position:'absolute', transform:'rotate(-90deg)'}}>
                    <circle cx="80" cy="80" r="70" fill="none" stroke="var(--bg-main)" strokeWidth="12" />
                    <circle cx="80" cy="80" r="70" fill="none" stroke="var(--primary)" strokeWidth="12" strokeDasharray="440" strokeDashoffset="60" />
                  </svg>
                </div>
                <div style={{flex:1}}>
                  <div className="h-bar-item">
                    <div className="h-bar-label">Amanah</div>
                    <div className="h-bar-track"><div className="h-bar-fill" style={{width:'85%'}}></div></div>
                    <div className="h-bar-value">4.3</div>
                  </div>
                  <div className="h-bar-item">
                    <div className="h-bar-label">Kompeten</div>
                    <div className="h-bar-track"><div className="h-bar-fill" style={{width:'90%'}}></div></div>
                    <div className="h-bar-value">4.5</div>
                  </div>
                  <div className="h-bar-item">
                    <div className="h-bar-label">Harmonis</div>
                    <div className="h-bar-track"><div className="h-bar-fill" style={{width:'78%'}}></div></div>
                    <div className="h-bar-value">3.9</div>
                  </div>
                  <div className="h-bar-item">
                    <div className="h-bar-label">Loyal</div>
                    <div className="h-bar-track"><div className="h-bar-fill" style={{width:'82%'}}></div></div>
                    <div className="h-bar-value">4.1</div>
                  </div>
                  <div className="h-bar-item">
                    <div className="h-bar-label">Adaptif</div>
                    <div className="h-bar-track"><div className="h-bar-fill" style={{width:'76%'}}></div></div>
                    <div className="h-bar-value">3.8</div>
                  </div>
                  <div className="h-bar-item">
                    <div className="h-bar-label">Kolaboratif</div>
                    <div className="h-bar-track"><div className="h-bar-fill" style={{width:'88%'}}></div></div>
                    <div className="h-bar-value">4.4</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Top 3 Divisi (Skor Tertinggi)</div>
              </div>
              <div className="team-row" style={{padding:'16px 0'}}>
                <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'var(--primary-light)', color:'#FFF', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>1</div>
                <div className="team-info"><div className="team-name">Information Technology</div><div className="team-sub">45 Karyawan</div></div>
                <div className="team-action"><span className="badge badge-success">4.6</span></div>
              </div>
              <div className="team-row" style={{padding:'16px 0'}}>
                <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'var(--bg-main)', color:'var(--text-muted)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>2</div>
                <div className="team-info"><div className="team-name">Finance & Accounting</div><div className="team-sub">32 Karyawan</div></div>
                <div className="team-action"><span className="badge badge-success">4.4</span></div>
              </div>
              <div className="team-row" style={{padding:'16px 0'}}>
                <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'var(--bg-main)', color:'var(--text-muted)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>3</div>
                <div className="team-info"><div className="team-name">Human Capital</div><div className="team-sub">28 Karyawan</div></div>
                <div className="team-action"><span className="badge badge-success">4.3</span></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
