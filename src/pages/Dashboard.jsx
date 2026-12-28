import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/AppLayout.jsx';
import StatCard from '../components/StatCard.jsx';
import VanRoad from '../components/VanRoad.jsx';
import BookingRow from '../components/BookingRow.jsx';
import { useAuth } from '../api/AuthContext.jsx';
import { api } from '../api/client.js';

export default function Dashboard() {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const isStaff = user?.role === 'STAFF' || user?.role === 'ADMIN';

  useEffect(() => {
    api.getBookings(token).then(setBookings).finally(() => setLoading(false));
  }, [token]);

  const counts = {
    pending: bookings.filter((b) => b.status === 'PENDING').length,
    approved: bookings.filter((b) => b.status === 'APPROVED').length,
    total: bookings.length
  };

  return (
    <AppLayout
      title={`สวัสดี, ${user?.name || ''}`}
      subtitle={isStaff ? 'ภาพรวมคำขอใช้รถทั้งหมดในระบบ' : 'ภาพรวมคำขอใช้รถของคุณ'}
    >
      <div className="rise hero-bg rounded-2xl text-white px-6 pt-5 pb-3 mb-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gold-300">
              {new Date().toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <p className="text-lg mt-1">
              {loading ? 'กำลังตรวจคำขอ...' : counts.pending > 0
                ? `มีคำขอรออนุมัติ ${counts.pending} รายการ`
                : 'ไม่มีคำขอค้างอนุมัติ'}
            </p>
          </div>
          <Link to={isStaff ? '/approvals' : '/new'} className="lift bg-gold-500 text-navy-900 rounded-lg px-4 py-2 text-sm font-semibold">
            {isStaff ? 'ไปหน้ารออนุมัติ' : 'ยื่นคำขอใช้รถ'}
          </Link>
        </div>
        <VanRoad className="mt-2" />
      </div>

      <div className="rise-list grid grid-cols-3 gap-2 sm:gap-4 mb-5 sm:mb-8">
        <StatCard label="คำขอทั้งหมด" value={counts.total} accent="navy" to="/bookings" />
        <StatCard label="รออนุมัติ" value={counts.pending} accent="amber" to="/bookings?status=PENDING" />
        <StatCard label="อนุมัติแล้ว" value={counts.approved} accent="sage" to="/bookings?status=APPROVED" />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg text-ink-900">
          {isStaff ? 'คำขอล่าสุด' : 'คำขอของฉันล่าสุด'}
        </h2>
        {!isStaff && (
          <Link to="/new" className="text-sm text-navy-800 font-medium hover:underline">
            + ยื่นคำขอใหม่
          </Link>
        )}
      </div>

      {loading ? (
        <p className="text-sm text-ink-500">กำลังโหลดข้อมูล...</p>
      ) : bookings.length === 0 ? (
        <EmptyState isStaff={isStaff} />
      ) : (
        <div className="rise-list space-y-3">
          {bookings.slice(0, 5).map((b) => (
            <BookingRow key={b.id} booking={b} showRequester={isStaff} />
          ))}
        </div>
      )}
    </AppLayout>
  );
}

function EmptyState({ isStaff }) {
  return (
    <div className="border border-dashed border-ink-900/15 rounded-lg px-6 py-10 text-center">
      <p className="text-ink-900 font-medium mb-1">ยังไม่มีคำขอใช้รถ</p>
      <p className="text-sm text-ink-500 mb-4">
        {isStaff ? 'เมื่อมีผู้ยื่นคำขอ รายการจะปรากฏที่นี่' : 'เริ่มยื่นคำขอใช้รถตู้สำหรับภารกิจของคุณได้เลย'}
      </p>
      {!isStaff && (
        <Link to="/new" className="inline-block bg-navy-800 text-paper-50 rounded-md px-4 py-2 text-sm font-medium hover:bg-navy-700">
          ยื่นคำขอใช้รถ
        </Link>
      )}
    </div>
  );
}
