"use client";
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, FileText, ClipboardList, LogOut, CheckCircle, BarChart2, Monitor } from 'lucide-react';

export default function Sidebar({ role }) {
  const pathname = usePathname();

  const adminMenu = [
    { label: 'Beranda', path: '/admin/beranda', icon: <LayoutDashboard size={20} /> },
    { label: 'Daftar Pegawai', path: '/admin/pegawai', icon: <Users size={20} /> },
    { label: 'Rekap Kinerja', path: '/admin/rekap', icon: <FileText size={20} /> },
    { label: 'Sinkronisasi HRIS', path: '/admin/sinkronisasi', icon: <Monitor size={20} /> },
  ];

  const employeeMenu = [
    { label: 'Beranda', path: '/karyawan/beranda', icon: <LayoutDashboard size={20} /> },
    { label: 'Lembar Evaluasi', path: '/karyawan/form-penilaian', icon: <ClipboardList size={20} /> },
    { label: 'Rapor Kinerja', path: '/karyawan/hasil', icon: <FileText size={20} /> },
    { label: 'Rencana Pengembangan', path: '/karyawan/idp', icon: <Monitor size={20} /> },
    { label: 'Riwayat', path: '/karyawan/riwayat', icon: <FileText size={20} /> },
  ];

  const atasanMenu = [
    { label: 'Beranda', path: '/atasan/beranda', icon: <LayoutDashboard size={20} /> },
    { label: 'Approval Peer', path: '/atasan/approval', icon: <CheckCircle size={20} /> },
    { label: 'Lembar Evaluasi', path: '/atasan/form-penilaian', icon: <ClipboardList size={20} /> },
    { label: 'Rekap Penilaian', path: '/atasan/rekap', icon: <FileText size={20} /> },
    { label: 'Export Laporan', path: '/atasan/export', icon: <BarChart2 size={20} /> },
  ];

  const manajemenMenu = [
    { label: 'Beranda Analitik', path: '/manajemen/beranda', icon: <LayoutDashboard size={20} /> },
    { label: 'Monitoring Penilaian', path: '/manajemen/monitoring', icon: <Users size={20} /> },
    { label: 'Rekap Penilaian', path: '/manajemen/rekap', icon: <FileText size={20} /> },
    { label: 'Export Report', path: '/manajemen/export', icon: <BarChart2 size={20} /> },
  ];

  const menu = role === 'admin' ? adminMenu :
               role === 'atasan' ? atasanMenu :
               role === 'manajemen' ? manajemenMenu :
               employeeMenu;

  let user = { name: 'Fadhil Adrian', role: 'Pegawai IT', initial: 'FA' };
  if (role === 'admin') user = { name: 'Admin HR', role: 'Administrator', initial: 'AH' };
  else if (role === 'atasan') user = { name: 'Budi Manager', role: 'Atasan / Manager', initial: 'BM' };
  else if (role === 'manajemen') user = { name: 'Direktur Human Capital', role: 'Executive', initial: 'DR' };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-box">EN</div>
        <span className="brand-text">E-AKHLAK</span>
      </div>
      
      <div className="sidebar-user">
        <div className="user-avatar">{user.initial}</div>
        <div className="user-info">
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.role}</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menu.map((item, idx) => {
          const isActive = pathname?.includes(item.path);
          return (
            <Link key={idx} href={item.path} className={`nav-item ${isActive ? 'active' : ''}`}>
              {item.icon}
              <span style={{ marginLeft: '12px' }}>{item.label}</span>
            </Link>
          );
        })}
        <div className="nav-divider"></div>
        <Link href="/login" className="nav-item logout">
          <LogOut size={20} />
          <span style={{ marginLeft: '12px' }}>Keluar</span>
        </Link>
      </nav>
    </aside>
  );
}

