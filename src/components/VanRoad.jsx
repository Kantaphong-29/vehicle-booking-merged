import React from 'react';

// ฉากรถตู้วิ่งบนถนน ใช้ประดับหน้าเข้าสู่ระบบและหน้าภาพรวม
export default function VanRoad({ className = '' }) {
  return (
    <div className={`van-road ${className}`} aria-hidden="true">
      <div className="van-drive">
        <svg viewBox="0 0 120 58" className="van-bounce w-full h-auto">
          <path d="M6 12q0-6 6-6h66q7 0 12 6l16 19q8 2 8 9v6q0 3-3 3H9q-3 0-3-3z" fill="#fff" />
          <path d="M14 13h18v15H14zM37 13h20v15H37zM62 13h16q4 0 7 4l9 11H62z" fill="#9CC3EE" />
          <path d="M6 34h99v5H6z" fill="#E0A526" />
          <rect x="107" y="40" width="7" height="5" rx="2" fill="#F0C36B" />
          {[30, 88].map((x) => (
            <g key={x} className="van-wheel" style={{ transformOrigin: `${x}px 49px` }}>
              <circle cx={x} cy="49" r="8.5" fill="#1B2430" />
              <circle cx={x} cy="49" r="3.5" fill="#CBD5E1" />
              <path d={`M${x} 42v14`} stroke="#CBD5E1" strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      </div>
      <div className="road-line" />
    </div>
  );
}
