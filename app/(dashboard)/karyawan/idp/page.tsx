'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function IDPKaryawan() {
  const [user, setUser] = useState<any>(null);
  const [idp, setIdp] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Form states for new goal
  const [showForm, setShowForm] = useState(false);
  const [newAction, setNewAction] = useState('');
  const [newTimeline, setNewTimeline] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchIDP(parsedUser.id);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchIDP = async (userId: number) => {
    try {
      const res = await fetch(`/api/idp?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        // The API returns {} if not found, check if it has id
        if (data && data.id) {
          setIdp(data);
        }
      }
    } catch (error) {
      console.error('Error fetching IDP:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGoal = async () => {
    if (!newAction || !newTimeline) return;

    const currentGoals = idp?.goals ? (Array.isArray(idp.goals) ? idp.goals : JSON.parse(idp.goals)) : [];
    const updatedGoals = [...currentGoals, { action: newAction, timeline: newTimeline }];

    const payload = {
      user_id: user.id,
      strengths: idp?.strengths || '',
      weaknesses: idp?.weaknesses || '',
      goals: updatedGoals
    };

    try {
      const res = await fetch('/api/idp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        setIdp(data.idp);
        setShowForm(false);
        setNewAction('');
        setNewTimeline('');
      } else {
        alert('Gagal menyimpan rencana baru');
      }
    } catch (error) {
      console.error('Error saving goal:', error);
      alert('Terjadi kesalahan');
    }
  };

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Memuat data IDP...</div>;
  }

  if (!user) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Silakan login terlebih dahulu.</div>;
  }

  const goalsList = idp?.goals ? (Array.isArray(idp.goals) ? idp.goals : JSON.parse(idp.goals)) : [];

  return (
    <div className="app-layout">
      <Sidebar role="karyawan" />
      <div className="main-wrapper">
        <Topbar title="Rencana Pengembangan" role="karyawan" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Individual Development Plan (IDP)</h1>
            <div className="page-actions">
              <button className="btn btn-outline" onClick={() => alert('Fitur download PDF segera hadir!')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                </svg> Download PDF
              </button>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="card mb-24" style={{background:'var(--bg-main)', border:'none', boxShadow:'none'}}>
            <div style={{display:'flex', alignItems:'center', gap:'20px', flexWrap:'wrap'}}>
              <span className="avatar avatar-xl">{user.name.substring(0, 2).toUpperCase()}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:'24px', fontWeight:800, color:'var(--primary)'}}>{user.name}</div>
                <div className="text-sm text-muted" style={{marginTop:'4px'}}>
                  NIP: {user.nik} | {user.department}
                </div>
              </div>
              <div style={{textAlign:'right', paddingLeft:'24px', borderLeft:'1px solid var(--border)'}}>
                <div style={{fontSize:'12px', color:'var(--text-muted)', fontWeight:600, textTransform:'uppercase'}}>Status IDP</div>
                <div style={{fontSize:'20px', fontWeight:800, color: idp ? 'var(--success)' : 'var(--warning)', lineHeight:1}}>
                  {idp ? idp.status : 'BELUM DIBUAT'}
                </div>
              </div>
            </div>
          </div>

          <div className="grid-2 mb-24">
            {/* Strengths */}
            <div className="card" style={{borderTop:'4px solid var(--success)'}}>
              <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px'}}>
                <div style={{width:'32px', height:'32px', background:'var(--success-bg)', color:'var(--success)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                </div>
                <div className="card-title" style={{margin:0}}>Kekuatan Utama (Strengths)</div>
              </div>
              
              <div style={{fontSize:'14px', color:'var(--text-main)', lineHeight:1.6}}>
                {idp?.strengths ? idp.strengths : 'Belum ada data kekuatan utama yang dicatat.'}
              </div>
            </div>

            {/* Improvements */}
            <div className="card" style={{borderTop:'4px solid var(--warning)'}}>
              <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px'}}>
                <div style={{width:'32px', height:'32px', background:'var(--warning-bg)', color:'var(--warning)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                </div>
                <div className="card-title" style={{margin:0}}>Area Pengembangan (Improvements)</div>
              </div>
              
              <div style={{fontSize:'14px', color:'var(--text-main)', lineHeight:1.6}}>
                {idp?.weaknesses ? idp.weaknesses : 'Belum ada data area pengembangan yang dicatat.'}
              </div>
            </div>
          </div>

          {/* IDP Table */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Rencana Aksi (Action Plan)</div>
              <button className="btn btn-sm btn-primary" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Batal' : '+ Tambah Rencana'}
              </button>
            </div>
            
            {showForm && (
              <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label className="form-label">Rencana Aksi / Program</label>
                    <input type="text" className="form-input" value={newAction} onChange={e => setNewAction(e.target.value)} placeholder="Contoh: Mengikuti Pelatihan AWS" />
                  </div>
                  <div>
                    <label className="form-label">Timeline (Target Waktu)</label>
                    <input type="text" className="form-input" value={newTimeline} onChange={e => setNewTimeline(e.target.value)} placeholder="Contoh: Q3 2026" />
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={handleAddGoal}>Simpan Rencana</button>
              </div>
            )}

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Rencana Aksi / Program</th>
                    <th>Timeline</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {goalsList.length > 0 ? (
                    goalsList.map((goal: any, idx: number) => (
                      <tr key={idx}>
                        <td>{idx + 1}</td>
                        <td>{goal.action}</td>
                        <td>{goal.timeline}</td>
                        <td><span className="badge badge-outline">Belum Mulai</span></td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', opacity: 0.5 }}>Belum ada rencana aksi yang ditambahkan.</td>
                    </tr>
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
