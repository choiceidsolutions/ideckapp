import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  LogOut, BarChart3, Database, FileText, Settings, 
  Upload, UserPlus, Users, AlertCircle, CheckCircle, Eye, Edit, Grid3x3, List
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import logo from 'figma:asset/e48fdac73cf1a2e01ed67e68cdca68e17e2b2e69.png';
import SearchSortBar from './SearchSortBar';
import QuestionBuilder from './QuestionBuilder';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const schoolData = {
  name: 'ABC School',
  address: '123 Education Street, Mumbai, Maharashtra - 400001',
  totalStudents: 850,
  cardsRequired: 820,
  dataSubmitted: 645,
  remaining: 175,
};

const divisionData = [
  { class: '1', division: 'A', total: 40, required: 38, submitted: 35, remaining: 3 },
  { class: '1', division: 'B', total: 42, required: 40, submitted: 32, remaining: 8 },
  { class: '2', division: 'A', total: 45, required: 44, submitted: 40, remaining: 4 },
  { class: '5', division: 'B', total: 48, required: 47, submitted: 47, remaining: 0 },
  { class: '10', division: 'A', total: 52, required: 50, submitted: 48, remaining: 2 },
];

const errorData = [
  { type: 'Incomplete', count: 23, description: 'Missing required fields' },
  { type: 'Duplicate Admission No', count: 5, description: 'Same admission number found' },
  { type: 'Duplicate Student', count: 3, description: 'Name + DOB + Father name match' },
  { type: 'Photo Missing', count: 18, description: 'Student photo not uploaded' },
];

