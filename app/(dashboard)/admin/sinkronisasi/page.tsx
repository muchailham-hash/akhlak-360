'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function SinkronisasiHRIS() {
  const [user, setUser] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState('-');
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/sync');
      if (res.ok) {
        const data = await res.json();
        const formattedLogs = data.map((log: any) => ({
          time: new Date(log.created_at).toLocaleString('id-ID'),
          message: `Sync ${log.entity_type === 'SUCCESS' ? 'successful' : 'process'}: ${log.entity_id} users processed.`,
          status: log.entity_type === 'SUCCESS' ? 'success' : 'info'
        }));
        setLogs(formattedLogs);
        if (formattedLogs.length > 0) {
          setLastSync(formattedLogs[0].time);
        }
      }
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  };

  const handleSync = async () => {
    if (!user) return alert('Silakan login terlebih dahulu');
    
    setIsSyncing(true);
    try {
      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id })
      });
      
      if (res.ok) {
        // Refresh logs
        await fetchLogs();
        alert('Sinkronisasi HRIS Berhasil!');
      } else {
        alert('Gagal menyinkronkan data.');
      }
    } catch (error) {
      console.error('Error during sync:', error);
      alert('Terjadi kesalahan koneksi.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar role="admin" />
      <div className="main-wrapper">
        <Topbar title="Sinkronisasi HRIS" role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Integrasi & Sinkronisasi Sistem HRIS</h1>
          </div>

          <div className="card mb-24">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ margin: '0 0 8px 0' }}>Status Sinkronisasi</h3>
                <p className="text-muted text-sm" style={{ margin: 0 }}>Sinkronisasi terakhir dilakukan pada: <strong>{lastSync}</strong></p>
              </div>
              <button className="btn btn-primary" onClick={handleSync} disabled={isSyncing}>
                {isSyncing ? (
                  <>Menyinkronkan Data...</>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
                      <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>
                    </svg>
                    Sinkronkan Sekarang
                  </>
                )}
              </button>
            </div>
            
            {isSyncing && (
              <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: 'var(--radius-md)', marginTop: '16px' }}>
                <div className="progress-bar mb-8"><div className="progress-fill" style={{ width: '100%', animation: 'loading 3s linear' }}></div></div>
                <div className="text-center text-sm text-muted">Menghubungkan ke API HRIS Eksternal...</div>
                <style>{`@keyframes loading { 0% { width: 0%; } 100% { width: 100%; } }`}</style>
              </div>
            )}
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 16px 0' }}>Riwayat Sinkronisasi</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Waktu</th>
                    <th>Status</th>
                    <th>Pesan Log</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center', opacity: 0.5 }}>Belum ada riwayat sinkronisasi.</td>
                    </tr>
                  ) : (
                    logs.map((log, i) => (
                      <tr key={i}>
                        <td>{log.time}</td>
                        <td>
                          <span className={`badge badge-${log.status === 'success' ? 'success' : 'danger'}`}>
                            {log.status === 'success' ? 'Berhasil' : 'Gagal'}
                          </span>
                        </td>
                        <td style={{ color: log.status === 'error' ? 'var(--danger)' : 'inherit' }}>{log.message}</td>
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
