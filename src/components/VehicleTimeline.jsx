import React from 'react';
import { Link } from 'react-router-dom';
import Plate, { StatusPill } from './Plate.jsx';
import { Van } from './VanRoad.jsx';

const DAY_LABELS = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];
const DAY_NAMES = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์', 'อาทิตย์'];

const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const time = (d) => new Date(d).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
const dayMonth = (d) => new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });

function timeRange(b) {
  return startOfDay(b.startDateTime).getTime() === startOfDay(b.endDateTime).getTime()
    ? `${time(b.startDateTime)}–${time(b.endDateTime)} น.`
    : `${dayMonth(b.startDateTime)} ${time(b.startDateTime)} – ${dayMonth(b.endDateTime)} ${time(b.endDateTime)} น.`;
}

// แปลงคำขอเป็นแถบ: เริ่มวันไหน กี่วัน และอยู่ชั้นที่เท่าไร (วันเดียวมีหลายทริปจะซ้อนกันคนละชั้น)
function buildBars(bookings, days) {
  const laneEnds = [];
  return bookings
    .map((b) => {
      const covered = days.reduce((list, d, i) => {
        const next = new Date(d);
        next.setDate(next.getDate() + 1);
        return new Date(b.startDateTime) < next && new Date(b.endDateTime) >= d ? [...list, i] : list;
      }, []);
      return { booking: b, from: covered[0], to: covered[covered.length - 1] };
    })
    .filter((bar) => bar.from !== undefined)
    .sort((a, b) => new Date(a.booking.startDateTime) - new Date(b.booking.startDateTime))
    .map((bar) => {
      let lane = laneEnds.findIndex((end) => end < bar.from);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = bar.to;
      return {
        ...bar,
        lane,
        before: new Date(bar.booking.startDateTime) < days[0],
        after: startOfDay(bar.booking.endDateTime) > days[6],
      };
    });
}

