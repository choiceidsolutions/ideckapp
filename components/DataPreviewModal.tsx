import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle, ArrowLeft, Send, AlertCircle, User } from 'lucide-react';

interface StudentData {
  admNo: string;
  name: string;
  class: string;
  div: string;
  rollNo: string;
  fatherName: string;
  motherName: string;
  phone: string;
  bloodGroup?: string;
  dob?: string;
  address?: string;
  emergency?: string;
  photo?: File | null;
}

interface DataPreviewModalProps {
  studentData: StudentData;
  onConfirm: () => void;
  onGoBack: () => void;
}

export default function DataPreviewModal({ studentData, onConfirm, onGoBack }: DataPreviewModalProps) {
  const missingFields: string[] = [];
  
  // Check for missing required fields
  if (!studentData.admNo) missingFields.push('Admission Number');
  if (!studentData.name) missingFields.push('Student Name');
  if (!studentData.class) missingFields.push('Class');
  if (!studentData.div) missingFields.push('Division');
  if (!studentData.rollNo) missingFields.push('Roll Number');
  if (!studentData.fatherName) missingFields.push("Father's Name");
  if (!studentData.motherName) missingFields.push("Mother's Name");
  if (!studentData.phone) missingFields.push('Phone Number');
  if (!studentData.photo) missingFields.push('Student Photo');

  const hasErrors = missingFields.length > 0;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-y-auto border-2 border-blue-300">
        <CardHeader className="bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border-b border-blue-200 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-slate-800 text-2xl">Preview & Confirm</CardTitle>
              <CardDescription className="mt-1">
                Please review all information carefully before submitting
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          {/* Error Alert */}
          {hasErrors && (
            <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-red-900 mb-2">Missing Required Information</p>
                <p className="text-red-700 mb-3">The following fields are required but not filled:</p>
                <ul className="list-disc list-inside space-y-1 text-red-700">
                  {missingFields.map((field) => (
                    <li key={field}>{field}</li>
                  ))}
                </ul>
                <p className="text-red-800 mt-3">Please go back and complete all required fields.</p>
              </div>
            </div>
          )}

          {/* Success Info */}
          {!hasErrors && (
            <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-green-900 mb-1">All Required Fields Completed!</p>
                <p className="text-green-700">Review the information below and click "Confirm & Submit" if everything is correct.</p>
              </div>
            </div>
          )}

          {/* Preview Card */}
          <Card className="shadow-lg border-2 border-slate-200">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
              <CardTitle className="text-slate-800">Student Information Preview</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Photo Section */}
                <div className="md:col-span-2 flex justify-center">
                  <div className="space-y-2 text-center">
                    <div className="w-32 h-40 bg-gradient-to-b from-slate-100 to-slate-200 rounded-lg mx-auto border-2 border-slate-300 flex items-center justify-center overflow-hidden">
                      {studentData.photo ? (
                        <div className="relative w-full h-full">
                          <img 
                            src={URL.createObjectURL(studentData.photo)} 
                            alt="Student Preview" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <User className="w-16 h-16 text-slate-400" />
                      )}
                    </div>
                    <Badge variant={studentData.photo ? 'default' : 'destructive'}>
                      {studentData.photo ? `Photo: ${(studentData.photo.size / 1024).toFixed(0)} KB` : 'No Photo Uploaded'}
                    </Badge>
                  </div>
                </div>

                {/* Basic Information */}
                <div className="space-y-4 md:col-span-2">
                  <h3 className="text-slate-700 pb-2 border-b">Basic Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <PreviewField 
                      label="Admission Number" 
                      value={studentData.admNo} 
                      required 
                    />
                    <PreviewField 
                      label="Student Name" 
                      value={studentData.name} 
                      required 
                    />
                    <PreviewField 
                      label="Class" 
                      value={studentData.class} 
                      required 
                    />
                    <PreviewField 
                      label="Division" 
                      value={studentData.div} 
                      required 
                    />
                    <PreviewField 
                      label="Roll Number" 
                      value={studentData.rollNo} 
                      required 
                    />
                    <PreviewField 
                      label="Date of Birth" 
                      value={studentData.dob} 
                    />
                    <PreviewField 
                      label="Blood Group" 
                      value={studentData.bloodGroup} 
                    />
                  </div>
                </div>

                {/* Parent Information */}
                <div className="space-y-4 md:col-span-2">
                  <h3 className="text-slate-700 pb-2 border-b">Parent Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <PreviewField 
                      label="Father's Name" 
                      value={studentData.fatherName} 
                      required 
                    />
                    <PreviewField 
                      label="Mother's Name" 
                      value={studentData.motherName} 
                      required 
                    />
                    <PreviewField 
                      label="Phone Number" 
                      value={studentData.phone} 
                      required 
                    />
                    <PreviewField 
                      label="Emergency Contact" 
                      value={studentData.emergency} 
                    />
                  </div>
                </div>

                {/* Address */}
                {studentData.address && (
                  <div className="space-y-2 md:col-span-2">
                    <h3 className="text-slate-700 pb-2 border-b">Address</h3>
                    <PreviewField 
                      label="Complete Address" 
                      value={studentData.address} 
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Important Notice */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-4">
            <p className="text-purple-900 mb-2">⚠️ Important Notice</p>
            <ul className="list-disc list-inside space-y-1 text-purple-800 text-sm">
              <li>Please verify all information is correct and complete</li>
              <li>Student names should match official school records exactly</li>
              <li>Phone numbers should be active and reachable</li>
              <li>Photo should follow the cropping guidelines (head + shoulders)</li>
              <li>Once submitted, changes will require approval from authorized personnel</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
            <Button
              onClick={onGoBack}
              variant="outline"
              className="flex-1 gap-2 text-lg py-6 border-2 border-slate-300"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back & Edit
            </Button>
            <Button
              onClick={onConfirm}
              disabled={hasErrors}
              className={`flex-1 gap-2 text-lg py-6 shadow-lg ${
                hasErrors 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
              }`}
            >
              <Send className="w-5 h-5" />
              {hasErrors ? 'Complete Required Fields First' : 'Confirm & Submit'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface PreviewFieldProps {
  label: string;
  value?: string;
  required?: boolean;
}

function PreviewField({ label, value, required }: PreviewFieldProps) {
  const isEmpty = !value || value.trim() === '';
  
  return (
    <div className={`p-3 rounded-lg border-2 ${
      isEmpty && required 
        ? 'bg-red-50 border-red-300' 
        : isEmpty 
        ? 'bg-slate-50 border-slate-200' 
        : 'bg-white border-slate-300'
    }`}>
      <label className={`text-sm mb-1 block ${
        isEmpty && required ? 'text-red-700' : 'text-slate-600'
      }`}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <p className={`${
        isEmpty 
          ? required 
            ? 'text-red-500 italic' 
            : 'text-slate-400 italic' 
          : 'text-slate-900'
      }`}>
        {isEmpty ? (required ? 'Missing (Required)' : 'Not provided') : value}
      </p>
    </div>
  );
}
