import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import { useAuth } from '../api/AuthContext.jsx';

const ROLE_LABELS = { USER: 'อาจารย์ / บุคลากร', STAFF: 'ผู้ควบคุมหน่วยยานพาหนะ', ADMIN: 'ผู้ดูแลระบบ' };

export default function Topbar({ title, subtitle, onMenu }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const initial = user?.name?.charAt(0) || '?';

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleLogout() {
    setOpen(false);
    logout();
    navigate('/login');
  }

  return (
    <header className="flex items-center justify-between px-3 py-3 md:px-8 md:py-6 border-b border-ink-900/10 bg-white relative">
      <span className="absolute left-0 -bottom-px h-[3px] w-32 bg-gold-500" aria-hidden="true" />
      <button
        type="button"
        onClick={onMenu}
        className="md:hidden shrink-0 mr-2.5 w-10 h-10 flex items-center justify-center rounded-md border border-ink-900/10 text-ink-600"
        aria-label="เปิดเมนู"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="w-5 h-5">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="rise flex-1 min-w-0">
        <h1 className="font-display text-lg md:text-2xl leading-snug text-ink-900 break-words">{title}</h1>
        {subtitle && <p className="hidden sm:block text-sm text-ink-500 mt-1">{subtitle}</p>}
      </div>

      <div className="flex shrink-0 items-center gap-2 md:gap-4 ml-2 md:ml-4">
      <ThemeToggle />
      {user && (
        <div className="relative" ref={menuRef}>
          <button onClick={() => setOpen(!open)} className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-ink-900">{user.name}</p>
              <p className="text-xs text-ink-500">{ROLE_LABELS[user.role] || user.role}</p>
            </div>
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-ink-900/10" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-navy-800 text-white ring-2 ring-gold-300 ring-offset-2 font-display flex items-center justify-center text-sm">
                {initial}
              </div>
            )}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-52 bg-paper-100 border border-ink-900/10 rounded-lg shadow-card py-1.5 z-20">
              <div className="px-4 py-2 border-b border-ink-900/8 sm:hidden">
                <p className="text-sm font-medium text-ink-900">{user.name}</p>
                <p className="text-xs text-ink-500">{ROLE_LABELS[user.role] || user.role}</p>
              </div>
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm text-ink-600 hover:bg-navy-50 hover:text-navy-800"
              >
                โปรไฟล์ของฉัน
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-brick-600 hover:bg-brick-100"
              >
                ออกจากระบบ
              </button>
            </div>
          )}
        </div>
      )}
      </div>
    </header>
  );
}