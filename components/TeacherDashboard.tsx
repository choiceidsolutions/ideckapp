import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  LogOut, Users, Eye, Edit, CheckCircle, AlertCircle, UserPlus, Grid3x3, List, 
  Search, Filter, X, Send, Building2, Upload
} from 'lucide-react';
import logo from 'figma:asset/e48fdac73cf1a2e01ed67e68cdca68e17e2b2e69.png';
import SearchSortBar from './SearchSortBar';
import PhotoCropReference from './PhotoCropReference';
import DataPreviewModal from './DataPreviewModal';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
}

interface Student {
  id: number;
  rollNo: string;
  name: string;
  admNo: string;
  class: string;
  div: string;
  fatherName: string;
  motherName?: string;
  phone: string;
  dob?: string;
  bloodGroup?: string;
  address?: string;
  emergency?: string;
  status: string;
  photo: boolean;
  hasEditRequest?: boolean;
  hasIncompleteData?: boolean;
}

// Mock data - all students in school
const allSchoolStudents: Student[] = [
  { id: 1, rollNo: '1', name: 'Aarav Sharma', admNo: 'ABC101', class: '5', div: 'B', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', phone: '9876543210', dob: '2015-05-15', bloodGroup: 'O+', status: 'Complete', photo: true },
  { id: 2, rollNo: '2', name: 'Aisha Khan', admNo: 'ABC102', class: '5', div: 'B', fatherName: 'Imran Khan', motherName: 'Fatima Khan', phone: '9876543211', dob: '2015-06-20', bloodGroup: 'A+', status: 'Complete', photo: true },
  { id: 3, rollNo: '3', name: 'Arjun Patel', admNo: 'ABC103', class: '5', div: 'B', fatherName: 'Vijay Patel', motherName: 'Sonia Patel', phone: '9876543212', status: 'Incomplete', photo: false, hasIncompleteData: true },
  { id: 4, rollNo: '4', name: 'Diya Reddy', admNo: 'ABC104', class: '5', div: 'B', fatherName: 'Ramesh Reddy', motherName: 'Lakshmi Reddy', phone: '9876543213', bloodGroup: 'B+', status: 'Complete', photo: true },
  { id: 5, rollNo: '5', name: 'Ishaan Gupta', admNo: 'ABC105', class: '5', div: 'B', fatherName: 'Suresh Gupta', motherName: 'Anjali Gupta', phone: '9876543214', status: 'Pending Approval', photo: true, hasEditRequest: true },
  { id: 6, rollNo: '1', name: 'Kavya Nair', admNo: 'ABC201', class: '6', div: 'A', fatherName: 'Mohan Nair', motherName: 'Priya Nair', phone: '9876543215', bloodGroup: 'AB+', status: 'Complete', photo: true },
  { id: 7, rollNo: '2', name: 'Rohan Desai', admNo: 'ABC202', class: '6', div: 'A', fatherName: 'Ashok Desai', phone: '9876543216', status: 'Incomplete', photo: false, hasIncompleteData: true },
  { id: 8, rollNo: '1', name: 'Sneha Iyer', admNo: 'ABC301', class: '7', div: 'C', fatherName: 'Krishnan Iyer', motherName: 'Radha Iyer', phone: '9876543217', bloodGroup: 'O-', status: 'Complete', photo: true },
  { id: 9, rollNo: '2', name: 'Vivaan Singh', admNo: 'ABC302', class: '7', div: 'C', fatherName: 'Rajiv Singh', phone: '9876543218', status: 'Incomplete', photo: true, hasIncompleteData: true },
  { id: 10, rollNo: '1', name: 'Ananya Kapoor', admNo: 'ABC401', class: '8', div: 'B', fatherName: 'Sunil Kapoor', motherName: 'Meera Kapoor', phone: '9876543219', bloodGroup: 'A-', status: 'Complete', photo: true },
];

const editRequests = [
  { id: 1, studentName: 'Ishaan Gupta', rollNo: '5', class: '5', div: 'B', field: 'Phone Number', oldValue: '9876543214', newValue: '9876543299', requestedBy: 'Parent', time: '2 hours ago', reason: 'Changed mobile number' },
  { id: 2, studentName: 'Arjun Patel', rollNo: '3', class: '5', div: 'B', field: 'Father Name', oldValue: 'Vijay Patel', newValue: 'Vijay Kumar Patel', requestedBy: 'Parent', time: '1 day ago', reason: 'Full name required for official records' },
];

export default function TeacherDashboard({ user, onLogout }: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sortBy, setSortBy] = useState('rollNo');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showPhotoGuide, setShowPhotoGuide] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [newStudentData, setNewStudentData] = useState<any>({});
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);

  // Filter students - show teacher's class by default, or all if viewing school
  const getFilteredStudents = () => {
    let filtered = allSchoolStudents;

    // Filter by selected class/division
    if (selectedClass !== 'all') {
      const [classNum, div] = selectedClass.split('-');
      filtered = filtered.filter(s => s.class === classNum && s.div === div);
    } else if (activeTab === 'overview') {
      // On overview tab, show only teacher's class by default
      filtered = filtered.filter(s => s.class === user.className && s.div === user.division);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.admNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.rollNo.includes(searchQuery) ||
        s.fatherName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredStudents = getFilteredStudents();
  const myClassStudents = allSchoolStudents.filter(s => s.class === user.className && s.div === user.division);
  
  const stats = {
    total: myClassStudents.length,
    complete: myClassStudents.filter(s => s.status === 'Complete').length,
    incomplete: myClassStudents.filter(s => s.hasIncompleteData).length,
    pending: myClassStudents.filter(s => s.hasEditRequest).length,
  };

  const handlePhotoSelect = (file: File) => {
    // Validate file size (1MB = 1048576 bytes)
    if (file.size > 1048576) {
      alert('File size exceeds 1MB. Please select a smaller file.');
      return;
    }
    setSelectedPhoto(file);
  };

  const handlePreviewSubmit = () => {
    // Here you would submit to backend
    console.log('Submitting:', newStudentData);
    setShowPreview(false);
    setShowAddForm(false);
    setNewStudentData({});
    setSelectedPhoto(null);
    alert('Student data submitted successfully!');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      admNo: formData.get('admNo') as string,
      name: formData.get('name') as string,
      class: formData.get('class') as string,
      div: formData.get('div') as string,
      rollNo: formData.get('rollNo') as string,
      fatherName: formData.get('fatherName') as string,
      motherName: formData.get('motherName') as string,
      phone: formData.get('phone') as string,
      bloodGroup: formData.get('bloodGroup') as string,
      dob: formData.get('dob') as string,
      address: formData.get('address') as string,
      emergency: formData.get('emergency') as string,
      photo: selectedPhoto,
    };
    setNewStudentData(data);
    setShowPreview(true);
  };

  // Get unique classes in school
  const uniqueClasses = Array.from(new Set(allSchoolStudents.map(s => `${s.class}-${s.div}`))).sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-slate-50">
      {/* Preview Modal */}
      {showPreview && (
        <DataPreviewModal
          studentData={newStudentData}
          onConfirm={handlePreviewSubmit}
          onGoBack={() => setShowPreview(false)}
        />
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="iDeck" className="h-10" />
              <div>
                <h2 className="text-slate-800">Teacher Dashboard</h2>
                <p className="text-slate-600">{user.institutionName}</p>
                <p className="text-orange-600">Class {user.className}-{user.division}</p>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout} size="sm" className="gap-2 border-slate-300">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 gap-2 h-auto bg-white p-2 rounded-xl shadow-lg border border-slate-200">
            <TabsTrigger value="overview" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-orange-700 data-[state=active]:text-white">
              <Users className="w-4 h-4" />
              My Class
            </TabsTrigger>
            <TabsTrigger value="allStudents" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-orange-700 data-[state=active]:text-white">
              <Building2 className="w-4 h-4" />
              All Students
            </TabsTrigger>
            <TabsTrigger value="requests" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-orange-700 data-[state=active]:text-white">
              <Edit className="w-4 h-4" />
              Requests {editRequests.length > 0 && <Badge className="ml-1">{editRequests.length}</Badge>}
            </TabsTrigger>
          </TabsList>

          {/* My Class Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="pt-6">
                  <p className="text-blue-600 mb-1">Total Students</p>
                  <p className="text-blue-900">{stats.total}</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="pt-6">
                  <p className="text-green-600 mb-1">Complete</p>
                  <p className="text-green-900">{stats.complete}</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                <CardContent className="pt-6">
                  <p className="text-red-600 mb-1">Incomplete</p>
                  <p className="text-red-900">{stats.incomplete}</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <CardContent className="pt-6">
                  <p className="text-orange-600 mb-1">Pending</p>
                  <p className="text-orange-900">{stats.pending}</p>
                </CardContent>
              </Card>
            </div>

            {/* Add Student Button */}
            <Card className="shadow-lg bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="text-orange-900 mb-1">Add Student Data</h3>
                    <p className="text-orange-700">Enter individual student information for your class</p>
                  </div>
                  <Button 
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="gap-2 bg-gradient-to-r from-orange-600 to-orange-700 w-full sm:w-auto"
                  >
                    <UserPlus className="w-4 h-4" />
                    {showAddForm ? 'Cancel' : 'Add Student'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Add Student Form */}
            {showAddForm && (
              <Card className="shadow-xl border-2 border-orange-500">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                  <CardTitle className="text-slate-800">Add Student Information</CardTitle>
                  <CardDescription>Fill in all required fields. You'll preview before final submission.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input name="admNo" placeholder="Admission Number *" className="border-slate-300" required />
                      <Input name="name" placeholder="Student Name *" className="border-slate-300" required />
                      <Input name="class" placeholder="Class *" className="border-slate-300" defaultValue={user.className} required />
                      <Input name="div" placeholder="Division *" className="border-slate-300" defaultValue={user.division} required />
                      <Input name="rollNo" placeholder="Roll Number *" className="border-slate-300" required />
                      <Input name="dob" type="date" placeholder="Date of Birth *" className="border-slate-300" required />
                      <Input name="fatherName" placeholder="Father's Name *" className="border-slate-300" required />
                      <Input name="motherName" placeholder="Mother's Name *" className="border-slate-300" required />
                      <Input name="phone" placeholder="Phone Number *" className="border-slate-300" maxLength={10} required />
                      <Input name="bloodGroup" placeholder="Blood Group" className="border-slate-300" />
                      <Input name="emergency" placeholder="Emergency Contact" className="border-slate-300 sm:col-span-2" />
                      <Textarea name="address" placeholder="Complete Address" className="border-slate-300 sm:col-span-2" rows={2} />
                    </div>

                    {/* Photo Upload Section */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-slate-700">Student Photo * (Max 1MB)</label>
                        <Button 
                          type="button"
                          variant="outline" 
                          size="sm"
                          onClick={() => setShowPhotoGuide(!showPhotoGuide)}
                          className="gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          {showPhotoGuide ? 'Hide' : 'Show'} Photo Guide
                        </Button>
                      </div>

                      {showPhotoGuide && <PhotoCropReference />}

                      {!showPhotoGuide && (
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-orange-500 cursor-pointer transition-colors relative">
                          <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png"
                            onChange={(e) => e.target.files && handlePhotoSelect(e.target.files[0])}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                          {selectedPhoto ? (
                            <div className="space-y-2">
                              <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
                              <p className="text-green-900">{selectedPhoto.name}</p>
                              <p className="text-green-700">{(selectedPhoto.size / 1024).toFixed(0)} KB</p>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                              <p className="text-slate-600">Click or drag photo here</p>
                              <p className="text-slate-500 mt-1">Max 1MB • JPG, PNG</p>
                              <Button type="button" variant="link" onClick={(e) => { e.preventDefault(); setShowPhotoGuide(true); }} className="mt-2">
                                View cropping guidelines
                              </Button>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button type="submit" className="flex-1 gap-2 bg-gradient-to-r from-orange-600 to-orange-700">
                        <Eye className="w-4 h-4" />
                        Preview & Submit
                      </Button>
                      <Button type="button" variant="outline" className="flex-1" onClick={() => setShowAddForm(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* My Class Students List */}
            {!showAddForm && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-slate-800">Class {user.className}-{user.division} Students</h3>
                  <div className="flex gap-2">
                    <Button
                      variant={viewMode === 'table' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('table')}
                      className="gap-2"
                    >
                      <List className="w-4 h-4" />
                      <span className="hidden sm:inline">Table</span>
                    </Button>
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className="gap-2"
                    >
                      <Grid3x3 className="w-4 h-4" />
                      <span className="hidden sm:inline">Cards</span>
                    </Button>
                  </div>
                </div>

                <StudentListView students={myClassStudents} viewMode={viewMode} />
              </>
            )}
          </TabsContent>

          {/* All Students Tab */}
          <TabsContent value="allStudents" className="space-y-6">
            <Card className="shadow-lg bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-8 h-8 text-blue-600" />
                  <div>
                    <h3 className="text-blue-900">School-Wide Students</h3>
                    <p className="text-blue-700">View and search all students across the school</p>
                  </div>
                </div>

                {/* Class Filter */}
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-slate-700">Filter by Class:</label>
                  <Button
                    size="sm"
                    variant={selectedClass === 'all' ? 'default' : 'outline'}
                    onClick={() => setSelectedClass('all')}
                  >
                    All Classes
                  </Button>
                  {uniqueClasses.map((cls) => (
                    <Button
                      key={cls}
                      size="sm"
                      variant={selectedClass === cls ? 'default' : 'outline'}
                      onClick={() => setSelectedClass(cls)}
                    >
                      {cls}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Search Bar */}
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <SearchSortBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedClass="all"
                  onClassChange={() => {}}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  showExport={true}
                  hideClassFilter={true}
                />
              </CardContent>
            </Card>

            {/* View Mode Toggle */}
            <div className="flex items-center justify-between">
              <p className="text-slate-600">
                Showing {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
                {selectedClass !== 'all' && ` in class ${selectedClass}`}
              </p>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'table' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('table')}
                  className="gap-2"
                >
                  <List className="w-4 h-4" />
                  <span className="hidden sm:inline">Table</span>
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="gap-2"
                >
                  <Grid3x3 className="w-4 h-4" />
                  <span className="hidden sm:inline">Cards</span>
                </Button>
              </div>
            </div>

            <StudentListView students={filteredStudents} viewMode={viewMode} />
          </TabsContent>

          {/* Edit Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                <CardTitle className="text-slate-800">Parent Edit Requests</CardTitle>
                <CardDescription>Review and approve changes requested by parents</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {editRequests.length > 0 ? (
                  <div className="space-y-4">
                    {editRequests.map((request) => (
                      <Card key={request.id} className="shadow-md border-2 border-orange-200">
                        <CardContent className="pt-6">
                          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <AlertCircle className="w-5 h-5 text-orange-600" />
                                <div>
                                  <p className="text-slate-900">{request.studentName} - Roll {request.rollNo}</p>
                                  <p className="text-slate-600">Class {request.class}-{request.div}</p>
                                </div>
                              </div>
                              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                <p className="text-slate-700 mb-2">Field: <strong>{request.field}</strong></p>
                                <p className="text-slate-600">Current: <span className="line-through">{request.oldValue}</span></p>
                                <p className="text-slate-900 mt-1">Requested: <span className="text-green-700 font-medium">{request.newValue}</span></p>
                                {request.reason && (
                                  <p className="text-slate-600 mt-2 italic">Reason: {request.reason}</p>
                                )}
                              </div>
                              <p className="text-slate-500 mt-2">Requested by {request.requestedBy} • {request.time}</p>
                            </div>
                            <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                              <Button className="flex-1 sm:flex-none gap-2 bg-gradient-to-r from-green-600 to-green-700">
                                <CheckCircle className="w-4 h-4" />
                                Approve
                              </Button>
                              <Button variant="outline" className="flex-1 sm:flex-none gap-2 border-red-300 text-red-700 hover:bg-red-50">
                                <X className="w-4 h-4" />
                                Reject
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600">No pending requests</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Student List View Component
function StudentListView({ students, viewMode }: { students: Student[]; viewMode: 'grid' | 'table' }) {
  if (viewMode === 'table') {
    return (
      <Card className="shadow-lg">
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th className="text-left p-3 text-slate-700">Status</th>
                  <th className="text-left p-3 text-slate-700">Roll</th>
                  <th className="text-left p-3 text-slate-700">Name</th>
                  <th className="text-left p-3 text-slate-700">Class</th>
                  <th className="text-left p-3 text-slate-700">Adm No</th>
                  <th className="text-left p-3 text-slate-700">Father</th>
                  <th className="text-left p-3 text-slate-700">Photo</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr 
                    key={student.id} 
                    className={`border-b hover:bg-slate-50 ${student.hasIncompleteData ? 'bg-red-50/50' : ''}`}
                  >
                    <td className="p-3">
                      <div className={`w-3 h-3 rounded-full ${student.hasIncompleteData ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    </td>
                    <td className="p-3 text-slate-800">{student.rollNo}</td>
                    <td className="p-3 text-slate-800">{student.name}</td>
                    <td className="p-3 text-slate-800">{student.class}-{student.div}</td>
                    <td className="p-3 text-slate-800">{student.admNo}</td>
                    <td className="p-3 text-slate-800">{student.fatherName}</td>
                    <td className="p-3">
                      <Badge variant={student.photo ? 'default' : 'destructive'}>
                        {student.photo ? '✓' : '✗'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {students.map((student) => (
        <Card 
          key={student.id} 
          className={`shadow-lg hover:shadow-xl transition-shadow ${student.hasIncompleteData ? 'border-2 border-red-300' : ''}`}
        >
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-3 text-white text-center rounded-t-lg">
            <p>Class {student.class}-{student.div}</p>
          </div>
          <CardContent className="pt-4 space-y-3">
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-slate-200 rounded-lg flex items-center justify-center border-2 border-slate-300">
                {student.photo ? (
                  <Users className="w-12 h-12 text-slate-400" />
                ) : (
                  <AlertCircle className="w-12 h-12 text-orange-400" />
                )}
              </div>
            </div>
            <div className="text-center space-y-1">
              <p className="text-slate-900">{student.name}</p>
              <p className="text-slate-600">Roll: {student.rollNo}</p>
              <p className="text-slate-600">Adm: {student.admNo}</p>
              <Badge variant={student.hasIncompleteData ? 'destructive' : 'default'}>
                {student.status}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
