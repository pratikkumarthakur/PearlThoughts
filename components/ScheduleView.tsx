// /**
//  * ScheduleView Component
//  *
//  * Main component that orchestrates the schedule display.
//  * This component should compose smaller components together.
//  *
//  * TODO for candidates:
//  * 1. Create the component structure (header, controls, calendar)
//  * 2. Compose DoctorSelector, DayView, WeekView together
//  * 3. Handle view switching (day vs week)
//  * 4. Manage state or use the useAppointments hook
//  * 5. Think about component composition and reusability
//  */

'use client';

import { useMemo } from 'react';
import type { CalendarView } from '@/types';
import { DoctorSelector } from './DoctorSelector';
import { DayView } from './DayView';
import { WeekView } from './WeekView';
import { useAppointments } from '@/hooks/useAppointments';
import { startOfWeek, endOfWeek, addDays, addWeeks, format } from 'date-fns';

interface ScheduleViewProps {
  selectedDoctorId: string;
  selectedDate: Date;
  view: CalendarView;
  onDoctorChange: (doctorId: string) => void;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;

  // New props for doctor panel usage
  allowDoctorSwitch?: boolean; // if false, hides the DoctorSelector
  titleOverride?: string;      // custom title (e.g., "My Schedule")
}

function toInputDateValue(d: Date) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// For the legend
const TYPE_COLORS: Record<string, { bg: string; text: string; ring: string }> = {
  checkup: { bg: 'bg-blue-100', text: 'text-blue-800', ring: 'ring-blue-200' },
  consultation: { bg: 'bg-green-100', text: 'text-green-800', ring: 'ring-green-200' },
  followup: { bg: 'bg-orange-100', text: 'text-orange-800', ring: 'ring-orange-200' },
  procedure: { bg: 'bg-purple-100', text: 'text-purple-800', ring: 'ring-purple-200' },
};

export function ScheduleView({
  selectedDoctorId,
  selectedDate,
  view,
  onDoctorChange,
  onDateChange,
  onViewChange,
  allowDoctorSwitch = true,
  titleOverride,
}: ScheduleViewProps) {
  const weekStart = useMemo(
    () => startOfWeek(selectedDate, { weekStartsOn: 1 }),
    [selectedDate]
  );
  const weekEnd = useMemo(
    () => endOfWeek(selectedDate, { weekStartsOn: 1 }),
    [selectedDate]
  );

  const { appointments, doctor, loading, error } = useAppointments({
    doctorId: selectedDoctorId,
    date: selectedDate,
    startDate: view === 'week' ? weekStart : undefined,
    endDate: view === 'week' ? weekEnd : undefined,
  });

  const handlePrev = () => {
    if (view === 'day') onDateChange(addDays(selectedDate, -1));
    else onDateChange(addWeeks(selectedDate, -1));
  };

  const handleNext = () => {
    if (view === 'day') onDateChange(addDays(selectedDate, 1));
    else onDateChange(addWeeks(selectedDate, 1));
  };

  const handleToday = () => onDateChange(new Date());

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-gray-200 p-4 sm:p-6 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {titleOverride ?? 'Doctor Schedule'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {doctor
                ? <>Dr. {doctor.name} — {doctor.specialty}</>
                : 'Select a doctor to view schedule'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 items-end">
            {allowDoctorSwitch !== false && (
              <DoctorSelector
                selectedDoctorId={selectedDoctorId}
                onDoctorChange={onDoctorChange}
              />
            )}

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={toInputDateValue(selectedDate)}
                onChange={(e) => {
                  const [y, m, d] = e.target.value.split('-').map(Number);
                  onDateChange(new Date(y, m - 1, d));
                }}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">View</label>
              <div className="flex gap-2">
                <button
                  aria-pressed={view === 'day'}
                  className={`px-4 py-2 text-sm rounded transition ${view === 'day' ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                  onClick={() => onViewChange('day')}
                >
                  Day
                </button>
                <button
                  aria-pressed={view === 'week'}
                  className={`px-4 py-2 text-sm rounded transition ${view === 'week' ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                  onClick={() => onViewChange('week')}
                >
                  Week
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="px-3 py-1.5 text-sm rounded border bg-white hover:bg-gray-50"
            >
              ◀ Prev
            </button>
            <button
              onClick={handleToday}
              className="px-3 py-1.5 text-sm rounded border bg-white hover:bg-gray-50"
            >
              Today
            </button>
            <button
              onClick={handleNext}
              className="px-3 py-1.5 text-sm rounded border bg-white hover:bg-gray-50"
            >
              Next ▶
            </button>

            <div className="ml-3 text-sm text-gray-600">
              {view === 'day'
                ? format(selectedDate, 'EEEE, MMM d, yyyy')
                : `${format(weekStart, 'MMM d')} – ${format(weekEnd, 'MMM d, yyyy')}`}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-2">
            {Object.entries(TYPE_COLORS).map(([key, c]) => (
              <div
                key={key}
                className={`px-2.5 py-1 rounded-full text-xs ${c.bg} ${c.text} ring-1 ${c.ring}`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6">
        {loading && (
          <div className="space-y-4 animate-pulse">
            <div className="h-6 bg-gray-100 rounded w-1/3" />
            <div className="h-[520px] rounded border border-gray-200 bg-gray-50" />
          </div>
        )}

        {error && (
          <div className="text-center text-red-600 py-12">
            Error: {error.message}
          </div>
        )}

        {!loading && !error && (
          <>
            {view === 'day' ? (
              <DayView
                appointments={appointments}
                doctor={doctor}
                date={selectedDate}
              />
            ) : (
              <WeekView
                appointments={appointments}
                doctor={doctor}
                weekStartDate={weekStart}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}