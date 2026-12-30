import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Loading from '../components/Loading.jsx';
import BookingRow from '../components/BookingRow.jsx';
import { useAuth } from '../api/AuthContext.jsx';
import { api } from '../api/client.js';
import { STATUS_CONFIG } from '../constants.js';

export default function BookingList() {
  const { user, token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get('status') || '';
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const isStaff = user?.role === 'STAFF' || user?.role === 'ADMIN';

  useEffect(() => {
    setLoading(true);
    api.getBookings(token, status || undefined).then(setBookings).finally(() => setLoading(false));
  }, [token, status]);

  function selectStatus(next) {
    setSearchParams(next ? { status: next } : {});
  }

  return (
    <AppLayout
      title={isStaff ? 'คำขอใช้รถทั้งหมด' : 'คำขอของฉัน'}
      subtitle="ติดตามสถานะและประวัติการจองรถตู้"
    >
      <div className="flex flex-wrap gap-2 mb-6">
        <FilterChip active={status === ''} onClick={() => selectStatus('')}>ทั้งหมด</FilterChip>
        {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
          <FilterChip key={key} active={status === key} onClick={() => selectStatus(key)}>
            {cfg.label}
          </FilterChip>
        ))}
      </div>

      {loading ? (
        <Loading />
      ) : bookings.length === 0 ? (
        <EmptyState title="ไม่พบคำขอในหมวดนี้" hint="ลองเลือกสถานะอื่นด้านบน" />
      ) : (
        <div key={status} className="rise-list space-y-3">
          {bookings.map((b) => (
            <BookingRow key={b.id} booking={b} showRequester={isStaff} />
          ))}
        </div>
      )}
    </AppLayout>
  );
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`lift px-4 py-2 rounded-full text-xs font-medium border ${
        active
          ? 'bg-navy-800 text-white border-navy-800 ring-2 ring-gold-300'
          : 'bg-paper-100 text-ink-600 border-ink-900/10 hover:border-navy-800/40'
      }`}
    >
      {children}
    </button>
  );
}