import React from 'react';
import { Van } from './VanRoad.jsx';

// หน้าว่าง: รถตู้จอดรอที่ป้าย
export default function EmptyState({ title, hint, children }) {
  return (
    <div className="bg-paper-100 border border-dashed border-ink-900/20 rounded-xl px-6 py-10 text-center">
      <div className="w-56 mx-auto mb-5" aria-hidden="true">
        <div className="flex items-end justify-center gap-3">
          <svg viewBox="0 0 34 70" className="w-8">
            <path d="M15 24h4v46h-4z" fill="#8A97AB" />
            <rect x="2" y="2" width="30" height="26" rx="5" fill="#153F73" stroke="#F0C36B" strokeWidth="2" />
            <path d="M9 11h12l4 5v4H9z" fill="#fff" />
            <circle cx="13" cy="21" r="2.2" fill="#F0C36B" /><circle cx="21" cy="21" r="2.2" fill="#F0C36B" />
          </svg>
          <Van className="w-28" />
        </div>
        <div className="h-[3px] rounded-full bg-ink-300" />
      </div>
      <p className="text-ink-900 font-medium">{title}</p>
      {hint && <p className="text-sm text-ink-500 mt-1">{hint}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