export default function VehicleTimeline({ vehicles, bookings, weekDays, selected, onSelect, canBook }) {
  const today = startOfDay(new Date());
  const rows = vehicles.map((v) => {
    const bars = buildBars(bookings.filter((b) => b.vehicleId === v.id), weekDays);
    return { v, bars, lanes: Math.max(1, ...bars.map((b) => b.lane + 1)), repairing: v.status === 'MAINTENANCE' };
  });

  return (
    <>
      {/* จอใหญ่: แถบเวลาทั้งสัปดาห์ */}
      <div className="hidden lg:block bg-paper-100 border border-ink-900/8 rounded-xl shadow-card overflow-hidden">
        <div className="tl-grid bg-navy-900 text-white">
          <span className="px-4 self-center text-xs text-white/70">รถตู้</span>
          {weekDays.map((d, i) => {
            const isToday = +d === +today;
            return (
              <div key={i} className={`flex flex-col items-center gap-1 py-2.5 ${isToday ? 'bg-navy-700' : ''}`}>
                <span className="text-xs text-white/70">{DAY_LABELS[i]}</span>
                <span className={`w-8 h-8 flex items-center justify-center rounded-full font-display text-sm ${isToday ? 'bg-gold-500 text-navy-900 font-semibold' : ''}`}>
                  {d.getDate()}
                </span>
              </div>
            );
          })}
        </div>

        {rows.map(({ v, bars, lanes, repairing }) => (
          <div key={v.id} className="tl-grid tl-row border-t border-ink-900/8" style={{ gridTemplateRows: `repeat(${lanes}, 60px)` }}>
            <div className="px-4 flex flex-col items-start justify-center gap-1" style={{ gridRow: '1 / -1', gridColumn: 1 }}>
              <Plate small>{v.plateNumber}</Plate>
              {repairing
                ? <StatusPill status="MAINTENANCE" label="ซ่อมบำรุง" />
                : v.seats && <span className="text-xs text-ink-500">{v.seats} ที่นั่ง</span>}
            </div>

            {weekDays.map((d, i) => {
              const busy = bars.some((b) => i >= b.from && i <= b.to);
              const free = !busy && !repairing;
              const cell = `tl-cell ${+d === +today ? 'tl-today' : ''}`;
              const place = { gridColumn: i + 2, gridRow: '1 / -1' };
              if (free && canBook && d >= today) {
                return (
                  <Link key={i} to={`/new?date=${isoDate(d)}`} style={place} className={`${cell} tl-free`}
                    aria-label={`${v.plateNumber} ว่างวันที่ ${dayMonth(d)} ยื่นคำขอใช้รถ`}>
                    <span className="tl-dot">ว่าง</span>
                    <span className="tl-book">ยื่นคำขอ</span>
                  </Link>
                );
              }
              return (
                <div key={i} style={place} className={cell}>
                  {free && <span className={d < today ? 'text-xs text-ink-500' : 'tl-dot'}>ว่าง</span>}
                  {repairing && !busy && <span className="text-xs text-ink-500" title="ซ่อมบำรุง">–</span>}
                </div>
              );
            })}

            {bars.map(({ booking: b, from, to, lane, before, after }) => (
              <div key={b.id} title={`${b.destination} ${timeRange(b)}`}
                className={`tl-bar ${before ? 'tl-before' : ''} ${after ? 'tl-after' : ''}`}
                style={{ gridColumn: `${from + 2} / ${to + 3}`, gridRow: lane + 1 }}>
                {to > from && <Van className="w-11 shrink-0" />}
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{b.destination}</p>
                  <p className="text-xs text-white/80 truncate">{timeRange(b)}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* มือถือ: เลือกวัน แล้วดูรถเป็นรายคัน */}
      <div className="lg:hidden">
        <div className="grid grid-cols-7 gap-1 mb-4">
          {weekDays.map((d, i) => {
            const freeCount = rows.filter((r) => !r.repairing && !r.bars.some((b) => i >= b.from && i <= b.to)).length;
            const active = i === selected;
            return (
              <button key={i} type="button" onClick={() => onSelect(i)} aria-pressed={active}
                aria-label={`วัน${DAY_NAMES[i]}ที่ ${dayMonth(d)} ว่าง ${freeCount} คัน`}
                className={`rounded-lg border py-2 flex flex-col items-center ${
                  active ? 'bg-navy-800 text-white !border-navy-800' : 'bg-paper-100 text-ink-900 border-ink-900/10'
                }`}>
                <span className={`text-xs ${active ? 'text-white/80' : 'text-ink-500'}`}>{DAY_LABELS[i]}</span>
                <span className={`font-display text-lg leading-7 ${+d === +today ? 'underline decoration-gold-500 decoration-2 underline-offset-4' : ''}`}>{d.getDate()}</span>
                <span className={`mt-1 w-1.5 h-1.5 rounded-full ${freeCount ? 'bg-sage-600' : 'bg-brick-600'}`} />
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          {rows.map(({ v, bars, repairing }) => {
            const trips = bars.filter((b) => selected >= b.from && selected <= b.to);
            const d = weekDays[selected];
            return (
              <div key={v.id} className="bg-paper-100 border border-ink-900/8 rounded-xl shadow-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Plate>{v.plateNumber}</Plate>
                    {v.seats && <span className="text-xs text-ink-500">{v.seats} ที่นั่ง</span>}
                  </div>
                  {trips.length > 0 ? <StatusPill status="OFF" label="ไม่ว่าง" />
                    : repairing ? <StatusPill status="MAINTENANCE" label="ซ่อมบำรุง" />
                      : <StatusPill status="AVAILABLE" label="ว่าง" />}
                </div>
                {trips.map(({ booking: b }) => (
                  <div key={b.id} className="mt-3 rounded-lg bg-navy-800 text-white px-3 py-2">
                    <p className="text-sm font-medium break-words">{b.destination}</p>
                    <p className="text-xs text-white/80 mt-0.5">{timeRange(b)}</p>
                  </div>
                ))}
                {!trips.length && !repairing && canBook && d >= today && (
                  <Link to={`/new?date=${isoDate(d)}`}
                    className="mt-3 block text-center rounded-lg border !border-navy-700 text-navy-800 py-2.5 text-sm font-medium">
                    ยื่นคำขอวันที่ {dayMonth(d)}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
