import React from 'react';
import { Van } from './VanRoad.jsx';

const STOPS = ['ยื่นคำขอ', 'อนุมัติ', 'เดินทาง', 'เสร็จสิ้น'];

function getProgress({ status, startDateTime }) {
  if (status === 'COMPLETED') return { stop: 3, at: 3, text: 'เดินทางเสร็จสิ้นแล้ว' };
  if (status === 'APPROVED') {
    return new Date(startDateTime) <= new Date()
      ? { stop: 2, at: 2, text: 'ถึงกำหนดเดินทางแล้ว' }
      : { stop: 1, at: 1, text: 'อนุมัติแล้ว รอวันเดินทาง' };
  }
  if (status === 'REJECTED') return { stop: 0, at: 0.45, blocked: true, text: 'คำขอนี้ไม่ได้รับการอนุมัติ' };
  if (status === 'CANCELLED') return { stop: 0, at: 0.45, blocked: true, text: 'คำขอนี้ถูกยกเลิกแล้ว' };
  return { stop: 0, at: 0.5, text: 'กำลังรอเจ้าหน้าที่พิจารณา' };
}

// เส้นทางของคำขอ: รถจอดอยู่ตรงขั้นตอนปัจจุบัน
export default function TripProgress({ booking }) {
  const { stop, at, blocked, text } = getProgress(booking);
  const percent = (at / (STOPS.length - 1)) * 100;

  return (
    <div className="mb-6 rounded-xl bg-paper-50 border border-ink-900/8 px-3 sm:px-5 pt-3 pb-4">
      <p className="text-sm text-ink-600">{text}</p>
      <div className="mx-7 sm:mx-8" aria-hidden="true">
        <div className="relative h-14">
          <div className="trip-van" style={{ '--at': `${percent}%` }}>
            <Van className="w-16" />
          </div>
          {blocked && (
            <svg viewBox="0 0 30 34" className="absolute bottom-0 w-7" style={{ left: `calc(${percent}% + 36px)` }}>
              <path d="M5 12h3v22H5zM22 12h3v22h-3z" fill="#8A97AB" />
              <rect x="1" y="8" width="28" height="10" rx="2" fill="#fff" stroke="#C22B22" />
              <path d="M5 18l6-10h5l-6 10zM16 18l6-10h5l-6 10z" fill="#C22B22" />
            </svg>
          )}
        </div>
        <div className="relative h-2 rounded-full bg-ink-300">
          <div className={`h-full rounded-full ${blocked ? 'bg-ink-500' : 'bg-gold-500'}`} style={{ width: `${percent}%` }} />
        </div>
      </div>
      <ol className="flex justify-between mt-2">
        {STOPS.map((label, i) => {
          const done = i <= stop;
          return (
            <li key={label} aria-current={i === stop ? 'step' : undefined}
              className={`w-14 sm:w-16 text-center text-xs ${done ? 'text-ink-900 font-medium' : 'text-ink-500'}`}>
              <span className={`block w-4 h-4 -mt-[21px] mb-2 mx-auto rounded-full border-[3px] relative ${
                done ? 'bg-gold-500 !border-navy-700' : 'bg-paper-100 !border-ink-300'
              }`} />
              {label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
