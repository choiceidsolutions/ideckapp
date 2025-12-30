import { User as UserIcon } from 'lucide-react';

interface IDCardPreviewProps {
  student: {
    name: string;
    class: string;
    division: string;
    admissionNo: string;
    bloodGroup?: string;
    phone?: string;
    address?: string;
    photo?: string;
  };
}

export default function IDCardPreview({ student }: IDCardPreviewProps) {
  return (
    <div className="space-y-4">
      {/* Front Side */}
      <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-2xl aspect-[2/3]">
        {/* School Header */}
        <div className="text-center text-white mb-4">
          <div className="w-16 h-16 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div className="text-xs opacity-90">ABC International School</div>
        </div>

        {/* Photo */}
        <div className="flex justify-center mb-4">
          <div className="w-24 h-24 rounded-full bg-white border-4 border-white shadow-lg overflow-hidden">
            {student.photo ? (
              <img
                src={student.photo}
                alt={student.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-100">
                <UserIcon className="w-12 h-12 text-slate-400" />
              </div>
            )}
          </div>
        </div>

        {/* Student Info */}
        <div className="bg-white rounded-xl p-4 text-center space-y-2">
          <div>
            <div className="text-xs text-slate-600">Name</div>
            <div className="text-slate-900">{student.name}</div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
            <div>
              <div className="text-xs text-slate-600">Class</div>
              <div className="text-slate-900">{student.class}{student.division}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600">Admission No</div>
              <div className="text-slate-900 text-xs">{student.admissionNo}</div>
            </div>
          </div>
          {student.bloodGroup && (
            <div className="pt-2 border-t border-slate-200">
              <div className="text-xs text-slate-600">Blood Group</div>
              <div className="text-red-600">{student.bloodGroup}</div>
            </div>
          )}
        </div>

        {/* Barcode/Design */}
        <div className="mt-4 flex justify-center">
          <div className="h-8 w-32 bg-white/20 rounded"></div>
        </div>
      </div>

      {/* Back Side */}
      <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6 shadow-xl aspect-[2/3]">
        <div className="text-center mb-4">
          <div className="text-xs text-slate-600 mb-2">Emergency Contact</div>
        </div>

        <div className="bg-white rounded-xl p-4 space-y-3 text-xs">
          {student.phone && (
            <div>
              <div className="text-slate-600">Phone</div>
              <div className="text-slate-900">{student.phone}</div>
            </div>
          )}
          {student.address && (
            <div>
              <div className="text-slate-600">Address</div>
              <div className="text-slate-900 text-xs leading-relaxed">{student.address}</div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center space-y-2">
          <div className="text-xs text-slate-600">In case of emergency, please contact the school</div>
          <div className="text-xs text-slate-900">+91 9876543210</div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="text-center text-xs text-slate-500">
            Valid for Academic Year 2024-2025
          </div>
        </div>
      </div>
    </div>
  );
}
