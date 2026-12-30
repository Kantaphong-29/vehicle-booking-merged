import React, { useEffect, useState } from 'react';
import AppLayout from '../components/AppLayout.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Loading from '../components/Loading.jsx';
import BookingRow from '../components/BookingRow.jsx';
import { useAuth } from '../api/AuthContext.jsx';
import { api } from '../api/client.js';

export default function Approvals() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBookings(token, 'PENDING').then(setBookings).finally(() => setLoading(false));
  }, [token]);

  return (
    <AppLayout title="คำขอที่รออนุมัติ" subtitle="ตรวจสอบ มอบหมายรถและคนขับ แล้วอนุมัติหรือปฏิเสธคำขอ">
      {loading ? (
        <Loading />
      ) : bookings.length === 0 ? (
        <EmptyState title="ไม่มีคำขอที่รออนุมัติในขณะนี้" hint="พิจารณาครบทุกคำขอแล้ว" />
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <BookingRow key={b.id} booking={b} showRequester />
          ))}
        </div>
      )}
    </AppLayout>
  );
}
