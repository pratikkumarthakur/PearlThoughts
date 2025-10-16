// /**
//  * useAppointments Hook
//  *
//  * This is a custom hook that encapsulates the business logic for fetching
//  * and managing appointments. This is the "headless" pattern - separating
//  * logic from presentation.
//  *
//  * TODO for candidates:
//  * 1. Implement the hook to fetch appointments based on filters
//  * 2. Add loading and error states
//  * 3. Consider memoization for performance
//  * 4. Think about how to make this reusable for both day and week views
//  */

// import { useState, useEffect, useMemo } from 'react';
// import type { Appointment, Doctor } from '@/types';
// import { appointmentService } from '@/services/appointmentService';

// /**
//  * Hook parameters
//  */
// interface UseAppointmentsParams {
//   doctorId: string;
//   date: Date;
//   // For week view, you might want to pass a date range instead
//   startDate?: Date;
//   endDate?: Date;
// }

// /**
//  * Hook return value
//  */
// interface UseAppointmentsReturn {
//   appointments: Appointment[];
//   doctor: Doctor | undefined;
//   loading: boolean;
//   error: Error | null;
//   // Add any other useful data or functions
// }

// /**
//  * useAppointments Hook
//  *
//  * Fetches and manages appointment data for a given doctor and date/date range.
//  *
//  * TODO: Implement this hook
//  *
//  * Tips:
//  * - Use useState for loading and error states
//  * - Use useEffect to fetch data when params change
//  * - Use useMemo to memoize expensive computations
//  * - Consider how to handle both single date (day view) and date range (week view)
//  */
// export function useAppointments(params: UseAppointmentsParams): UseAppointmentsReturn {
//   const { doctorId, date, startDate, endDate } = params;

//   // TODO: Add state for appointments, loading, error
//   const [appointments, setAppointments] = useState<Appointment[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<Error | null>(null);

//   // TODO: Fetch doctor data
//   const doctor = useMemo(() => {
//     // Implement: Get doctor by ID
//     // return appointmentService.getDoctorById(doctorId);
//     return undefined;
//   }, [doctorId]);

//   // TODO: Fetch appointments when dependencies change
//   useEffect(() => {
//     // Implement: Fetch appointments
//     // Consider:
//     // - If startDate and endDate are provided, use date range
//     // - Otherwise, use single date
//     // - Set loading state
//     // - Handle errors
//     // - Set appointments

//     console.log('TODO: Fetch appointments for', { doctorId, date, startDate, endDate });

//     // Placeholder - remove when implementing
//     setLoading(false);
//   }, [doctorId, date, startDate, endDate]);

//   return {
//     appointments,
//     doctor,
//     loading,
//     error,
//   };
// }

// /**
//  * BONUS: Create additional hooks for specific use cases
//  *
//  * Examples:
//  * - useDayViewAppointments(doctorId: string, date: Date)
//  * - useWeekViewAppointments(doctorId: string, weekStartDate: Date)
//  * - useDoctors() - hook to get all doctors
//  */


// hooks/useAppointments.ts
/**
 * useAppointments Hook
 */
'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Appointment, Doctor } from '@/types';
import { appointmentService } from '@/services/appointmentService';
import { startOfDay, endOfDay } from 'date-fns';

interface UseAppointmentsParams {
  doctorId: string;
  date: Date;
  startDate?: Date;
  endDate?: Date;
}

interface UseAppointmentsReturn {
  appointments: Appointment[];
  doctor: Doctor | undefined;
  loading: boolean;
  error: Error | null;
}

export function useAppointments(params: UseAppointmentsParams): UseAppointmentsReturn {
  const { doctorId, date, startDate, endDate } = params;
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const doctor = useMemo(() => {
    try {
      return appointmentService.getDoctorById(doctorId);
    } catch {
      return undefined;
    }
  }, [doctorId]);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        let data: Appointment[] = [];
        if (startDate && endDate) {
          data = appointmentService.getAppointmentsByDoctorAndDateRange(
            doctorId,
            startOfDay(startDate),
            endOfDay(endDate)
          );
        } else {
          data = appointmentService.getAppointmentsByDoctorAndDate(doctorId, date);
        }

        setAppointments(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [doctorId, date, startDate, endDate]);

  return { appointments, doctor, loading, error };
}