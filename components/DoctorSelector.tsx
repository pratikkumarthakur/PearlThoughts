// /**
//  * DoctorSelector Component
//  *
//  * Dropdown to select which doctor's schedule to view.
//  * For front desk staff (can see all doctors).
//  *
//  * TODO for candidates:
//  * 1. Fetch list of all doctors
//  * 2. Display in a dropdown/select
//  * 3. Show doctor name and specialty
//  * 4. Handle selection change
//  * 5. Consider using a custom dropdown or native select
//  */



'use client';

import { useEffect, useState } from 'react';
import type { Doctor } from '@/types';
import { MOCK_DOCTORS } from '@/data/mockData';

interface DoctorSelectorProps {
  selectedDoctorId: string;
  onDoctorChange: (doctorId: string) => void;
}

export function DoctorSelector({ selectedDoctorId, onDoctorChange }: DoctorSelectorProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    setDoctors(MOCK_DOCTORS);
  }, []);

  const selected = doctors.find((d) => d.id === selectedDoctorId);

  return (
    <div className="min-w-[260px]">
      <label className="block text-xs font-medium text-gray-700 mb-1">Doctor</label>
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-semibold select-none">
          {selected ? selected.name.split(' ').map(n => n[0]).join('').slice(0,2) : 'Dr'}
        </div>
        <select
          value={selectedDoctorId}
          onChange={(e) => onDoctorChange(e.target.value)}
          className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              Dr. {d.name} — {d.specialty}
            </option>
          ))}
        </select>
      </div>
      {selected && (
        <div className="mt-1 text-[11px] text-gray-500">
          Working hours: 8:00 AM – 6:00 PM
        </div>
      )}
    </div>
  );
}