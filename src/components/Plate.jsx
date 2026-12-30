import React from 'react';

// ป้ายทะเบียนรถ
export default function Plate({ children, small = false }) {
  return (
    <span className={`plate ${small ? 'plate-sm' : ''}`}>{children}</span>
  );
}

const TONES = {
  AVAILABLE: 'bg-sage-100 text-sage-600',
  IN_USE: 'bg-amber-100 text-amber-600',
  ON_DUTY: 'bg-amber-100 text-amber-600',
  MAINTENANCE: 'bg-brick-100 text-brick-600',
  OFF: 'bg-brick-100 text-brick-600',
};

export function StatusPill({ status, label }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${TONES[status] || 'bg-paper-50 text-ink-600'}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Initial({ name, url }) {
  if (url) return <img src={url} alt="" className="w-10 h-10 shrink-0 rounded-full object-cover" />;
  return (
    <span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-full bg-navy-100 text-navy-800 font-display flex items-center justify-center">
      {(name || '?').replace(/^(นาย|นางสาว|นาง|ผศ\.|รศ\.|ดร\.|อ\.)\s*/, '').replace(/^[เแโใไ]/, '').charAt(0) || '?'}
    </span>
  );
}
