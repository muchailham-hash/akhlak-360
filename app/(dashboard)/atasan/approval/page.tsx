"use client";
'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function ApprovalAtasan() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) return;
    const u = JSON.parse(storedUser);

    fetch(`/api/nominations?approverId=${u.id}`)
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) return;
        // Group by nominator
        const grouped: Record<string, any> = {};
        data.forEach(nom => {
          if (!grouped[nom.nominator_id]) {
            grouped[nom.nominator_id] = {
              id: nom.id, // primary key of one of the nominations for action
              name: nom.nominator.name,
              nip: nom.nominator.nik,
              department: nom.nominator.department,
              initials: nom.nominator.name.substring(0, 2).toUpperCase(),
              status: nom.status === 'PENDING' ? 'Menunggu Approval' : nom.status === 'APPROVED' ? 'Disetujui' : 'Ditolak',
              raw_nominations: []
            };
          }
          grouped[nom.nominator_id].raw_nominations.push(nom);
        });

        const formatted = Object.values(grouped).map(group => ({
          ...group,
          peers: group.raw_nominations.map((n, i) => ({
            no: i + 1,
            name: n.nominee.name,
            relation: 'Peer',
            badge: 'outline',
            weight: '20%',
            nom_id: n.id // keep track of the specific nomination ID
          }))
        }));
        
        setRequests(formatted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const stats = {
    menunggu: requests.filter(r => r.status === 'Menunggu Approval').length,
    disetujui: requests.filter(r => r.status === 'Disetujui').length,
    ditolak: requests.filter(r => r.status === 'Ditolak').length
  };

  const handleAction = async (id, action) => {
    const newStatus = action === 'approve' ? 'APPROVED' : 'REJECTED';
    
    try {
      const res = await fetch('/api/nominations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });
      
      if (res.ok) {
        setRequests(prev => prev.map(req => {
          if (req.id === id) {
            return { ...req, status: action === 'approve' ? 'Disetujui' : 'Ditolak' };
          }
          return req;
        }));
        alert(`Permintaan berhasil di-${action === 'approve' ? 'Setujui' : 'Tolak'}!`);
      } else {
        alert('Gagal mengupdate status');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar role="atasan" />
      <div className="main-wrapper">
        <Topbar title="Approval Peer" role="atasan" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Approval Daftar Penilai (Peer)</h1>
            <div className="page-actions">
              <span className="badge badge-warning">{stats.menunggu} Menunggu</span>
              <span className="badge badge-success">{stats.disetujui} Disetujui</span>
              <span className="badge badge-danger">{stats.ditolak} Ditolak</span>
            </div>
          </div>

          {loading ? (
            <div className="card text-center" style={{padding: '40px'}}>Memuat permintaan approval...</div>
          ) : requests.length === 0 ? (
            <div className="card text-center" style={{padding: '40px'}}>Belum ada permintaan yang masuk.</div>
          ) : (
            requests.map(req => (
              <div key={req.id} className="card mb-24" style={{borderTop: req.status === 'Menunggu Approval' ? '4px solid var(--warning)' : req.status === 'Disetujui' ? '4px solid var(--success)' : '4px solid var(--danger)'}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
                  <div style={{display:'flex', gap:'16px', alignItems:'center'}}>
                    <span className="avatar avatar-lg">{req.initials}</span>
                    <div>
                      <div style={{fontSize:'18px', fontWeight:700, color:'var(--primary)'}}>{req.name}</div>
                      <div className="text-sm text-muted" style={{marginTop:'4px'}}>NIP: {req.nip} | {req.department}</div>
                    </div>
                  </div>
                  <span className={`badge badge-${req.status === 'Menunggu Approval' ? 'warning' : req.status === 'Disetujui' ? 'success' : 'danger'}`} style={{fontSize:'13px', padding:'6px 12px'}}>
                    {req.status}
                  </span>
                </div>
                
                <div className="table-wrapper mb-16">
                  <table>
                    <thead><tr><th>No</th><th>Nama Penilai Diajukan</th><th>Hubungan</th><th>Bobot</th></tr></thead>
                    <tbody>
                      {req.peers.map(peer => (
                        <tr key={peer.no}>
                          <td>{peer.no}</td>
                          <td>{peer.name}</td>
                          <td><span className={`badge badge-${peer.badge}`}>{peer.relation}</span></td>
                          <td>{peer.weight}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {req.status === 'Menunggu Approval' ? (
                  <div style={{background:'var(--bg-main)', padding:'16px', borderRadius:'var(--radius-md)'}}>
                    <label className="form-label">Catatan Atasan (opsional)</label>
                    <textarea className="form-textarea" placeholder="Tulis catatan jika ditolak atau disetujui dengan syarat..." rows={2} style={{background:'#FFF'}}></textarea>
                    <div style={{display:'flex', gap:'12px', marginTop:'16px', justifyContent:'flex-end'}}>
                      <button className="btn btn-danger" onClick={() => handleAction(req.id, 'reject')} style={{background:'var(--danger)', color:'#FFF', border:'none'}}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg> Tolak
                      </button>
                      <button className="btn btn-success" onClick={() => handleAction(req.id, 'approve')} style={{background:'var(--success)', color:'#FFF', border:'none'}}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Setujui
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{background: req.status === 'Disetujui' ? 'var(--success-bg)' : 'var(--danger-bg)', padding:'16px', borderRadius:'var(--radius-md)', color: req.status === 'Disetujui' ? 'var(--success)' : 'var(--danger)', fontWeight:600, textAlign:'center'}}>
                    Permintaan telah {req.status}.
                  </div>
                )}
              </div>
            ))
          )}

        </main>
      </div>
    </div>
  );
}