const studentData = [
  { 
    id: 1, admNo: 'ABC001', name: 'Raj Kumar', class: '5', div: 'B', rollNo: '12',
    dob: '2015-05-15', fatherName: 'Suresh Kumar', motherName: 'Priya Kumar',
    phone: '9876543210', bloodGroup: 'O+', status: 'Complete', photo: true
  },
  { 
    id: 2, admNo: 'ABC002', name: 'Priya Sharma', class: '5', div: 'B', rollNo: '15',
    dob: '2015-03-22', fatherName: 'Amit Sharma', motherName: 'Meera Sharma',
    phone: '9876543211', bloodGroup: 'A+', status: 'Complete', photo: true
  },
  { 
    id: 3, admNo: 'ABC003', name: 'Arjun Patel', class: '10', div: 'A', rollNo: '08',
    dob: '2010-08-10', fatherName: 'Rakesh Patel', motherName: 'Sonia Patel',
    phone: '9876543212', bloodGroup: 'B+', status: 'Incomplete', photo: false
  },
];

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={logo} alt="iDeck" className="h-10 sm:h-12" />
              <div>
                <h1 className="text-slate-800">Admin Dashboard</h1>
                <p className="text-slate-600">{schoolData.name}</p>
                <p className="text-slate-500 hidden sm:block">{schoolData.address}</p>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout} className="gap-2 border-slate-300">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 gap-2 h-auto bg-white p-2 rounded-xl shadow-lg border border-slate-200">
            <TabsTrigger value="dashboard" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="students" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <Database className="w-4 h-4" />
              <span className="hidden sm:inline">Students</span>
            </TabsTrigger>
            <TabsTrigger value="template" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Template</span>
            </TabsTrigger>
            <TabsTrigger value="questions" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Questions</span>
            </TabsTrigger>
            <TabsTrigger value="access" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
            <TabsTrigger value="entry" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-green-700 data-[state=active]:text-white">
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Entry</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* School-wide Report */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">School-wide Report</CardTitle>
                <CardDescription>Overall data collection progress</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl shadow-sm">
                    <p className="text-blue-600 mb-1">Total Students</p>
                    <p className="text-blue-900">{schoolData.totalStudents}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl shadow-sm">
                    <p className="text-green-600 mb-1">Cards Required</p>
                    <p className="text-green-900">{schoolData.cardsRequired}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl shadow-sm">
                    <p className="text-purple-600 mb-1">Data Submitted</p>
                    <p className="text-purple-900">{schoolData.dataSubmitted}</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl shadow-sm">
                    <p className="text-orange-600 mb-1">Remaining</p>
                    <p className="text-orange-900">{schoolData.remaining}</p>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-700">Progress</span>
                    <span className="text-slate-900">{Math.round((schoolData.dataSubmitted / schoolData.cardsRequired) * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 shadow-inner">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all shadow-sm"
                      style={{ width: `${(schoolData.dataSubmitted / schoolData.cardsRequired) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Division-wise Report */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">Division-wise Report</CardTitle>
                <CardDescription>Class and division level progress</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-slate-50">
                        <th className="text-left p-3 text-slate-700">Class</th>
                        <th className="text-left p-3 text-slate-700">Division</th>
                        <th className="text-right p-3 text-slate-700">Total</th>
                        <th className="text-right p-3 text-slate-700">Required</th>
                        <th className="text-right p-3 text-slate-700">Submitted</th>
                        <th className="text-right p-3 text-slate-700">Remaining</th>
                        <th className="text-right p-3 text-slate-700">Progress</th>
                      </tr>
                    </thead>
                    <tbody>
                      {divisionData.map((div, idx) => (
                        <tr key={idx} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-slate-800">{div.class}</td>
                          <td className="p-3 text-slate-800">{div.division}</td>
                          <td className="text-right p-3 text-slate-800">{div.total}</td>
                          <td className="text-right p-3 text-slate-800">{div.required}</td>
                          <td className="text-right p-3 text-slate-800">{div.submitted}</td>
                          <td className="text-right p-3 text-slate-800">{div.remaining}</td>
                          <td className="text-right p-3">
                            <Badge variant={div.remaining === 0 ? 'default' : 'secondary'}>
                              {Math.round((div.submitted / div.required) * 100)}%
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Error Report */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 border-b border-orange-200">
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Error Report
                </CardTitle>
                <CardDescription>Data quality and validation issues</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {errorData.map((error, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border border-orange-200 shadow-sm">
                      <div>
                        <p className="text-orange-900">{error.type}</p>
                        <p className="text-orange-600">{error.description}</p>
                      </div>
                      <Badge variant="destructive" className="text-lg px-3 py-1">{error.count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Data Tab */}
          <TabsContent value="students" className="space-y-6">
            {/* View Toggle */}
            <div className="flex items-center justify-between">
              <h3 className="text-slate-800">Student Records</h3>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'table' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('table')}
                  className="gap-2"
                >
                  <List className="w-4 h-4" />
                  Excel View
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="gap-2"
                >
                  <Grid3x3 className="w-4 h-4" />
                  Card View
                </Button>
              </div>
            </div>

            {/* Search & Sort */}
            <SearchSortBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedClass={selectedClass}
              onClassChange={setSelectedClass}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {/* Excel View */}
            {viewMode === 'table' && (
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-slate-50">
                          <th className="text-left p-3 text-slate-700">Adm No</th>
                          <th className="text-left p-3 text-slate-700">Name</th>
                          <th className="text-left p-3 text-slate-700">Class</th>
                          <th className="text-left p-3 text-slate-700">Roll</th>
                          <th className="text-left p-3 text-slate-700">Father</th>
                          <th className="text-left p-3 text-slate-700">Phone</th>
                          <th className="text-left p-3 text-slate-700">Status</th>
                          <th className="text-left p-3 text-slate-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {studentData.map((student) => (
                          <tr key={student.id} className="border-b hover:bg-slate-50">
                            <td className="p-3 text-slate-800">{student.admNo}</td>
                            <td className="p-3 text-slate-800">{student.name}</td>
                            <td className="p-3 text-slate-800">{student.class}-{student.div}</td>
                            <td className="p-3 text-slate-800">{student.rollNo}</td>
                            <td className="p-3 text-slate-800">{student.fatherName}</td>
                            <td className="p-3 text-slate-800">{student.phone}</td>
                            <td className="p-3">
                              <Badge variant={student.status === 'Complete' ? 'default' : 'secondary'}>
                                {student.status}
                              </Badge>
                            </td>
                            <td className="p-3">
                              <div className="flex gap-2">
                                <Button size="sm" variant="ghost">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="ghost">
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

            {/* Card View */}
            {viewMode === 'grid' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {studentData.map((student) => (
                  <Card key={student.id} className="shadow-lg hover:shadow-xl transition-shadow">
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-3 text-white text-center rounded-t-lg">
                      <p>{schoolData.name}</p>
                    </div>
                    <CardContent className="pt-4 space-y-3">
                      <div className="flex justify-center">
                        <div className="w-24 h-24 bg-slate-200 rounded-lg flex items-center justify-center">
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
                        <Badge variant={student.status === 'Complete' ? 'default' : 'secondary'}>
                          {student.status}
                        </Badge>
                      </div>
                      <Button size="sm" variant="outline" className="w-full mt-2 gap-2">
                        <Edit className="w-3 h-3" />
                        Edit
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Template Tab */}
          <TabsContent value="template" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">Form Template Setup</CardTitle>
                <CardDescription>Select and configure ID card templates</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Use Existing Template */}
                <div>
                  <h3 className="text-slate-800 mb-3">Select Template</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="border-2 border-slate-200 rounded-xl p-4 hover:border-green-500 cursor-pointer transition-colors">
                      <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 rounded-lg mb-3 flex items-center justify-center">
                        <FileText className="w-12 h-12 text-green-600" />
                      </div>
                      <p className="text-slate-900">Student ID - Front Only</p>
                      <p className="text-slate-600">Basic information</p>
                    </div>
                    <div className="border-2 border-slate-200 rounded-xl p-4 hover:border-green-500 cursor-pointer transition-colors">
                      <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
                        <FileText className="w-12 h-12 text-purple-600" />
                      </div>
                      <p className="text-slate-900">Student ID - Front & Back</p>
                      <p className="text-slate-600">Detailed information</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions">
            <QuestionBuilder />
          </TabsContent>

          {/* Access Control Tab */}
          <TabsContent value="access" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">School Details</CardTitle>
                <CardDescription>Configure school information</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-700 mb-2 block">School Name</label>
                    <Input defaultValue={schoolData.name} className="border-slate-300" />
                  </div>
                  <div>
                    <label className="text-slate-700 mb-2 block">Total Students</label>
                    <Input type="number" defaultValue={schoolData.totalStudents} className="border-slate-300" />
                  </div>
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Address</label>
                  <Input defaultValue={schoolData.address} className="border-slate-300" />
                </div>
                <Button className="bg-gradient-to-r from-green-600 to-green-700">Save Details</Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">ID Card Design Assets</CardTitle>
                <CardDescription>Upload school logo and principal signature</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-700 mb-2 block">School Logo</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-green-500 cursor-pointer transition-colors">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-600">Upload Logo</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-700 mb-2 block">Principal Signature</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-green-500 cursor-pointer transition-colors">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-600">Upload Signature</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">Approvals & Timeline</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                  <p className="text-blue-900 mb-2">Pending Edit Requests: 3</p>
                  <Button size="sm" variant="outline">View Requests</Button>
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Data Collection Deadline</label>
                  <Input type="date" className="border-slate-300" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Entry Tab */}
          <TabsContent value="entry" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">Bulk Data Import</CardTitle>
                <CardDescription>Upload Excel, CSV, or ODS files</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:border-green-500 cursor-pointer transition-colors">
                  <Upload className="w-16 h-16 text-slate-400 mx-auto mb-3" />
                  <p className="text-slate-900 mb-1">Drop your file here or click to browse</p>
                  <p className="text-slate-600 mb-4">Supported: .xlsx, .xls, .csv, .ods</p>
                  <Button className="bg-gradient-to-r from-green-600 to-green-700">Choose File</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">Single Student Entry</CardTitle>
                <CardDescription>Add individual student record</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="Admission Number" className="border-slate-300" />
                  <Input placeholder="Student Name" className="border-slate-300" />
                  <Input placeholder="Class" className="border-slate-300" />
                  <Input placeholder="Division" className="border-slate-300" />
                  <Input placeholder="Roll Number" className="border-slate-300" />
                  <Input type="date" placeholder="Date of Birth" className="border-slate-300" />
                  <Input placeholder="Father's Name" className="border-slate-300" />
                  <Input placeholder="Mother's Name" className="border-slate-300" />
                  <Input placeholder="Phone Number" className="border-slate-300" />
                  <Input placeholder="Blood Group" className="border-slate-300" />
                </div>
                <div className="mt-4">
                  <label className="text-slate-700 mb-2 block">Student Photo</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-green-500 cursor-pointer transition-colors">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-600">Upload and crop photo</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button className="bg-gradient-to-r from-green-600 to-green-700 gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Submit & Verify
                  </Button>
                  <Button variant="outline">Reset Form</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-green-50 border-b">
                <CardTitle className="text-slate-800">Staff Data Entry</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <Select>
                  <SelectTrigger className="border-slate-300">
                    <SelectValue placeholder="Select Staff Template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="teaching">Teaching Staff</SelectItem>
                    <SelectItem value="non-teaching">Non-Teaching Staff</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="mt-4 bg-gradient-to-r from-green-600 to-green-700">Start Staff Entry</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
