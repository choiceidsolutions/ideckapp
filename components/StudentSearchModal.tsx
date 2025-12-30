import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Search, Users, AlertCircle, CheckCircle, Plus } from 'lucide-react';
import SearchSortBar from './SearchSortBar';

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

interface StudentSearchModalProps {
  onClose: () => void;
  onAddStudent: (student: Student) => void;
  onRequestEdit: (student: Student) => void;
}

// Mock all school students data
const allSchoolStudents: Student[] = [
  { id: 1, admNo: 'ABC001', name: 'Raj Kumar', class: '5', div: 'B', rollNo: '12', fatherName: 'Suresh Kumar', motherName: 'Priya Kumar', phone: '9876543210', status: 'Complete', photo: true },
  { id: 2, admNo: 'ABC002', name: 'Priya Sharma', class: '5', div: 'B', rollNo: '15', fatherName: 'Amit Sharma', motherName: 'Meera Sharma', phone: '9876543211', status: 'Complete', photo: true },
  { id: 3, admNo: 'ABC003', name: 'Arjun Patel', class: '10', div: 'A', rollNo: '08', fatherName: 'Rakesh Patel', motherName: 'Sonia Patel', phone: '9876543212', status: 'Incomplete', photo: false, hasIncompleteData: true },
  { id: 4, admNo: 'ABC004', name: 'Sneha Verma', class: '8', div: 'C', rollNo: '22', fatherName: 'Vijay Verma', motherName: 'Kavita Verma', phone: '9876543213', status: 'Complete', photo: true },
  { id: 5, admNo: 'ABC005', name: 'Aarav Sharma', class: '5', div: 'B', rollNo: '12', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', phone: '9876543210', status: 'Complete', photo: true },
  { id: 6, admNo: 'ABC006', name: 'Ananya Sharma', class: '2', div: 'A', rollNo: '08', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', phone: '9876543210', status: 'Incomplete', photo: false, hasIncompleteData: true },
  { id: 7, admNo: 'ABC007', name: 'Rohan Mishra', class: '7', div: 'B', rollNo: '18', fatherName: 'Anil Mishra', motherName: 'Sunita Mishra', phone: '9876543214', status: 'Incomplete', photo: true, hasIncompleteData: true },
  { id: 8, admNo: 'ABC008', name: 'Diya Singh', class: '3', div: 'A', rollNo: '05', fatherName: 'Rajiv Singh', motherName: 'Pooja Singh', phone: '9876543215', status: 'Complete', photo: true },
];

export default function StudentSearchModal({ onClose, onAddStudent, onRequestEdit }: StudentSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = allSchoolStudents.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.admNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.fatherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.includes(searchQuery);
    
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    
    return matchesSearch && matchesClass;
  });

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50 border-b flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-slate-800 flex items-center gap-2">
              <Search className="w-6 h-6 text-pink-600" />
              Search School Students
            </CardTitle>
            <CardDescription>Find and add your child's data or request edits</CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Search Bar */}
          <div className="mb-6">
            <SearchSortBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedClass={selectedClass}
              onClassChange={setSelectedClass}
              sortBy={sortBy}
              onSortChange={setSortBy}
              showExport={false}
            />
          </div>

          {/* Results Count */}
          <div className="mb-4 flex items-center justify-between">
            <p className="text-slate-600">
              Found {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-sm text-slate-600">Incomplete</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-sm text-slate-600">Complete</span>
              </div>
            </div>
          </div>

          {/* Students Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th className="text-left p-3 text-slate-700">Status</th>
                  <th className="text-left p-3 text-slate-700">Adm No</th>
                  <th className="text-left p-3 text-slate-700">Name</th>
                  <th className="text-left p-3 text-slate-700">Class</th>
                  <th className="text-left p-3 text-slate-700">Roll</th>
                  <th className="text-left p-3 text-slate-700">Father Name</th>
                  <th className="text-left p-3 text-slate-700">Phone</th>
                  <th className="text-left p-3 text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr 
                    key={student.id} 
                    className={`border-b hover:bg-slate-50 ${student.hasIncompleteData ? 'bg-red-50/50' : ''}`}
                  >
                    <td className="p-3">
                      <div className={`w-3 h-3 rounded-full ${student.hasIncompleteData ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    </td>
                    <td className="p-3 text-slate-800">{student.admNo}</td>
                    <td className="p-3 text-slate-800">{student.name}</td>
                    <td className="p-3 text-slate-800">{student.class}-{student.div}</td>
                    <td className="p-3 text-slate-800">{student.rollNo}</td>
                    <td className="p-3 text-slate-800">{student.fatherName}</td>
                    <td className="p-3 text-slate-800">{student.phone}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => setSelectedStudent(student)}
                          variant="outline"
                        >
                          View
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">No students found</p>
              <p className="text-slate-500">Try adjusting your search criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-slate-800">Student Details</CardTitle>
                <CardDescription>{selectedStudent.name} - {selectedStudent.admNo}</CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedStudent(null)}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            
            <CardContent className="p-6 space-y-6">
              {/* Status Banner */}
              {selectedStudent.hasIncompleteData && (
                <div className="bg-red-50 border-2 border-red-200 p-4 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-900">Incomplete Data</p>
                    <p className="text-red-700">Some required information is missing. You can request to complete it.</p>
                  </div>
                </div>
              )}

              {/* Student Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600">Admission Number</label>
                  <p className="text-slate-900">{selectedStudent.admNo}</p>
                </div>
                <div>
                  <label className="text-slate-600">Class & Division</label>
                  <p className="text-slate-900">{selectedStudent.class}-{selectedStudent.div}</p>
                </div>
                <div>
                  <label className="text-slate-600">Roll Number</label>
                  <p className="text-slate-900">{selectedStudent.rollNo}</p>
                </div>
                <div>
                  <label className="text-slate-600">Status</label>
                  <Badge variant={selectedStudent.hasIncompleteData ? 'destructive' : 'default'}>
                    {selectedStudent.status}
                  </Badge>
                </div>
                <div>
                  <label className="text-slate-600">Father's Name</label>
                  <p className="text-slate-900">{selectedStudent.fatherName}</p>
                </div>
                <div>
                  <label className="text-slate-600">Mother's Name</label>
                  <p className="text-slate-900">{selectedStudent.motherName}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-slate-600">Phone Number</label>
                  <p className="text-slate-900">{selectedStudent.phone}</p>
                </div>
              </div>

              {/* Photo Status */}
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
                {selectedStudent.photo ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-green-900">Photo uploaded</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <span className="text-red-900">Photo missing</span>
                  </>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                <Button 
                  className="flex-1 gap-2 bg-gradient-to-r from-pink-600 to-pink-700"
                  onClick={() => {
                    onAddStudent(selectedStudent);
                    setSelectedStudent(null);
                    onClose();
                  }}
                >
                  <Plus className="w-4 h-4" />
                  Add to My Dashboard
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 gap-2"
                  onClick={() => {
                    onRequestEdit(selectedStudent);
                    setSelectedStudent(null);
                    onClose();
                  }}
                >
                  Request Edit
                </Button>
              </div>

              {/* Info */}
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                <p className="text-blue-900 text-sm">
                  <strong>Note:</strong> When you add a student to your dashboard, you'll be able to view their information and request edits. Any edit requests will be sent to the class teacher for approval.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
