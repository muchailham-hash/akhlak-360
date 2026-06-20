"use client";
'use client';
import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function ExportAtasan() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [fileUrl, setFileUrl] = useState(null);
  const [format, setFormat] = useState('pdf');

  const handleGenerate = async () => {
    setIsGenerating(true);
    setIsGenerated(false);
    
    try {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ format: format, type: 'rekap_tim' })
      });
      
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        setFileUrl(url);
        setIsGenerated(true);
      } else {
        alert('Gagal menghasilkan laporan');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!fileUrl) return;
    const a = document.createElement('a');
    a.href = fileUrl;
    a.download = format === 'pdf' ? 'Laporan_Penilaian_Tim.pdf' : 'Laporan_Penilaian_Tim.xlsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="app-layout">
      <Sidebar role="atasan" />
      <div className="main-wrapper">
        <Topbar title="Export Laporan" role="atasan" />
        <main className="main-content">
          <div className="page-header"><h1 className="page-title">Export Laporan Penilaian Tim</h1></div>

          <div className="grid-60-40">
            <div className="card">
              <div className="card-title mb-16">Konfigurasi Laporan</div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Jadwal Evaluasi</label>
                  <select className="form-select"><option>Semester 1 — 2026</option><option>Semester 2 — 2025</option></select>
                </div>
                <div className="form-group">
                  <label className="form-label">Format Output</label>
                  <select className="form-select" value={format} onChange={e => setFormat(e.target.value)}>
                    <option value="pdf">PDF Document (.pdf)</option>
                    <option value="excel">Excel Spreadsheet (.xlsx)</option>
                  </select>
                </div>
                <div className="form-group" style={{gridColumn: 'span 2'}}>
                  <label className="form-label">Cakupan Data</label>
                  <select className="form-select"><option>Seluruh Bawahan Langsung (Summary Tim)</option><option>Per Individu (Detail Laporan per Karyawan)</option></select>
                </div>
              </div>
              
              <div style={{marginTop:'16px', padding:'16px', background:'var(--bg-main)', borderRadius:'var(--radius-md)', border:'1px solid var(--border)'}}>
                <label style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px', cursor:'pointer'}}>
                  <input type="checkbox" defaultChecked style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px', fontWeight:500}}>Sertakan Grafik Analitik (Radar Chart & Bar Chart)</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px', cursor:'pointer'}}>
                  <input type="checkbox" defaultChecked style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px', fontWeight:500}}>Sertakan Gap Analysis (Self vs Others)</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'12px', cursor:'pointer'}}>
                  <input type="checkbox" style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px', fontWeight:500}}>Sertakan Komentar Kualitatif (Anonim)</span>
                </label>
              </div>

              <button className="btn btn-primary mt-24" onClick={handleGenerate} disabled={isGenerating} style={{width:'100%', justifyContent:'center', padding:'14px', fontSize:'16px'}}>
                {isGenerating ? (
                  <>Mempersiapkan Data...</>
                ) : (
                  <><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Generate Laporan</>
                )}
              </button>
            </div>

            <div className="card" style={{background: isGenerated ? 'var(--success-bg)' : 'var(--bg-main)', border: isGenerated ? '1px solid var(--success)' : '1px dashed var(--border-focus)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px', textAlign:'center'}}>
              {isGenerated ? (
                <>
                  <div style={{width:'80px', height:'80px', background:'var(--success)', color:'#FFF', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'20px'}}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  </div>
                  <div style={{fontSize:'18px', fontWeight:700, color:'var(--success)', marginBottom:'8px'}}>Siap Diunduh!</div>
                  <div style={{fontSize:'14px', color:'var(--text-main)', marginBottom:'24px', maxWidth:'250px'}}>Dokumen Laporan_Penilaian_Tim.pdf (2.4 MB) berhasil di-generate.</div>
                  <button className="btn btn-primary" onClick={handleDownload}>Unduh File Sekarang</button>
                </>
              ) : (
                <>
                  <div style={{width:'80px', height:'80px', background:'rgba(46,134,171,0.1)', color:'var(--secondary)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'20px'}}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                  </div>
                  <div style={{fontSize:'18px', fontWeight:700, color:'var(--primary)', marginBottom:'8px'}}>Preview Laporan</div>
                  <div style={{fontSize:'14px', color:'var(--text-muted)', marginBottom:'24px', maxWidth:'250px'}}>Atur konfigurasi di sebelah kiri dan klik "Generate Laporan" untuk melihat preview.</div>
                  <button className="btn btn-outline" disabled style={{opacity:0.5, cursor:'not-allowed'}}>Unduh File</button>
                </>
              )}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

