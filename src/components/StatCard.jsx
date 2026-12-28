import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// ตัวเลขค่อยๆ นับขึ้นเมื่อโหลดข้อมูลเสร็จ
function useCountUp(target) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (typeof target !== 'number') return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 600, 1);
      setN(Math.round(target * p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return typeof target === 'number' ? n : target;
}

export default function StatCard({ label, value, accent = 'navy', to }) {
  const accents = {
    navy: ['text-navy-800', 'border-t-navy-800'],
    gold: ['text-gold-600', 'border-t-gold-500'],
    sage: ['text-sage-600', 'border-t-sage-600'],
    amber: ['text-amber-600', 'border-t-amber-600']
  };
  const [text, border] = accents[accent] || accents.navy;
  const shown = useCountUp(value);

  const content = (
    <>
      <p className="text-xs sm:text-sm leading-snug text-ink-500 mb-1">{label}</p>
      <p className={`font-display text-3xl sm:text-4xl font-semibold mt-auto ${text}`}>{shown}</p>
    </>
  );

  const baseClass = `bg-paper-100 border border-ink-900/8 border-t-4 ${border} rounded-xl px-3 py-3 sm:px-5 sm:py-4 shadow-card flex flex-col`;

  if (to) return <Link to={to} className={`${baseClass} lift`}>{content}</Link>;
  return <div className={baseClass}>{content}</div>;
}
