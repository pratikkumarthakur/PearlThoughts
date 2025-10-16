// app/doctor/layout.tsx
import type { ReactNode } from 'react';

export default function DoctorLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Doctor Panel</h1>
          <p className="text-gray-600">View your schedule</p>
        </header>
        {children}
      </div>
    </main>
  );
}