"use client";
'use client';
import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function ExportManajemen() {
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
        body: JSON.stringify({ format: format, type: 'rekap_global' })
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
    a.download = format === 'pdf' ? 'Executive_Summary_S1_2026.pdf' : 'Executive_Summary_S1_2026.xlsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="app-layout">
      <Sidebar role="manajemen" />
      <div className="main-wrapper">
        <Topbar title="Export Laporan Eksekutif" role="manajemen" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">Generate Laporan Eksekutif</h1>
            <div className="text-sm text-muted">Hasilkan laporan komprehensif tingkat perusahaan untuk keperluan audit dan evaluasi direksi.</div>
          </div>

          <div className="grid-60-40">
            <div className="card">
              <div className="card-title mb-16">Konfigurasi Laporan</div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Periode</label>
                  <select className="form-select"><option>Semester 1 — 2026</option><option>Semester 2 — 2025</option></select>
                </div>
                <div className="form-group">
                  <label className="form-label">Format Output</label>
                  <select className="form-select" value={format} onChange={e => setFormat(e.target.value)}>
                    <option value="pdf">Executive Summary (PDF)</option>
                    <option value="excel">Raw Data (Excel)</option>
                  </select>
                </div>
                <div className="form-group" style={{gridColumn: 'span 2'}}>
                  <label className="form-label">Filter Divisi</label>
                  <select className="form-select"><option>Seluruh Perusahaan (Semua Divisi)</option><option>Divisi Spesifik...</option></select>
                </div>
              </div>
              
              <div className="mt-16 mb-24" style={{padding:'16px', background:'var(--bg-main)', borderRadius:'var(--radius-md)', border:'1px solid var(--border)'}}>
                <div style={{fontWeight:600, fontSize:'14px', marginBottom:'12px', color:'var(--text-main)'}}>Pilih Metrik untuk Disertakan:</div>
                <label style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px', cursor:'pointer'}}>
                  <input type="checkbox" defaultChecked style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px'}}>Ringkasan KPI Partisipasi</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px', cursor:'pointer'}}>
                  <input type="checkbox" defaultChecked style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px'}}>Distribusi Skor per Divisi & Demografi</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px', cursor:'pointer'}}>
                  <input type="checkbox" defaultChecked style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px'}}>Daftar Top 10 & Bottom 10 Performers</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'12px', cursor:'pointer'}}>
                  <input type="checkbox" style={{width:'16px', height:'16px', accentColor:'var(--primary)'}} />
                  <span style={{fontSize:'14px'}}>Feedback Kualitatif (Di-summarize oleh AI)</span>
                </label>
              </div>

              <button className="btn btn-primary" onClick={handleGenerate} disabled={isGenerating} style={{width:'100%', justifyContent:'center', padding:'14px', fontSize:'16px', background:'linear-gradient(135deg, var(--primary), var(--secondary))', border:'none'}}>
                {isGenerating ? (
                  <>Memproses AI Summarization & Data...</>
                ) : (
                  <><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Generate Laporan Eksekutif</>
                )}
              </button>
            </div>

            <div className="card text-center" style={{background: isGenerated ? 'var(--success-bg)' : 'linear-gradient(135deg, var(--bg-main), #FFF)', border: isGenerated ? '1px solid var(--success)' : '1px dashed var(--border-focus)', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
              {isGenerated ? (
                <>
                  <div style={{width:'80px', height:'80px', background:'var(--success)', color:'#FFF', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'20px'}}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  </div>
                  <div style={{fontSize:'18px', fontWeight:700, color:'var(--success)', marginBottom:'8px'}}>Siap Diunduh!</div>
                  <div style={{fontSize:'14px', color:'var(--text-main)', marginBottom:'24px', maxWidth:'250px'}}>Executive_Summary_S1_2026.pdf (8.7 MB) berhasil di-generate.</div>
                  <button className="btn btn-primary" onClick={handleDownload}>Unduh Laporan Sekarang</button>
                </>
              ) : (
                <>
                  <div style={{width:'80px', height:'80px', background:'rgba(46,134,171,0.1)', color:'var(--secondary)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'20px'}}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/></svg>
                  </div>
                  <div style={{fontSize:'18px', fontWeight:700, color:'var(--primary)', marginBottom:'8px'}}>Laporan Belum Dibuat</div>
                  <div style={{fontSize:'14px', color:'var(--text-muted)', marginBottom:'24px', maxWidth:'250px'}}>Atur konfigurasi di sebelah kiri, dan klik "Generate" untuk menghasilkan file PDF/Excel.</div>
                  <button className="btn btn-outline" disabled style={{opacity:0.5, cursor:'not-allowed'}}>Unduh Laporan</button>
                </>
              )}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

