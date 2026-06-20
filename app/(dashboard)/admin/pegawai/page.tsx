"use client";
'use client';
import { useState, useEffect, useRef } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function DaftarPegawai() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDivisi, setFilterDivisi] = useState('Semua Divisi');
  const [filterRole, setFilterRole] = useState('Semua Jabatan');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form State
  const [formData, setFormData] = useState({ name: '', nik: '', email: '', department: 'Human Capital', role: 'karyawan' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Import State
  const fileInputRef = useRef(null);

  const fetchUsers = () => {
    setLoading(true);
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  // FILTER LOGIC
  const filteredUsers = users.filter(user => {
    const matchSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.nik.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDivisi = filterDivisi === 'Semua Divisi' || user.department === filterDivisi;
    const matchRole = filterRole === 'Semua Jabatan' || user.role === filterRole.toLowerCase();
    return matchSearch && matchDivisi && matchRole;
  });

  // HANDLERS
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Simulate parsing and upload
    alert(`Mengimpor data dari file: ${file.name}... Mohon tunggu.`);
    setTimeout(() => {
      alert('Import berhasil! Data tersinkronisasi.');
      // Reset input
      if(fileInputRef.current) fileInputRef.current.value = '';
    }, 1500);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, nik: user.nik, email: user.email, department: user.department, role: user.role });
    setIsEditModalOpen(true);
  };

  const handleSubmit = async (e, isEdit) => {
    e.preventDefault();
    setIsSubmitting(true);
    const method = isEdit ? 'PUT' : 'POST';
    const payload = isEdit ? { ...formData, id: editingUser.id } : formData;

    try {
      const res = await fetch('/api/users', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert(isEdit ? 'Data pegawai berhasil diupdate!' : 'Karyawan baru berhasil ditambahkan!');
        setIsAddModalOpen(false);
        setIsEditModalOpen(false);
        fetchUsers();
      } else {
        alert('Gagal menyimpan data.');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar role="admin" />
      <div className="main-wrapper">
        <Topbar title="Admin HR" role="admin" />
        <main className="main-content">
          
          <div className="page-header">
            <h1 className="page-title">Master Data Pegawai</h1>
            <div className="page-actions">
              <input type="file" accept=".xlsx, .xls" ref={fileInputRef} style={{ display: 'none' }} onChange={handleImport} />
              <button className="btn btn-outline" onClick={() => fileInputRef.current.click()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg> Import Excel
              </button>
              <button className="btn btn-primary" onClick={() => { setFormData({ name: '', nik: '', email: '', department: 'Human Capital', role: 'karyawan' }); setIsAddModalOpen(true); }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg> Tambah Karyawan
              </button>
            </div>
          </div>

          <div className="filter-bar">
            <div className="form-input-icon" style={{ flex: 1 }}>
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
              </span>
              <input type="text" className="form-input" placeholder="Cari nama, NIP..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <select className="form-select" value={filterDivisi} onChange={(e) => setFilterDivisi(e.target.value)}>
              <option>Semua Divisi</option>
              <option>Human Capital</option>
              <option>Operations</option>
              <option>Finance & Accounting</option>
            </select>
            <select className="form-select" value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
              <option>Semua Jabatan</option>
              <option value="admin">Admin</option>
              <option value="atasan">Atasan</option>
              <option value="karyawan">Karyawan</option>
              <option value="manajemen">Manajemen</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Pegawai</th>
                  <th>Divisi</th>
                  <th>Peran</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="text-center">Memuat data dari PostgreSQL...</td></tr>
                ) : filteredUsers.length === 0 ? (
                  <tr><td colSpan={5} className="text-center">Tidak ada data pegawai.</td></tr>
                ) : (
                  filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span className="avatar avatar-sm">{getInitials(user.name)}</span>
                          <div>
                            <div style={{ fontWeight: 600 }}>{user.name}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>NIP: {user.nik}</div>
                          </div>
                        </div>
                      </td>
                      <td>{user.department}</td>
                      <td>
                        <span style={{textTransform: 'capitalize'}}>{user.role}</span>
                      </td>
                      <td>
                        <span className="badge badge-success">Aktif</span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline" onClick={() => handleOpenEdit(user)}>Edit</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            
            <div className="pagination">
              <span className="pagination-info">Menampilkan {filteredUsers.length} data</span>
            </div>
          </div>

        </main>
      </div>

      {/* MODAL TAMBAH/EDIT */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="card" style={{ width: '400px', padding: '24px' }}>
            <h2 style={{ marginTop: 0 }}>{isEditModalOpen ? 'Edit Pegawai' : 'Tambah Pegawai'}</h2>
            <form onSubmit={(e) => handleSubmit(e, isEditModalOpen)}>
              <div className="form-group">
                <label className="form-label">Nama Lengkap</label>
                <input required type="text" className="form-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">NIK / NIP</label>
                <input required type="text" className="form-input" value={formData.nik} onChange={e => setFormData({...formData, nik: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input required type="email" className="form-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Divisi</label>
                <select className="form-select" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
                  <option>Human Capital</option>
                  <option>Operations</option>
                  <option>Finance & Accounting</option>
                  <option>IT</option>
                  <option>Pemasaran</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-select" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                  <option value="karyawan">Karyawan</option>
                  <option value="atasan">Atasan</option>
                  <option value="admin">Admin HR</option>
                  <option value="manajemen">Manajemen</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" className="btn btn-outline" onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }}>Batal</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Menyimpan...' : 'Simpan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

