import React from 'react';
import { Van } from './VanRoad.jsx';

export default function Loading({ label = 'กำลังโหลดข้อมูล...' }) {
  return (
    <div role="status" className="flex flex-col items-center py-12">
      <div className="w-28 overflow-hidden">
        <Van moving className="w-16 mx-auto" />
        <div className="road-line !static mt-0.5" />
      </div>
      <p className="text-sm text-ink-500 mt-3">{label}</p>
    </div>
  );
}
