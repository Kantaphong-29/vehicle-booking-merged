import React from 'react';

// ผังที่นั่ง: ที่นั่งเปลี่ยนเป็นสีทองเมื่อกรอกชื่อผู้ร่วมเดินทาง
export default function SeatMap({ passengers, max }) {
  const filled = passengers.filter((p) => p.trim()).length;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg bg-paper-50 border border-ink-900/8 px-4 py-3">
      <div className="grid grid-rows-2 grid-flow-col gap-1.5" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <svg key={i} viewBox="0 0 22 22" className={`seat w-6 h-6 ${i < filled ? 'seat-on' : ''}`}>
            <rect x="7" y="1" width="8" height="5" rx="2" />
            <rect x="5" y="5" width="12" height="11" rx="3" />
            <rect x="2" y="13" width="18" height="7" rx="3" />
          </svg>
        ))}
      </div>
      <p className="text-sm text-ink-600" aria-live="polite">กรอกชื่อแล้ว {filled} จาก {max} คน</p>
    </div>
  );
}
