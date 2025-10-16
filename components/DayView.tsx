// /**
//  * DayView Component
//  *
//  * Displays appointments for a single day in a timeline format.
//  *
//  * TODO for candidates:
//  * 1. Generate time slots (8 AM - 6 PM, 30-minute intervals)
//  * 2. Position appointments in their correct time slots
//  * 3. Handle appointments that span multiple slots
//  * 4. Display appointment details (patient, type, duration)
//  * 5. Color-code appointments by type
//  * 6. Handle overlapping appointments gracefully
//  */


'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { Appointment, Doctor } from '@/types';
import {
  format,
  isSameDay,
  differenceInMinutes,
  setHours,
  setMinutes,
  setSeconds,
  isAfter,
  isBefore,
} from 'date-fns';
import { getPatientById } from '@/data/mockData';

interface DayViewProps {
  appointments: Appointment[];
  doctor: Doctor | undefined;
  date: Date;
}

const DAY_START_HOUR = 8;
const DAY_END_HOUR = 18;
const PIXELS_PER_MINUTE = 2;

function toDate(d: string | Date) {
  return d instanceof Date ? d : new Date(d);
}

function getDayRange(date: Date) {
  const base = new Date(date);
  const start = setSeconds(setMinutes(setHours(base, DAY_START_HOUR), 0), 0);
  const end = setSeconds(setMinutes(setHours(base, DAY_END_HOUR), 0), 0);
  return { start, end };
}

type LayoutItem = {
  appointment: Appointment;
  top: number;
  height: number;
  column: number;
  columns: number;
};

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  checkup: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-300' },
  consultation: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-300' },
  followup: { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-300' },
  procedure: { bg: 'bg-purple-50', text: 'text-purple-800', border: 'border-purple-300' },
};

function layoutDayAppointments(apts: Appointment[], day: Date): LayoutItem[] {
  const { start: dayStart, end: dayEnd } = getDayRange(day);
  const sorted = [...apts].sort(
    (a, b) => toDate(a.startTime).getTime() - toDate(b.startTime).getTime()
  );

  type Active = { end: Date; col: number };
  let active: Active[] = [];
  let groupId = 0;
  const groupCols = new Map<number, number>();
  const results: LayoutItem[] = [];
  const groups: { col: number; group: number; apt: Appointment }[] = [];

  for (const apt of sorted) {
    const s = toDate(apt.startTime) < dayStart ? dayStart : toDate(apt.startTime);
    const e = toDate(apt.endTime) > dayEnd ? dayEnd : toDate(apt.endTime);

    // Skip if out of range
    if (e <= dayStart || s >= dayEnd) continue;

    active = active.filter((x) => x.end > s);

    if (active.length === 0) groupId++;
    const used = new Set(active.map((x) => x.col));
    let col = 0;
    while (used.has(col)) col++;

    active.push({ end: e, col });
    groups.push({ col, group: groupId, apt });

    groupCols.set(groupId, Math.max(groupCols.get(groupId) ?? 0, col + 1));
  }

  for (const { col, group, apt } of groups) {
    const cols = groupCols.get(group) ?? 1;
    const s = toDate(apt.startTime) < dayStart ? dayStart : toDate(apt.startTime);
    const e = toDate(apt.endTime) > dayEnd ? dayEnd : toDate(apt.endTime);
    const duration = Math.max(15, differenceInMinutes(e, s));
    const top = differenceInMinutes(s, dayStart) * PIXELS_PER_MINUTE;
    const height = duration * PIXELS_PER_MINUTE;
    results.push({ appointment: apt, top, height, column: col, columns: cols });
  }

  return results;
}

