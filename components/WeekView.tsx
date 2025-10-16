// /**
//  * WeekView Component
//  *
//  * Displays appointments for a week (Monday - Sunday) in a grid format.
//  *
//  * TODO for candidates:
//  * 1. Generate a 7-day grid (Monday through Sunday)
//  * 2. Generate time slots for each day
//  * 3. Position appointments in the correct day and time
//  * 4. Make it responsive (may need horizontal scroll on mobile)
//  * 5. Color-code appointments by type
//  * 6. Handle overlapping appointments
//  */

// 'use client';

// import type { Appointment, Doctor } from '@/types';

// interface WeekViewProps {
//   appointments: Appointment[];
//   doctor: Doctor | undefined;
//   weekStartDate: Date; // Should be a Monday
// }

// /**
//  * WeekView Component
//  *
//  * Renders a weekly calendar grid with appointments.
//  *
//  * TODO: Implement this component
//  *
//  * Architecture suggestions:
//  * 1. Generate an array of 7 dates (Mon-Sun) from weekStartDate
//  * 2. Generate time slots (same as DayView: 8 AM - 6 PM)
//  * 3. Create a grid: rows = time slots, columns = days
//  * 4. Position appointments in the correct cell (day + time)
//  *
//  * Consider:
//  * - How to make the grid scrollable horizontally on mobile?
//  * - How to show day names and dates in headers?
//  * - How to handle appointments that span multiple hours?
//  * - Should you reuse logic from DayView?
//  */
// export function WeekView({ appointments, doctor, weekStartDate }: WeekViewProps) {
//   /**
//    * TODO: Generate array of 7 dates (Monday through Sunday)
//    *
//    * Starting from weekStartDate, create an array of the next 7 days
//    */
//   function getWeekDays(): Date[] {
//     // TODO: Implement week days generation
//     // Example:
//     // return [
//     //   new Date(weekStartDate), // Monday
//     //   addDays(weekStartDate, 1), // Tuesday
//     //   ...
//     //   addDays(weekStartDate, 6), // Sunday
//     // ];
//     return [];
//   }

//   /**
//    * TODO: Generate time slots (same as DayView)
//    */
//   function generateTimeSlots() {
//     // TODO: Implement (can be same as DayView)
//     return [];
//   }

//   /**
//    * TODO: Get appointments for a specific day
//    */
//   function getAppointmentsForDay(date: Date): Appointment[] {
//     // TODO: Filter appointments that fall on this specific day
//     return [];
//   }

//   /**
//    * TODO: Get appointments for a specific day and time slot
//    */
//   function getAppointmentsForDayAndSlot(date: Date, slotStart: Date): Appointment[] {
//     // TODO: Filter appointments for this day and time
//     return [];
//   }

//   const weekDays = getWeekDays();
//   const timeSlots = generateTimeSlots();

//   return (
//     <div className="week-view">
//       {/* Week header */}
//       <div className="mb-4">
//         <h3 className="text-lg font-semibold text-gray-900">
//           {/* TODO: Format week range (e.g., "Oct 14 - Oct 20, 2024") */}
//           Week View
//         </h3>
//         {doctor && (
//           <p className="text-sm text-gray-600">
//             Dr. {doctor.name} - {doctor.specialty}
//           </p>
//         )}
//       </div>

//       {/* Week grid - may need horizontal scroll on mobile */}
//       <div className="border border-gray-200 rounded-lg overflow-x-auto">
//         {/* TODO: Implement the week grid */}
//         <div className="text-center text-gray-500 py-12">
//           <p>Week View Grid Goes Here</p>
//           <p className="text-sm mt-2">
//             Implement 7-day grid (Mon-Sun) with time slots
//           </p>

//           {/* Placeholder to show appointments exist */}
//           {appointments.length > 0 && (
//             <div className="mt-4">
//               <p className="text-sm font-medium">
//                 {appointments.length} appointment(s) for this week
//               </p>
//             </div>
//           )}
//         </div>

