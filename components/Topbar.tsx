'use client';
import { Bell } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Topbar({ title, role }: { title: string, role: string }) {
  const [user, setUser] = useState<{ id?: number, name: string, initial: string }>({ name: 'Memuat...', initial: '?' });
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      let init = u.name.substring(0, 2).toUpperCase();
      if (u.name.includes(' ')) {
        const parts = u.name.split(' ');
        init = parts[0][0] + (parts[1]?.[0] || '');
      }
      setUser({ id: u.id, name: u.name, initial: init });
      
      // Fetch dynamic notifications based on user ID and role
      fetch(`/api/notifications?userId=${u.id}&role=${role}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setNotifications(data);
        })
        .catch(console.error);
    }
  }, [role]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-title">{title}</span>
      </div>
      <div className="topbar-right">
        
        <div className="topbar-bell" ref={dropdownRef}>
          <div onClick={() => setShowDropdown(!showDropdown)} style={{ cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
            <Bell size={18} />
            {notifications.length > 0 && <div className="bell-badge"></div>}
          </div>
          
          {showDropdown && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h4>Notifikasi</h4>
                {notifications.length > 0 && <span className="badge badge-danger">{notifications.length} Baru</span>}
              </div>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="notification-item empty">Belum ada notifikasi baru.</div>
                ) : (
                  notifications.map(n => (
                    <Link href={n.link || '#'} key={n.id} className={`notification-item ${n.type}`} onClick={() => setShowDropdown(false)}>
                      <div className="notification-title">{n.title}</div>
                      <div className="notification-message">{n.message}</div>
                      {n.time && <div className="notification-time">{new Date(n.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>}
                    </Link>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="topbar-profile">
          <div className="avatar">{user.initial}</div>
          <span className="user-name">{user.name}</span>
        </div>
      </div>
    </header>
  );
}
