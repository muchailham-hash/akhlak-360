"use client";
'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Sidebar from '../../../../components/Sidebar';
import Topbar from '../../../../components/Topbar';

function FormPenilaianContent() {
  const searchParams = useSearchParams();
  const targetId = searchParams.get('targetId');
  const typeParam = searchParams.get('type') || 'peer';

  const [activeStep, setActiveStep] = useState(0);
  const [scores, setScores] = useState({});
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [targetUser, setTargetUser] = useState(null);

  useEffect(() => {
    // Get current user
    const saved = localStorage.getItem('user');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
    
    // Fetch target user details
    if (targetId) {
      fetch(`/api/users/${targetId}`)
        .then(r => r.json())
        .then(data => setTargetUser(data))
        .catch(console.error);
    }
  }, [targetId]);

  const parameters = [
    { key: 'Amanah', title: 'Amanah', desc: 'Memegang teguh kepercayaan yang diberikan.', letter: 'A' },
    { key: 'Kompeten', title: 'Kompeten', desc: 'Terus belajar dan mengembangkan kapabilitas.', letter: 'K' },
    { key: 'Harmonis', title: 'Harmonis', desc: 'Saling peduli dan menghargai perbedaan.', letter: 'H' },
    { key: 'Loyal', title: 'Loyal', desc: 'Berdedikasi dan mengutamakan kepentingan Bangsa dan Negara.', letter: 'L' },
    { key: 'Adaptif', title: 'Adaptif', desc: 'Terus berinovasi dan antusias dalam menggerakkan ataupun menghadapi perubahan.', letter: 'A' },
    { key: 'Kolaboratif', title: 'Kolaboratif', desc: 'Membangun kerja sama yang sinergis.', letter: 'K' },
  ];

  const questionMap = {
    Amanah: [
      "Seberapa sering orang ini memenuhi janji dan komitmen yang telah dibuat?",
      "Seberapa baik orang ini bertanggung jawab atas tugas dan keputusan yang diambil?",
      "Seberapa konsisten orang ini berpegang teguh pada nilai moral dan etika kerja?"
    ],
    Kompeten: [
      "Seberapa proaktif orang ini dalam meningkatkan kompetensi dan keahlian dirinya?",
      "Seberapa sering orang ini membantu rekan kerja lain untuk belajar dan berkembang?",
      "Seberapa baik kualitas penyelesaian tugas yang diberikan kepada orang ini?"
    ],
    Harmonis: [
      "Seberapa baik orang ini menghargai perbedaan latar belakang atau pendapat rekan kerjanya?",
      "Seberapa sering orang ini bersedia menolong rekan kerja yang sedang kesulitan?",
      "Seberapa proaktif orang ini dalam membangun lingkungan kerja yang kondusif?"
    ],
    Loyal: [
      "Seberapa baik orang ini menjaga nama baik tim dan perusahaan di dalam maupun luar jam kerja?",
      "Seberapa tinggi dedikasi dan kerelaan berkorban orang ini untuk mencapai tujuan perusahaan?",
      "Seberapa baik kepatuhan orang ini terhadap arahan pimpinan (yang tidak bertentangan dengan etika)?"
    ],
    Adaptif: [
      "Seberapa cepat orang ini menyesuaikan diri dengan lingkungan atau perubahan baru?",
      "Seberapa sering orang ini memberikan ide inovatif untuk memperbaiki proses kerja?",
      "Seberapa proaktif orang ini dalam mengambil tindakan untuk menghadapi tantangan?"
    ],
    Kolaboratif: [
      "Seberapa baik orang ini memberikan kesempatan kepada berbagai pihak untuk berkontribusi?",
      "Seberapa terbuka orang ini dalam bekerja sama secara sinergis dengan departemen lain?",
      "Seberapa optimal orang ini dalam menggerakkan dan memanfaatkan sumber daya yang ada?"
    ]
  };

  const currentParam = parameters[activeStep];
  const questions = questionMap[currentParam.key as keyof typeof questionMap];

  const handleScoreChange = (qIndex, value) => {
    setScores(prev => ({
      ...prev,
      [`${currentParam.key}_q${qIndex}`]: value
    }));
  };

  const handleNext = () => {
    if (activeStep < parameters.length - 1) setActiveStep(prev => prev + 1);
  };

  const handlePrev = () => {
    if (activeStep > 0) setActiveStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!currentUser || !targetUser) {
      return alert('Data Evaluator atau Evaluatee tidak valid!');
    }

    setSubmitting(true);
    try {
      const finalScores = {
        Amanah: parseInt(scores['Amanah_q0']) || 4,
        Kompeten: parseInt(scores['Kompeten_q0']) || 4,
        Harmonis: parseInt(scores['Harmonis_q0']) || 4,
        Loyal: parseInt(scores['Loyal_q0']) || 4,
        Adaptif: parseInt(scores['Adaptif_q0']) || 4,
        Kolaboratif: parseInt(scores['Kolaboratif_q0']) || 4,
      };

      const payload = {
        evaluator_id: currentUser.id, 
        evaluatee_id: targetUser.id, 
        type: typeParam,
        scores: finalScores,
        notes: notes
      };

      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert('Evaluasi berhasil disimpan ke PostgreSQL!');
        // Redirect back based on user role
        window.location.href = `/${currentUser.role === 'atasan' ? 'atasan' : 'karyawan'}/beranda`;
      } else {
        const err = await res.json();
        alert('Gagal: ' + (err.error || 'Terjadi kesalahan'));
      }
    } catch (error) {
      console.error(error);
      alert('Gagal terhubung ke API Server');
    } finally {
      setSubmitting(false);
    }
  };

  if (!targetId) {
    return (
      <div className="app-layout">
        <Sidebar role="karyawan" />
        <div className="main-wrapper">
          <Topbar title="Lembar Evaluasi" role={currentUser?.role || 'karyawan'} />
          <main className="main-content">
            <div style={{padding:'40px', textAlign:'center'}}>
              <h2 style={{marginBottom: '16px'}}>Target Evaluasi Tidak Ditemukan</h2>
              <p style={{marginBottom: '24px', color: 'var(--text-muted)'}}>Silakan kembali ke Beranda dan klik tombol "Isi Sekarang" pada tugas evaluasi yang tersedia.</p>
              <a href="/karyawan/beranda" className="btn btn-primary" style={{textDecoration: 'none'}}>Kembali ke Beranda</a>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!targetUser) return <div style={{padding:'40px', textAlign:'center'}}>Memuat Data Target...</div>;

  return (
    <div className="app-layout">
      <Sidebar role="karyawan" />
      <div className="main-wrapper">
        <Topbar title="Lembar Evaluasi" role={currentUser?.role || 'karyawan'} />
        <main className="main-content">

      {/* Info Header */}
      <div className="card mb-24" style={{background:'linear-gradient(135deg, var(--bg-card), var(--bg-main))'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'16px'}}>
          <div style={{display:'flex', gap:'16px', alignItems:'flex-start'}}>
            <span className="avatar avatar-lg" style={{marginTop:'8px'}}>
              {targetUser.name.substring(0, 2).toUpperCase()}
            </span>
            <div>
              <div style={{marginBottom:'8px'}}>
                <div style={{fontSize:'12px', color:'var(--text-muted)'}}>Menilai (Evaluatee):</div>
                <div style={{fontSize:'18px', fontWeight:700, color:'var(--primary)'}}>
                  {targetUser.name} <span style={{fontSize:'14px', color:'var(--text-muted)', fontWeight:400}}>— {targetUser.department}</span>
                </div>
              </div>
              
              <div className="chips">
                <span className="chip" style={{background:'var(--primary)', color:'#FFF', textTransform:'capitalize'}}>
                  Penilaian {typeParam}
                </span>
              </div>
            </div>
          </div>
          
          <div style={{textAlign: 'right'}}>
            <div style={{marginBottom:'8px'}}>
              <div style={{fontSize:'12px', color:'var(--text-muted)'}}>Penilai (Anda):</div>
              <div style={{fontSize:'16px', fontWeight:600}}>{currentUser?.name}</div>
            </div>
            <div className="text-sm text-muted mt-8">Batas Waktu: 14 Apr 2026</div>
            <span className="badge badge-warning" style={{marginTop: '4px'}}>Sisa 5 Hari</span>
          </div>
        </div>
      </div>

          {/* Step Indicator */}
          <div className="steps">
            {parameters.map((param, index) => (
              <div key={param.key} className={`step ${index === activeStep ? 'active' : index < activeStep ? 'done' : ''}`}>
                <div className="step-circle">{index + 1}</div>
                <div className="step-label">{param.title}</div>
              </div>
            ))}
          </div>

          {/* Form Container */}
          <div className="card mb-24" style={{boxShadow: 'var(--shadow-md)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px'}}>
              <div style={{width: '40px', height: '40px', background: 'var(--primary)', color: '#FFF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 700}}>
                {currentParam.letter}
              </div>
              <div className="card-title" style={{fontSize: '20px'}}>{currentParam.title}</div>
            </div>
            <div className="card-subtitle mb-24" style={{fontStyle: 'italic', fontSize: '14px', paddingLeft: '52px', color: 'var(--secondary)'}}>
              {currentParam.desc}
            </div>

            {questions.map((q, qIndex) => {
              const qKey = `${currentParam.key}_q${qIndex}`;
              return (
                <div key={qIndex} className="question-card">
                  <div className="question-number">Pertanyaan {qIndex + 1} dari {questions.length}</div>
                  <div className="question-text">{q}</div>
                  <div className="radio-scale">
                    {[1, 2, 3, 4, 5].map(val => (
                      <label key={val} className={`radio-option ${scores[qKey] === val ? 'selected' : ''}`}>
                        <input 
                          type="radio" 
                          name={qKey} 
                          style={{display: 'none'}} 
                          checked={scores[qKey] === val}
                          onChange={() => handleScoreChange(qIndex, val)}
                        />
                        <div className="radio-circle"></div>
                        <span className="radio-option-val">{val}</span>
                        <span className="radio-option-lbl">
                          {val === 1 && 'Sangat Kurang'}
                          {val === 2 && 'Kurang'}
                          {val === 3 && 'Cukup'}
                          {val === 4 && 'Baik'}
                          {val === 5 && 'Sangat Baik'}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="form-group mt-24">
              <label className="form-label" style={{fontSize: '15px', color: 'var(--primary)'}}>Komentar Anonim (Opsional)</label>
              <div className="text-sm text-muted mb-8" style={{fontSize:'12px'}}>Komentar ini akan bersifat anonim dan tidak akan menampilkan nama Anda di hasil akhir.</div>
              <textarea 
                className="form-textarea" 
                placeholder="Tulis masukan membangun untuk atasan Anda..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              ></textarea>
            </div>
          </div>

          {/* Sticky Bottom Navigation */}
          <div className="bottom-bar">
            <button 
              className="btn btn-outline" 
              onClick={handlePrev}
              disabled={activeStep === 0} 
              style={{opacity: activeStep === 0 ? 0.5 : 1, cursor: activeStep === 0 ? 'not-allowed' : 'pointer'}}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z"/></svg> Sebelumnya
            </button>
            <span className="bottom-bar-center">{activeStep + 1} / 6 Nilai AKHLAK</span>
            
            {activeStep < parameters.length - 1 ? (
              <button className="btn btn-primary" onClick={handleNext}>
                Selanjutnya <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Menyimpan...' : 'Submit Evaluasi'} <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </button>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}

export default function FormPenilaianKaryawan() {
  return (
    <Suspense fallback={<div style={{padding:'40px', textAlign:'center'}}>Memuat halaman penilaian...</div>}>
      <FormPenilaianContent />
    </Suspense>
  );
}