//         {/* TODO: Replace above with actual grid implementation */}
//         {/* Example structure:
//         <table className="min-w-full">
//           <thead>
//             <tr>
//               <th className="w-20 p-2 text-xs bg-gray-50">Time</th>
//               {weekDays.map((day, index) => (
//                 <th key={index} className="p-2 text-xs bg-gray-50 border-l">
//                   <div className="font-semibold">{format(day, 'EEE')}</div>
//                   <div className="text-gray-600">{format(day, 'MMM d')}</div>
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {timeSlots.map((slot, slotIndex) => (
//               <tr key={slotIndex} className="border-t">
//                 <td className="p-2 text-xs text-gray-600">{slot.label}</td>
//                 {weekDays.map((day, dayIndex) => (
//                   <td key={dayIndex} className="p-1 border-l align-top min-h-[60px]">
//                     {getAppointmentsForDayAndSlot(day, slot.start).map(apt => (
//                       <AppointmentCard key={apt.id} appointment={apt} compact />
//                     ))}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         */}
//       </div>

//       {/* Empty state */}
//       {appointments.length === 0 && (
//         <div className="mt-4 text-center text-gray-500 text-sm">
//           No appointments scheduled for this week
//         </div>
//       )}
//     </div>
//   );
// }

// /**
//  * TODO: Consider reusing the AppointmentCard component from DayView
//  *
//  * You might want to add a "compact" prop to make it smaller for week view
//  */
// components/WeekView.tsx
// 'use client';

// import { useMemo } from 'react';
// import type { Appointment, Doctor } from '@/types';
// import {
//   format,
//   startOfWeek,
//   addDays,
//   isSameDay,
//   differenceInMinutes,
//   setHours,
//   setMinutes,
//   setSeconds,
// } from 'date-fns';

// interface WeekViewProps {
//   appointments: Appointment[];
//   doctor: Doctor | undefined;
//   weekStartDate: Date; // Monday
// }

// const DAY_START_HOUR = 8;
// const DAY_END_HOUR = 18;
// const PIXELS_PER_MINUTE = 2;

// function toDate(d: string | Date) {
//   return d instanceof Date ? d : new Date(d);
// }

// function getWeekDays(weekStart: Date) {
//   return Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));
// }

// function getDayRange(date: Date) {
//   const base = new Date(date);
//   const start = setSeconds(setMinutes(setHours(base, DAY_START_HOUR), 0), 0);
//   const end = setSeconds(setMinutes(setHours(base, DAY_END_HOUR), 0), 0);
//   return { start, end };
// }

// type LayoutItem = {
//   appointment: Appointment;
//   top: number;
//   height: number;
//   column: number;
//   columns: number;
// };

// function layoutDayAppointments(apts: Appointment[], day: Date): LayoutItem[] {
//   const { start: dayStart, end: dayEnd } = getDayRange(day);
//   const containerMinutes = differenceInMinutes(dayEnd, dayStart);
//   const forDay = apts.filter(
//     (a) =>
//       isSameDay(toDate(a.startTime), day) ||
//       isSameDay(toDate(a.endTime), day) ||
//       (toDate(a.startTime) <= dayStart && toDate(a.endTime) >= dayEnd)
//   );

//   // Sort and assign columns (greedy)
//   type Active = { apt: Appointment; col: number; end: Date };
//   let active: Active[] = [];
//   let groupId = 0;
//   const groupMaxCols = new Map<number, number>();
//   const withCols: { apt: Appointment; col: number; group: number }[] = [];

//   const sorted = [...forDay].sort((a, b) => toDate(a.startTime).getTime() - toDate(b.startTime).getTime());

//   for (const apt of sorted) {
//     const start = toDate(apt.startTime) < dayStart ? dayStart : toDate(apt.startTime);
//     const end = toDate(apt.endTime) > dayEnd ? dayEnd : toDate(apt.endTime);
//     active = active.filter((a) => a.end > start);

//     if (active.length === 0) groupId++;
//     const used = new Set(active.map((a) => a.col));
//     let col = 0;
//     while (used.has(col)) col++;

//     active.push({ apt, col, end });
//     withCols.push({ apt, col, group: groupId });
//     groupMaxCols.set(groupId, Math.max(groupMaxCols.get(groupId) ?? 0, col + 1));
//   }

//   return withCols.map(({ apt, col, group }) => {
//     const start = toDate(apt.startTime) < dayStart ? dayStart : toDate(apt.startTime);
//     const end = toDate(apt.endTime) > dayEnd ? dayEnd : toDate(apt.endTime);
//     const minutesFromStart = differenceInMinutes(start, dayStart);
//     const duration = Math.max(15, differenceInMinutes(end, start));
//     return {
//       appointment: apt,
//       top: minutesFromStart * PIXELS_PER_MINUTE,
//       height: duration * PIXELS_PER_MINUTE,
//       column: col,
//       columns: groupMaxCols.get(group) ?? 1,
//     };
//   });
// }

// const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
//   checkup: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
//   consultation: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
//   followup: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
//   procedure: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
// };

// export function WeekView({ appointments, doctor, weekStartDate }: WeekViewProps) {
//   const days = useMemo(() => getWeekDays(startOfWeek(weekStartDate, { weekStartsOn: 1 })), [weekStartDate]);
//   const containerHeight = (DAY_END_HOUR - DAY_START_HOUR) * 60 * PIXELS_PER_MINUTE;

//   const dayLayouts = useMemo(() => {
//     return days.map((d) => ({
//       date: d,
//       layout: layoutDayAppointments(appointments, d),
//     }));
//   }, [appointments, days]);

//   return (
//     <div className="week-view">
//       <div className="mb-4">
//         <h3 className="text-lg font-semibold text-gray-900">
//           {`${format(days[0], 'MMM d')} - ${format(days[6], 'MMM d, yyyy')}`}
//         </h3>
//         {doctor && (
//           <p className="text-sm text-gray-600">
//             Dr. {doctor.name} — {doctor.specialty}
//           </p>
//         )}
//       </div>

//       <div className="border border-gray-200 rounded-lg overflow-x-auto">
//         <div className="min-w-[900px]">
//           <div className="grid grid-cols-[80px_repeat(7,1fr)] border-b border-gray-100 bg-gray-50">
//             <div className="px-2 py-3 text-xs font-semibold text-gray-600">Time</div>
//             {days.map((d) => (
//               <div key={d.toISOString()} className="px-3 py-3 text-xs font-semibold text-gray-600 border-l">
//                 <div>{format(d, 'EEE')}</div>
//                 <div className="text-gray-500">{format(d, 'MMM d')}</div>
//               </div>
//             ))}
//           </div>

//           <div className="grid grid-cols-[80px_repeat(7,1fr)]">
//             {/* Time axis */}
//             <div className="relative" style={{ height: containerHeight }}>
//               {Array.from({ length: DAY_END_HOUR - DAY_START_HOUR + 1 }).map((_, i) => {
//                 const hour = DAY_START_HOUR + i;
//                 const y = i * 60 * PIXELS_PER_MINUTE;
//                 return (
//                   <div key={hour} className="absolute w-full" style={{ top: y }}>
//                     <div className="px-2 text-xs text-gray-500">{format(new Date().setHours(hour, 0, 0, 0), 'h a')}</div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Day columns */}
//             {dayLayouts.map(({ date, layout }) => (
//               <div
//                 key={date.toISOString()}
//                 className="relative border-l border-gray-100 bg-white"
//                 style={{ height: containerHeight }}
//               >
//                 {/* Hour lines */}
//                 {Array.from({ length: (DAY_END_HOUR - DAY_START_HOUR) + 1 }).map((_, i) => {
//                   const y = i * 60 * PIXELS_PER_MINUTE;
//                   return (
//                     <div
//                       key={i}
//                       className="absolute left-0 right-0 border-t border-gray-100"
//                       style={{ top: y }}
//                     />
//                   );
//                 })}

//                 {/* Appointments */}
//                 {layout.map(({ appointment, top, height, column, columns }) => {
//                   const color = TYPE_COLORS[appointment.type] ?? TYPE_COLORS.checkup;
//                   const widthPercent = 100 / columns;
//                   const leftPercent = column * widthPercent;

//                   return (
//                     <div
//                       key={appointment.id}
//                       className={`absolute px-2 py-1 rounded-md border ${color.bg} ${color.text} ${color.border} shadow-sm overflow-hidden`}
//                       style={{
//                         top,
//                         height,
//                         left: `${leftPercent}%`,
//                         width: `${widthPercent}%`,
//                       }}
//                       title={`${format(toDate(appointment.startTime), 'h:mm a')} - ${format(
//                         toDate(appointment.endTime),
//                         'h:mm a'
//                       )}`}
//                     >
//                       <div className="text-[11px] font-medium truncate">{appointment.type}</div>
//                     </div>
//                   );
//                 })}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {appointments.length === 0 && (
//         <div className="mt-4 text-center text-gray-500 text-sm">No appointments scheduled for this week</div>
//       )}
//     </div>
//   );
// }

'use client';

import { useMemo } from 'react';
import type { Appointment, Doctor } from '@/types';
import {
  format,
  startOfWeek,
  addDays,
  isSameDay,
  differenceInMinutes,
  setHours,
  setMinutes,
  setSeconds,
} from 'date-fns';

interface WeekViewProps {
  appointments: Appointment[];
  doctor: Doctor | undefined;
  weekStartDate: Date; // Monday
}

const DAY_START_HOUR = 8;
const DAY_END_HOUR = 18;
const PIXELS_PER_MINUTE = 2;

function toDate(d: string | Date) {
  return d instanceof Date ? d : new Date(d);
}

function getWeekDays(weekStart: Date) {
  const start = startOfWeek(weekStart, { weekStartsOn: 1 });
  return Array.from({ length: 7 }).map((_, i) => addDays(start, i));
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
  const forDay = apts.filter(
    (a) =>
      isSameDay(toDate(a.startTime), day) ||
      isSameDay(toDate(a.endTime), day) ||
      (toDate(a.startTime) <= dayStart && toDate(a.endTime) >= dayEnd)
  );

  // Column assignment
  type Active = { end: Date; col: number };
  let active: Active[] = [];
  let groupId = 0;
  const groupCols = new Map<number, number>();
  const withCols: { apt: Appointment; col: number; group: number }[] = [];

  const sorted = [...forDay].sort(
    (a, b) => toDate(a.startTime).getTime() - toDate(b.startTime).getTime()
  );

  for (const apt of sorted) {
    const s = toDate(apt.startTime) < dayStart ? dayStart : toDate(apt.startTime);
    const e = toDate(apt.endTime) > dayEnd ? dayEnd : toDate(apt.endTime);
    active = active.filter((a) => a.end > s);

    if (active.length === 0) groupId++;
    const used = new Set(active.map((a) => a.col));
    let col = 0;
    while (used.has(col)) col++;

    active.push({ end: e, col });
    withCols.push({ apt, col, group: groupId });
    groupCols.set(groupId, Math.max(groupCols.get(groupId) ?? 0, col + 1));
  }

  return withCols.map(({ apt, col, group }) => {
    const { start: dayStart2, end: dayEnd2 } = getDayRange(day);
    const s = toDate(apt.startTime) < dayStart2 ? dayStart2 : toDate(apt.startTime);
    const e = toDate(apt.endTime) > dayEnd2 ? dayEnd2 : toDate(apt.endTime);
    const duration = Math.max(15, differenceInMinutes(e, s));
    const top = differenceInMinutes(s, dayStart2) * PIXELS_PER_MINUTE;
    const height = duration * PIXELS_PER_MINUTE;
    return {
      appointment: apt,
      top,
      height,
      column: col,
      columns: groupCols.get(group) ?? 1,
    };
  });
}

export function WeekView({ appointments, doctor, weekStartDate }: WeekViewProps) {
  const days = useMemo(() => getWeekDays(weekStartDate), [weekStartDate]);
  const { start: dayStart, end: dayEnd } = getDayRange(days[0]);
  const containerHeight = differenceInMinutes(dayEnd, dayStart) * PIXELS_PER_MINUTE;

  const dayLayouts = useMemo(
    () => days.map((d) => ({ date: d, layout: layoutDayAppointments(appointments, d) })),
    [appointments, days]
  );

  return (
    <div className="week-view">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {`${format(days[0], 'MMM d')} – ${format(days[6], 'MMM d, yyyy')}`}
        </h3>
        {doctor && <p className="text-sm text-gray-600">Dr. {doctor.name} — {doctor.specialty}</p>}
      </div>

      <div className="border border-gray-200 rounded-lg overflow-x-auto">
        <div className="min-w-[980px]">
          {/* Header row (sticky) */}
          <div className="grid grid-cols-[80px_repeat(7,1fr)] bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
            <div className="px-2 py-3 text-xs font-semibold text-gray-600">Time</div>
            {dayLayouts.map(({ date }) => (
              <div key={date.toISOString()} className="px-3 py-3 text-xs font-semibold text-gray-700 border-l">
                <div className={`${isSameDay(date, new Date()) ? 'text-blue-700' : ''}`}>{format(date, 'EEE')}</div>
                <div className="text-gray-500">{format(date, 'MMM d')}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[80px_repeat(7,1fr)]">
            {/* Time axis */}
            <div className="relative bg-gray-50 border-r border-gray-100" style={{ height: 520 }}>
              {Array.from({ length: DAY_END_HOUR - DAY_START_HOUR + 1 }).map((_, i) => {
                const hour = DAY_START_HOUR + i;
                const y = i * 60 * PIXELS_PER_MINUTE;
                return (
                  <div key={hour} className="absolute w-full" style={{ top: y }}>
                    <div className="px-2 py-1 text-xs text-gray-500">{format(new Date().setHours(hour, 0, 0, 0), 'h a')}</div>
                  </div>
                );
              })}
            </div>

            {/* 7 day columns */}
            {dayLayouts.map(({ date, layout }) => {
              const isToday = isSameDay(date, new Date());
              const dow = date.getDay(); // 0 Sun, 6 Sat
              const isWeekend = dow === 0 || dow === 6;
              return (
                <div
                  key={date.toISOString()}
                  className={`relative border-l border-gray-100 ${isWeekend ? 'bg-gray-50' : 'bg-white'}`}
                  style={{ height: 520 }}
                >
                  {/* Hour lines */}
                  {Array.from({ length: (DAY_END_HOUR - DAY_START_HOUR) + 1 }).map((_, i) => {
                    const y = i * 60 * PIXELS_PER_MINUTE;
                    return (
                      <div key={i} className="absolute left-0 right-0 border-t border-gray-100" style={{ top: y }} />
                    );
                  })}
                  {/* Half-hour dashed */}
                  {Array.from({ length: (DAY_END_HOUR - DAY_START_HOUR) }).map((_, i) => {
                    const y = (i * 60 + 30) * PIXELS_PER_MINUTE;
                    return (
                      <div key={`h-${i}`} className="absolute left-0 right-0 border-t border-dashed border-gray-200" style={{ top: y }} />
                    );
                  })}

                  {/* Today highlight + now marker */}
                  {isToday && (
                    <>
                      <div className="absolute inset-0 bg-blue-50/40 pointer-events-none" />
                      {(() => {
                        const { start } = getDayRange(date);
                        const now = new Date();
                        if (now >= start && now <= dayEnd) {
                          const top = differenceInMinutes(now, start) * PIXELS_PER_MINUTE;
                          return <div className="absolute left-0 right-0 h-0.5 bg-blue-500" style={{ top }} />;
                        }
                        return null;
                      })()}
                    </>
                  )}

                  {/* Appointments */}
                  {layout.map(({ appointment, top, height, column, columns }) => {
                    const color = TYPE_COLORS[appointment.type] ?? TYPE_COLORS.checkup;
                    const widthPercent = 100 / columns;
                    const leftPercent = column * widthPercent;
                    return (
                      <div
                        key={appointment.id}
                        className={`absolute px-2 py-1 rounded-md border ${color.bg} ${color.text} ${color.border} shadow-sm`}
                        style={{
                          top,
                          height,
                          left: `${leftPercent}%`,
                          width: `${widthPercent}%`,
                        }}
                        title={`${format(toDate(appointment.startTime), 'h:mm a')} - ${format(toDate(appointment.endTime), 'h:mm a')} (${appointment.type})`}
                      >
                        <div className="text-[11px] font-medium truncate">{appointment.type}</div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {appointments.length === 0 && (
        <div className="mt-4 text-center text-gray-500 text-sm">
          No appointments scheduled for this week
        </div>
      )}
    </div>
  );
}