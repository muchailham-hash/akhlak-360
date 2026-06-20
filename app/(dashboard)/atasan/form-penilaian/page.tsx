"use client";
'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function FormPenilaianAtasan() {
  const [activeStep, setActiveStep] = useState(0);
  const [scores, setScores] = useState({});
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [evaluators, setEvaluators] = useState([]);
  const [evaluatees, setEvaluatees] = useState([]);
  const [selectedEvaluator, setSelectedEvaluator] = useState('');
  const [selectedEvaluatee, setSelectedEvaluatee] = useState('');

  useEffect(() => {
    // Fetch evaluators (Atasan)
    fetch('/api/users?role=atasan').then(r => r.json()).then(data => {
      setEvaluators(data);
      if(data.length > 0) setSelectedEvaluator(data[0].id);
    });
    // Fetch evaluatees (Karyawan)
    fetch('/api/users?role=karyawan').then(r => r.json()).then(data => {
      setEvaluatees(data);
      if(data.length > 0) setSelectedEvaluatee(data[0].id);
    });
  }, []);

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
      "Seberapa sering karyawan ini menyelesaikan tugas sesuai deadline yang diberikan?",
      "Seberapa baik karyawan bertanggung jawab terhadap hasil pekerjaannya?",
      "Seberapa konsisten karyawan berpegang teguh pada nilai moral perusahaan?"
    ],
    Kompeten: [
      "Seberapa proaktif karyawan ini dalam meningkatkan kompetensinya?",
      "Seberapa sering karyawan ini membantu rekan setimnya untuk berkembang?",
      "Seberapa baik kualitas penyelesaian tugas karyawan ini?"
    ],
    Harmonis: [
      "Seberapa baik karyawan ini menghargai perbedaan latar belakang anggota tim?",
      "Seberapa sering karyawan ini bersedia menolong rekan kerja yang kesulitan?",
      "Seberapa proaktif karyawan ini dalam membangun lingkungan kerja yang kondusif?"
    ],
    Loyal: [
      "Seberapa baik karyawan menjaga nama baik dan rahasia perusahaan?",
      "Seberapa tinggi dedikasi karyawan untuk mencapai target departemen?",
      "Seberapa baik kepatuhan karyawan ini terhadap kebijakan dan arahan atasan?"
    ],
    Adaptif: [
      "Seberapa cepat karyawan ini menyesuaikan diri dengan perubahan arah proyek?",
      "Seberapa sering karyawan ini memberikan ide inovatif untuk memperbaiki proses?",
      "Seberapa proaktif karyawan ini bertindak menghadapi masalah tak terduga?"
    ],
    Kolaboratif: [
      "Seberapa baik karyawan ini melibatkan orang lain untuk mencapai tujuan bersama?",
      "Seberapa terbuka karyawan ini dalam menerima masukan dari berbagai pihak?",
      "Seberapa optimal karyawan ini berkolaborasi secara sinergis lintas departemen?"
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
    if (!selectedEvaluator || !selectedEvaluatee) {
      return alert('Mohon pilih Evaluator dan Evaluatee terlebih dahulu!');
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
        evaluator_id: parseInt(selectedEvaluator), 
        evaluatee_id: parseInt(selectedEvaluatee), 
        type: 'superior',
        scores: finalScores,
        notes: notes
      };

      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert('Evaluasi Atasan berhasil disimpan ke Database (PostgreSQL)!');
        window.location.href = '/atasan/beranda';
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

  const currentTargetUser = evaluatees.find(u => u.id == selectedEvaluatee);

  return (
    <div className="app-layout">
      <Sidebar role="atasan" />
      <div className="main-wrapper">
        <Topbar title="Lembar Evaluasi" role="atasan" />
        <main className="main-content">

          {/* Info Header */}
          <div className="card mb-24" style={{background:'linear-gradient(135deg, var(--bg-card), var(--bg-main))'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'16px'}}>
              <div style={{display:'flex', gap:'16px', alignItems:'flex-start'}}>
                <span className="avatar avatar-lg" style={{marginTop:'8px'}}>
                  {currentTargetUser ? currentTargetUser.name.substring(0, 2).toUpperCase() : '??'}
                </span>
                <div>
                  <div style={{marginBottom:'8px'}}>
                    <div style={{fontSize:'12px', color:'var(--text-muted)'}}>Menilai Bawahan:</div>
                    <select className="form-select" style={{width:'250px', fontSize:'16px', fontWeight:700, color:'var(--primary)'}} value={selectedEvaluatee} onChange={e => setSelectedEvaluatee(e.target.value)}>
                      {evaluatees.map(u => <option key={u.id} value={u.id}>{u.name} — {u.department}</option>)}
                    </select>
                  </div>
                  
                  <div className="chips">
                    <span className="chip" style={{background:'var(--primary)', color:'#FFF'}}>Penilaian Bawahan</span>
                  </div>
                </div>
              </div>
              
              <div style={{textAlign:'right'}}>
                <div style={{marginBottom:'8px'}}>
                  <div style={{fontSize:'12px', color:'var(--text-muted)'}}>Penilai (Anda):</div>
                  <select className="form-select" style={{width:'250px'}} value={selectedEvaluator} onChange={e => setSelectedEvaluator(e.target.value)}>
                    {evaluators.map(u => <option key={u.id} value={u.id}>{u.name} — {u.department}</option>)}
                  </select>
                </div>
                <div className="text-sm text-muted mt-8">Batas Waktu: 14 Apr 2026</div>
                <span className="badge badge-warning" style={{marginTop:'4px'}}>Sisa 5 Hari</span>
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
              <label className="form-label" style={{fontSize: '15px', color: 'var(--primary)'}}>Catatan Kualitatif / Feedback (Opsional)</label>
              <div className="text-sm text-muted mb-8" style={{fontSize:'12px'}}>Berikan feedback spesifik mengenai nilai {currentParam.title} dari karyawan ini.</div>
              <textarea 
                className="form-textarea" 
                placeholder={`Contoh: Karyawan sudah sangat baik dalam nilai ${currentParam.title}...`}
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

