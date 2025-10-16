// app/doctor/page.tsx
import Link from 'next/link';
import { MOCK_DOCTORS } from '@/data/mockData';

export default function DoctorIndexPage() {
  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {MOCK_DOCTORS.map((doc) => (
        <Link
          key={doc.id}
          href={`/doctor/${doc.id}`}
          className="group rounded-lg border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-sm font-semibold">
              {doc.name.split(' ').map(n => n[0]).join('').slice(0,2)}
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">Dr. {doc.name}</div>
              <div className="text-xs text-gray-600">{doc.specialty}</div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            Working hours: 8:00 AM – 6:00 PM
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-sm text-blue-700 group-hover:gap-2">
            View My Schedule <span>→</span>
          </div>
        </Link>
      ))}
    </div>
  );
}