import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Users, CheckCircle, X, Plus, AlertCircle } from 'lucide-react';

interface Student {
  id: number;
  admNo: string;
  name: string;
  class: string;
  div: string;
  rollNo: string;
  fatherName: string;
  motherName: string;
  phone: string;
  status: string;
  photo: boolean;
  hasIncompleteData?: boolean;
}

interface StudentSuggestionModalProps {
  suggestedStudents: Student[];
  onAccept: (students: Student[]) => void;
  onIgnore: () => void;
}

export default function StudentSuggestionModal({ suggestedStudents, onAccept, onIgnore }: StudentSuggestionModalProps) {
  const handleAcceptAll = () => {
    onAccept(suggestedStudents);
  };

  const handleAcceptSelected = (student: Student) => {
    onAccept([student]);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-3xl shadow-2xl border-2 border-pink-300 animate-in fade-in zoom-in duration-300">
        <CardHeader className="bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 border-b border-pink-200">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-xl shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-slate-800 text-2xl">Welcome to iDeck!</CardTitle>
                <CardDescription className="mt-1">
                  We found {suggestedStudents.length} student{suggestedStudents.length > 1 ? 's' : ''} registered with your phone number
                </CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          {/* Info Banner */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-blue-900 mb-1">Quick Setup Available!</p>
              <p className="text-blue-700 text-sm">
                These students are already in the system with your contact number. 
                Add them to your dashboard to view and manage their ID card information.
              </p>
            </div>
          </div>

          {/* Suggested Students List */}
          <div className="space-y-3">
            {suggestedStudents.map((student) => (
              <Card key={student.id} className="border-2 border-pink-200 hover:border-pink-300 transition-all hover:shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Photo Placeholder */}
                      <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-pink-200">
                        {student.photo ? (
                          <Users className="w-10 h-10 text-pink-600" />
                        ) : (
                          <AlertCircle className="w-10 h-10 text-orange-500" />
                        )}
                      </div>

                      {/* Student Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-slate-900 truncate">{student.name}</h3>
                          <Badge 
                            variant={student.hasIncompleteData ? 'destructive' : 'default'}
                            className="flex-shrink-0"
                          >
                            {student.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                          <div>
                            <span className="text-slate-600">Admission No:</span>
                            <span className="text-slate-900 ml-2">{student.admNo}</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Class:</span>
                            <span className="text-slate-900 ml-2">{student.class}-{student.div}</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Roll No:</span>
                            <span className="text-slate-900 ml-2">{student.rollNo}</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Photo:</span>
                            <span className={`ml-2 ${student.photo ? 'text-green-700' : 'text-red-700'}`}>
                              {student.photo ? '✓ Uploaded' : '✗ Missing'}
                            </span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-slate-600">Father:</span>
                            <span className="text-slate-900 ml-2">{student.fatherName}</span>
                          </div>
                        </div>

                        {student.hasIncompleteData && (
                          <div className="mt-2 bg-red-50 border border-red-200 rounded px-2 py-1">
                            <p className="text-xs text-red-700">⚠ Some information is incomplete</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Individual Add Button */}
                    <Button
                      onClick={() => handleAcceptSelected(student)}
                      className="gap-2 bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 flex-shrink-0"
                      size="sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-pink-200">
            <Button
              onClick={handleAcceptAll}
              className="flex-1 gap-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 shadow-lg text-lg py-6"
            >
              <CheckCircle className="w-5 h-5" />
              Add All {suggestedStudents.length} Student{suggestedStudents.length > 1 ? 's' : ''} to Dashboard
            </Button>
            <Button
              onClick={onIgnore}
              variant="outline"
              className="flex-1 gap-2 border-slate-300 hover:bg-slate-50 text-lg py-6"
            >
              <X className="w-5 h-5" />
              I'll Add Manually Later
            </Button>
          </div>

          {/* Help Text */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
            <p className="text-purple-900 text-sm">
              <strong>Note:</strong> You can always search and add more students later from the main dashboard. 
              If you skip this step, you can add students manually or search the school database.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
