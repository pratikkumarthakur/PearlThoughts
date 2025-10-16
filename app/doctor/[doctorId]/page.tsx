// app/doctor/[doctorId]/page.tsx
'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { CalendarView } from '@/types';
import { ScheduleView } from '@/components/ScheduleView';
import { getDoctorById } from '@/data/mockData';

export default function DoctorSchedulePage({ params }: { params: { doctorId: string } }) {
  const { doctorId } = params;
  const doctor = useMemo(() => getDoctorById(doctorId), [doctorId]);

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [view, setView] = useState<CalendarView>('day');

  if (!doctor) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <p className="text-gray-700 font-medium">Doctor not found.</p>
        <Link href="/doctor" className="mt-3 inline-block text-blue-700 underline">
          Go back
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Logged as: <span className="font-semibold">Dr. {doctor.name}</span> — {doctor.specialty}
        </div>
        <Link href="/doctor" className="text-sm text-blue-700 underline">
          Switch profile
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow">
        <ScheduleView
          selectedDoctorId={doctorId}
          selectedDate={selectedDate}
          view={view}
          onDoctorChange={() => { /* locked in doctor panel */ }}
          onDateChange={setSelectedDate}
          onViewChange={setView}
          allowDoctorSwitch={false}
          titleOverride="My Schedule"
        />
      </div>
    </div>
  );
}