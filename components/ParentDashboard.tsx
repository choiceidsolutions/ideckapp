import { useState, useEffect } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  LogOut, Users, Edit, Eye, Upload, CheckCircle, AlertCircle, Send, Plus, Search, Grid3x3, List
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import logo from 'figma:asset/e48fdac73cf1a2e01ed67e68cdca68e17e2b2e69.png';
import StudentSuggestionModal from './StudentSuggestionModal';
import StudentSearchModal from './StudentSearchModal';
import PhotoCropReference from './PhotoCropReference';
import DataPreviewModal from './DataPreviewModal';

interface ParentDashboardProps {
  user: User;
  onLogout: () => void;
}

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
  bloodGroup?: string;
  dob?: string;
  address?: string;
  emergency?: string;
  status: string;
  photo: boolean;
  hasIncompleteData?: boolean;
  hasEditRequest?: boolean;
}

// Mock all students in school (simulating database)
const allSchoolStudents: Student[] = [
  { id: 1, admNo: 'ABC001', name: 'Raj Kumar', class: '5', div: 'B', rollNo: '12', fatherName: 'Suresh Kumar', motherName: 'Priya Kumar', phone: '9876543210', bloodGroup: 'O+', dob: '2015-05-15', status: 'Complete', photo: true },
  { id: 2, admNo: 'ABC002', name: 'Priya Sharma', class: '5', div: 'B', rollNo: '15', fatherName: 'Amit Sharma', motherName: 'Meera Sharma', phone: '9876543211', bloodGroup: 'A+', status: 'Complete', photo: true },
  { id: 3, admNo: 'ABC003', name: 'Arjun Patel', class: '10', div: 'A', rollNo: '08', fatherName: 'Rakesh Patel', motherName: 'Sonia Patel', phone: '9876543212', bloodGroup: 'B+', status: 'Incomplete', photo: false, hasIncompleteData: true },
  { id: 5, admNo: 'ABC005', name: 'Aarav Sharma', class: '5', div: 'B', rollNo: '12', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', phone: '9876543210', bloodGroup: 'O+', dob: '2015-05-15', address: '123, Park Street, Mumbai', emergency: '9876543299', status: 'Complete', photo: true },
  { id: 6, admNo: 'ABC006', name: 'Ananya Sharma', class: '2', div: 'A', rollNo: '08', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', phone: '9876543210', bloodGroup: 'O+', dob: '2018-08-20', address: '123, Park Street, Mumbai', emergency: '9876543299', status: 'Incomplete', photo: false, hasIncompleteData: true },
  { id: 7, admNo: 'ABC007', name: 'Rohan Mishra', class: '7', div: 'B', rollNo: '18', fatherName: 'Anil Mishra', motherName: 'Sunita Mishra', phone: '9876543214', status: 'Incomplete', photo: true, hasIncompleteData: true },
];

const editRequestHistory = [
  { 
    id: 1, 
    childName: 'Aarav Sharma', 
    field: 'Phone Number', 
    oldValue: '9876543210', 
    newValue: '9876543299', 
    status: 'Approved', 
    requestDate: '2024-11-20',
    approvedBy: 'Class Teacher',
  },
];

export default function ParentDashboard({ user, onLogout }: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [myStudents, setMyStudents] = useState<Student[]>([]);
  const [showSuggestionModal, setShowSuggestionModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showAddNewForm, setShowAddNewForm] = useState(false);
  const [showPhotoGuide, setShowPhotoGuide] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');

  // Simulate first-time login detection
  useEffect(() => {
    // Check if user has logged in before (in real app, check localStorage or backend)
    const hasLoggedInBefore = localStorage.getItem(`parent_${user.username}_loggedIn`);
    
    if (!hasLoggedInBefore) {
      // First time user - find students with matching phone
      const parentPhone = '9876543210'; // In real app, get from user object
      const matchingStudents = allSchoolStudents.filter(s => s.phone === parentPhone);
      
      if (matchingStudents.length > 0) {
        setShowSuggestionModal(true);
      }
      
      localStorage.setItem(`parent_${user.username}_loggedIn`, 'true');
      setIsFirstTimeUser(true);
    } else {
      // Load previously saved students
      const savedStudents = localStorage.getItem(`parent_${user.username}_students`);
      if (savedStudents) {
        setMyStudents(JSON.parse(savedStudents));
      }
      setIsFirstTimeUser(false);
    }
  }, [user.username]);

  const handleAcceptSuggestions = (students: Student[]) => {
    setMyStudents([...myStudents, ...students]);
    localStorage.setItem(`parent_${user.username}_students`, JSON.stringify([...myStudents, ...students]));
    setShowSuggestionModal(false);
  };

  const handleIgnoreSuggestions = () => {
    setShowSuggestionModal(false);
  };

  const handleAddStudentFromSearch = (student: Student) => {
    if (!myStudents.find(s => s.id === student.id)) {
      const updatedStudents = [...myStudents, student];
      setMyStudents(updatedStudents);
      localStorage.setItem(`parent_${user.username}_students`, JSON.stringify(updatedStudents));
    }
  };

  const handleRequestEdit = (student: Student) => {
    setSelectedStudent(student);
    setEditMode(true);
  };

  // Get suggested students (matching phone number)
  const suggestedStudents = allSchoolStudents.filter(s => s.phone === '9876543210');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-slate-50">
      {/* Student Suggestion Modal (First Time) */}
      {showSuggestionModal && (
        <StudentSuggestionModal
          suggestedStudents={suggestedStudents}
          onAccept={handleAcceptSuggestions}
          onIgnore={handleIgnoreSuggestions}
        />
      )}

      {/* Student Search Modal */}
      {showSearchModal && (
        <StudentSearchModal
          onClose={() => setShowSearchModal(false)}
          onAddStudent={handleAddStudentFromSearch}
          onRequestEdit={handleRequestEdit}
        />
      )}

      {/* Mobile-First Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="iDeck" className="h-10" />
              <div>
                <h2 className="text-slate-800">Parent Portal</h2>
                <p className="text-slate-600">{user.institutionName}</p>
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
          <TabsList className="grid w-full grid-cols-2 gap-2 h-auto bg-white p-2 rounded-xl shadow-lg border border-slate-200">
            <TabsTrigger value="dashboard" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-600 data-[state=active]:to-pink-700 data-[state=active]:text-white">
              <Users className="w-4 h-4" />
              My Dashboard
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-600 data-[state=active]:to-pink-700 data-[state=active]:text-white">
              <Eye className="w-4 h-4" />
              Edit History
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Welcome Banner */}
            <Card className="shadow-lg bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 border-pink-200">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-xl shadow-lg">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-pink-900">Welcome, Parent!</h2>
                      <p className="text-slate-600">
                        {myStudents.length > 0 
                          ? `You have ${myStudents.length} student${myStudents.length > 1 ? 's' : ''} in your dashboard`
                          : 'Add your children to get started'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <Button 
                      onClick={() => setShowSearchModal(true)} 
                      className="gap-2 bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg w-full sm:w-auto"
                    >
                      <Search className="w-4 h-4" />
                      Search Students
                    </Button>
                    <Button 
                      onClick={() => setShowAddNewForm(true)} 
                      className="gap-2 bg-gradient-to-r from-pink-600 to-pink-700 shadow-lg w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Child
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            {myStudents.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <CardContent className="pt-6">
                    <p className="text-blue-600 mb-1">Total Children</p>
                    <p className="text-blue-900">{myStudents.length}</p>
                  </CardContent>
                </Card>
                <Card className="shadow-lg bg-gradient-to-br from-green-50 to-green-100">
                  <CardContent className="pt-6">
                    <p className="text-green-600 mb-1">Complete</p>
                    <p className="text-green-900">{myStudents.filter(s => !s.hasIncompleteData).length}</p>
                  </CardContent>
                </Card>
                <Card className="shadow-lg bg-gradient-to-br from-red-50 to-red-100">
                  <CardContent className="pt-6">
                    <p className="text-red-600 mb-1">Incomplete</p>
                    <p className="text-red-900">{myStudents.filter(s => s.hasIncompleteData).length}</p>
                  </CardContent>
                </Card>
                <Card className="shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
                  <CardContent className="pt-6">
                    <p className="text-orange-600 mb-1">Photos Missing</p>
                    <p className="text-orange-900">{myStudents.filter(s => !s.photo).length}</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* View Mode Toggle */}
            {myStudents.length > 0 && (
              <div className="flex items-center justify-between">
                <h3 className="text-slate-800">My Children</h3>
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
            )}

            {/* Add New Child Form */}
            {showAddNewForm && (
              <Card className="shadow-xl border-2 border-pink-500">
                <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50 border-b">
                  <CardTitle className="text-slate-800">Add New Child Information</CardTitle>
                  <CardDescription>Enter your child's details for ID card creation</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input placeholder="Admission Number *" className="border-slate-300" required />
                    <Input placeholder="Student Name *" className="border-slate-300" required />
                    <Input placeholder="Class *" className="border-slate-300" required />
                    <Input placeholder="Division *" className="border-slate-300" required />
                    <Input placeholder="Roll Number *" className="border-slate-300" required />
                    <Input type="date" placeholder="Date of Birth *" className="border-slate-300" required />
                    <Input placeholder="Father's Name *" className="border-slate-300" required />
                    <Input placeholder="Mother's Name *" className="border-slate-300" required />
                    <Input placeholder="Phone Number *" className="border-slate-300" required />
                    <Input placeholder="Blood Group" className="border-slate-300" />
                    <Input placeholder="Emergency Contact" className="border-slate-300 sm:col-span-2" />
                    <Textarea placeholder="Complete Address" className="border-slate-300 sm:col-span-2" rows={2} />
                  </div>

                  {/* Photo Upload Section */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-slate-700">Student Photo *</label>
                      <Button 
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
                      <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-pink-500 cursor-pointer transition-colors">
                        <Upload className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                        <p className="text-slate-600">Upload photo (will be cropped to passport size)</p>
                        <p className="text-slate-500 mt-1">Max 5MB • JPG, PNG</p>
                        <Button variant="link" onClick={() => setShowPhotoGuide(true)} className="mt-2">
                          View cropping guidelines
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button className="flex-1 gap-2 bg-gradient-to-r from-pink-600 to-pink-700">
                      <CheckCircle className="w-4 h-4" />
                      Submit Data
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setShowAddNewForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* My Students - Table View */}
            {!showAddNewForm && viewMode === 'table' && myStudents.length > 0 && (
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-slate-50">
                          <th className="text-left p-3 text-slate-700">Status</th>
                          <th className="text-left p-3 text-slate-700">Name</th>
                          <th className="text-left p-3 text-slate-700">Class</th>
                          <th className="text-left p-3 text-slate-700">Adm No</th>
                          <th className="text-left p-3 text-slate-700">Roll</th>
                          <th className="text-left p-3 text-slate-700">Photo</th>
                          <th className="text-left p-3 text-slate-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myStudents.map((student) => (
                          <tr 
                            key={student.id} 
                            className={`border-b hover:bg-slate-50 ${student.hasIncompleteData ? 'bg-red-50/50' : ''}`}
                          >
                            <td className="p-3">
                              <div className={`w-3 h-3 rounded-full ${student.hasIncompleteData ? 'bg-red-500' : 'bg-green-500'}`}></div>
                            </td>
                            <td className="p-3 text-slate-800">{student.name}</td>
                            <td className="p-3 text-slate-800">{student.class}-{student.div}</td>
                            <td className="p-3 text-slate-800">{student.admNo}</td>
                            <td className="p-3 text-slate-800">{student.rollNo}</td>
                            <td className="p-3">
                              <Badge variant={student.photo ? 'default' : 'destructive'}>
                                {student.photo ? '✓' : '✗'}
                              </Badge>
                            </td>
                            <td className="p-3">
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => setSelectedStudent(student)}>
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => handleRequestEdit(student)}>
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* My Students - Card View */}
            {!showAddNewForm && viewMode === 'grid' && myStudents.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {myStudents.map((student) => (
                  <Card 
                    key={student.id} 
                    className={`shadow-lg hover:shadow-xl transition-shadow ${student.hasIncompleteData ? 'border-2 border-red-300' : ''}`}
                  >
                    <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-3 text-white text-center rounded-t-lg">
                      <p>{user.institutionName}</p>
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
                        <p className="text-slate-600">Class: {student.class}-{student.div}</p>
                        <p className="text-slate-600">Adm: {student.admNo}</p>
                        <Badge variant={student.hasIncompleteData ? 'destructive' : 'default'}>
                          {student.status}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 gap-2" onClick={() => setSelectedStudent(student)}>
                          <Eye className="w-3 h-3" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 gap-2" onClick={() => handleRequestEdit(student)}>
                          <Edit className="w-3 h-3" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!showAddNewForm && myStudents.length === 0 && (
              <Card className="shadow-lg">
                <CardContent className="py-16">
                  <div className="text-center">
                    <Users className="w-20 h-20 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-slate-800 mb-2">No Students Added Yet</h3>
                    <p className="text-slate-600 mb-6">Add your children to view and manage their ID card information</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                      <Button 
                        onClick={() => setShowSearchModal(true)} 
                        variant="outline"
                        className="gap-2"
                      >
                        <Search className="w-4 h-4" />
                        Search Existing Students
                      </Button>
                      <Button 
                        onClick={() => setShowAddNewForm(true)} 
                        className="gap-2 bg-gradient-to-r from-pink-600 to-pink-700"
                      >
                        <Plus className="w-4 h-4" />
                        Add New Child
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Edit History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-pink-50 border-b">
                <CardTitle className="text-slate-800">Edit Request History</CardTitle>
                <CardDescription>Track status of your information update requests</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {editRequestHistory.length > 0 ? (
                  <div className="space-y-3">
                    {editRequestHistory.map((request) => (
                      <div key={request.id} className="border rounded-xl p-4 bg-slate-50 shadow-sm">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="text-slate-900">{request.childName}</p>
                            <p className="text-slate-600">Requested on {request.requestDate}</p>
                          </div>
                          <Badge variant={
                            request.status === 'Approved' ? 'default' : 
                            request.status === 'Rejected' ? 'destructive' : 
                            'secondary'
                          }>
                            {request.status}
                          </Badge>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-slate-200">
                          <p className="text-slate-700 mb-1">Field: {request.field}</p>
                          <p className="text-slate-600">Old: <span className="line-through">{request.oldValue}</span></p>
                          <p className="text-slate-900">New: <span className="text-green-700">{request.newValue}</span></p>
                          {request.status === 'Approved' && (
                            <p className="text-slate-600 mt-2">Approved by: {request.approvedBy}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Eye className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600">No edit requests yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Student Detail View Modal */}
      {selectedStudent && !editMode && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50 border-b sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-800">{selectedStudent.name}</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setSelectedStudent(null)}>
                  <AlertCircle className="w-5 h-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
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
                  <label className="text-slate-600">Date of Birth</label>
                  <p className="text-slate-900">{selectedStudent.dob || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-slate-600">Father's Name</label>
                  <p className="text-slate-900">{selectedStudent.fatherName}</p>
                </div>
                <div>
                  <label className="text-slate-600">Mother's Name</label>
                  <p className="text-slate-900">{selectedStudent.motherName}</p>
                </div>
                <div>
                  <label className="text-slate-600">Blood Group</label>
                  <p className="text-slate-900">{selectedStudent.bloodGroup || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-slate-600">Phone</label>
                  <p className="text-slate-900">{selectedStudent.phone}</p>
                </div>
                {selectedStudent.address && (
                  <div className="col-span-2">
                    <label className="text-slate-600">Address</label>
                    <p className="text-slate-900">{selectedStudent.address}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-3 pt-4 border-t">
                <Button className="flex-1 gap-2 bg-gradient-to-r from-pink-600 to-pink-700" onClick={() => { setEditMode(true); }}>
                  <Edit className="w-4 h-4" />
                  Request Edit
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => setSelectedStudent(null)}>
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit Request Modal */}
      {editMode && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50 border-b">
              <CardTitle className="text-slate-800">Request Information Update</CardTitle>
              <CardDescription>
                Submit a request to update {selectedStudent.name}'s information
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <label className="text-slate-700 mb-2 block">Select Field to Update</label>
                <select className="w-full border border-slate-300 rounded-lg p-2">
                  <option>Phone Number</option>
                  <option>Emergency Contact</option>
                  <option>Address</option>
                  <option>Blood Group</option>
                  <option>Father's Name</option>
                  <option>Mother's Name</option>
                </select>
              </div>

              <div>
                <label className="text-slate-700 mb-2 block">Current Value</label>
                <Input disabled value={selectedStudent.phone} className="bg-slate-100" />
              </div>

              <div>
                <label className="text-slate-700 mb-2 block">New Value</label>
                <Input placeholder="Enter new value" className="border-slate-300" />
              </div>

              <div>
                <label className="text-slate-700 mb-2 block">Reason for Change</label>
                <Textarea placeholder="Please explain why this change is needed..." rows={3} className="border-slate-300" />
              </div>

              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                <p className="text-blue-900 text-sm">
                  Your request will be sent to the class teacher for approval. You'll be notified once it's reviewed.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1 gap-2 bg-gradient-to-r from-pink-600 to-pink-700">
                  <Send className="w-4 h-4" />
                  Submit Request
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => {
                    setEditMode(false);
                    setSelectedStudent(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}