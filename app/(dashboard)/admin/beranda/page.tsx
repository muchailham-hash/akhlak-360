'use client';
import Sidebar from '../../../../components/Sidebar';
import Topbar from '../../../../components/Topbar';
import { Users, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

export default function AdminBeranda() {
  return (
    <div className="app-layout">
      <Sidebar role="admin" />
      <div className="main-wrapper">
        <Topbar title="Beranda Analitik HR" role="admin" />
        <main className="main-content">
          
          <div className="welcome-bar" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            <div className="welcome-title">Selamat Datang, Admin HR</div>
            <div className="welcome-sub">Ringkasan Sistem E-AKHLAK — Jadwal Evaluasi 1 2026</div>
          </div>

          <div className="stat-cards cols-3">
            <div className="stat-card primary">
              <div className="stat-label">Total Pegawai</div>
              <div className="stat-value">245</div>
              <div className="stat-sub"><Users size={14} style={{marginRight:'4px'}}/> 12 Pegawai Baru</div>
            </div>
            <div className="stat-card success">
              <div className="stat-label">Evaluasi Selesai</div>
              <div className="stat-value">200</div>
              <div className="stat-sub"><CheckCircle size={14} style={{marginRight:'4px'}}/> 82% dari target</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Belum Mulai</div>
              <div className="stat-value">15</div>
              <div className="stat-sub negative"><AlertTriangle size={14} style={{marginRight:'4px'}}/> Perlu reminder</div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Log Aktivitas Terbaru</div>
            </div>
            <table className="table-wrapper" style={{width: '100%'}}>
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>User</th>
                  <th>Aktivitas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>10 Menit lalu</td>
                  <td>Budi Manager</td>
                  <td>Menyelesaikan lembar evaluasi (5 Pegawai)</td>
                </tr>
                <tr>
                  <td>1 Jam lalu</td>
                  <td>Fadhil Adrian</td>
                  <td>Membuka rapor kinerja</td>
                </tr>
                <tr>
                  <td>Kemarin</td>
                  <td>System</td>
                  <td>Auto-generate reminder email</td>
                </tr>
              </tbody>
            </table>
          </div>

        </main>
      </div>
    </div>
  );
}