export function DayView({ appointments, doctor, date }: DayViewProps) {
  const { start: dayStart, end: dayEnd } = getDayRange(date);
  const containerHeight = differenceInMinutes(dayEnd, dayStart) * PIXELS_PER_MINUTE;
  const layout = useMemo(() => layoutDayAppointments(appointments, date), [appointments, date]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to current time (if today)
  useEffect(() => {
    if (!isSameDay(date, new Date())) return;
    const now = new Date();
    if (now < dayStart || now > dayEnd) return;
    const top = differenceInMinutes(now, dayStart) * PIXELS_PER_MINUTE - 120;
    requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = Math.max(0, top);
    });
  }, [date, dayStart, dayEnd]);

  const hours = Array.from({ length: DAY_END_HOUR - DAY_START_HOUR + 1 }, (_, i) => DAY_START_HOUR + i);

  return (
    <div className="day-view">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{format(date, 'EEEE, MMMM d, yyyy')}</h3>
        {doctor && (
          <p className="text-sm text-gray-600">Dr. {doctor.name} — {doctor.specialty}</p>
        )}
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-[80px_1fr]">
          {/* Time axis (sticky within scroll area) */}
          <div className="relative bg-gray-50 border-r border-gray-100" style={{ height: 520 }}>
            <div className="absolute inset-0 overflow-hidden">
              {hours.map((hour, i) => {
                const y = i * 60 * PIXELS_PER_MINUTE;
                return (
                  <div key={hour} className="absolute w-full" style={{ top: y }}>
                    <div className="px-2 py-1 text-xs text-gray-500">{format(new Date().setHours(hour, 0, 0, 0), 'h a')}</div>
                    {/* Half-hour tick */}
                    {i < hours.length - 1 && (
                      <div className="mt-[58px] h-0.5 border-t border-dashed border-gray-200" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scrollable timeline */}
          <div ref={scrollRef} className="relative overflow-y-auto" style={{ height: 520 }}>
            {/* Hour lines */}
            {hours.map((_, i) => {
              const y = i * 60 * PIXELS_PER_MINUTE;
              return (
                <div key={i} className="absolute left-0 right-0 border-t border-gray-100" style={{ top: y }} />
              );
            })}

            {/* Half-hour dashed lines */}
            {hours.slice(0, -1).map((_, i) => {
              const y = (i * 60 + 30) * PIXELS_PER_MINUTE;
              return (
                <div key={`h-${i}`} className="absolute left-0 right-0 border-t border-dashed border-gray-200" style={{ top: y }} />
              );
            })}

            {/* Now marker */}
            {isSameDay(date, new Date()) && (() => {
              const now = new Date();
              if (now >= dayStart && now <= dayEnd) {
                const top = differenceInMinutes(now, dayStart) * PIXELS_PER_MINUTE;
                return (
                  <div className="absolute left-0 right-0" style={{ top }}>
                    <div className="h-0.5 bg-red-500" />
                    <div className="absolute -left-1 -top-1.5 h-3 w-3 rounded-full bg-red-500" />
                  </div>
                );
              }
              return null;
            })()}

            {/* Appointments */}
            {layout.map(({ appointment, top, height, column, columns }) => {
              const patient = getPatientById(appointment.patientId);
              const color = TYPE_COLORS[appointment.type] ?? TYPE_COLORS.checkup;
              const widthPercent = 100 / columns;
              const leftPercent = column * widthPercent;
              const startLabel = format(toDate(appointment.startTime), 'h:mm a');
              const endLabel = format(toDate(appointment.endTime), 'h:mm a');
              const duration = differenceInMinutes(toDate(appointment.endTime), toDate(appointment.startTime));

              return (
                <div
                  key={appointment.id}
                  className={`absolute px-2.5 py-2 rounded-md border ${color.bg} ${color.text} ${color.border} shadow-sm`}
                  style={{
                    top,
                    height,
                    left: `${leftPercent}%`,
                    width: `${widthPercent}%`,
                  }}
                  title={`${patient ? patient.name : 'Patient'} — ${appointment.type} (${startLabel} - ${endLabel})`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold truncate">
                      {patient ? patient.name : 'Patient'}
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${color.border}`}>
                      {appointment.type}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    {startLabel} – {endLabel} • {duration}m
                  </div>
                </div>
              );
            })}

            {/* Spacer to define scrollable height */}
            <div style={{ height: containerHeight }} />
          </div>
        </div>
      </div>

      {appointments.length === 0 && (
        <div className="mt-4 text-center text-gray-500 text-sm">
          No appointments scheduled for this day
        </div>
      )}
    </div>
  );
}