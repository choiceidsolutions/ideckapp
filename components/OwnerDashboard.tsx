import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  LogOut, Building2, TrendingUp, DollarSign, Users, 
  FileText, BarChart3, School, AlertCircle, ArrowLeft,
  Eye, Grid3x3, List, Download
} from 'lucide-react';
import { Badge } from './ui/badge';
import logo from 'figma:asset/e48fdac73cf1a2e01ed67e68cdca68e17e2b2e69.png';
import SearchSortBar from './SearchSortBar';
import QuestionBuilder from './QuestionBuilder';

interface OwnerDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const companyStats = {
  totalInstitutions: 47,
  activeProjects: 35,
  totalStudents: 38450,
  totalRevenue: 2847500,
  pendingPayments: 345000,
  completedOrders: 28,
};

const institutionData = [
  { id: 1, name: 'ABC School', group: 'ABC Group', students: 850, progress: 78, status: 'Active', payment: 'Paid', location: 'Mumbai' },
  { id: 2, name: 'XYZ International', group: 'Independent', students: 1250, progress: 92, status: 'Active', payment: 'Paid', location: 'Delhi' },
  { id: 3, name: 'Delhi Public School', group: 'DPS Group', students: 2100, progress: 45, status: 'Active', payment: 'Pending', location: 'Delhi' },
  { id: 4, name: 'Ryan International', group: 'Ryan Group', students: 1800, progress: 100, status: 'Completed', payment: 'Paid', location: 'Pune' },
  { id: 5, name: 'Mount Carmel School', group: 'Independent', students: 680, progress: 25, status: 'Active', payment: 'Paid', location: 'Bangalore' },
];

const schoolStudentData = [
  { id: 1, admNo: 'ABC001', name: 'Raj Kumar', class: '5', div: 'B', rollNo: '12', fatherName: 'Suresh Kumar', phone: '9876543210', status: 'Complete', photo: true },
  { id: 2, admNo: 'ABC002', name: 'Priya Sharma', class: '5', div: 'B', rollNo: '15', fatherName: 'Amit Sharma', phone: '9876543211', status: 'Complete', photo: true },
  { id: 3, admNo: 'ABC003', name: 'Arjun Patel', class: '10', div: 'A', rollNo: '08', fatherName: 'Rakesh Patel', phone: '9876543212', status: 'Incomplete', photo: false },
  { id: 4, admNo: 'ABC004', name: 'Sneha Verma', class: '8', div: 'C', rollNo: '22', fatherName: 'Vijay Verma', phone: '9876543213', status: 'Complete', photo: true },
];

const billingData = [
  { id: 1, institution: 'ABC School', amount: 42500, status: 'Paid', date: '2024-11-20', cards: 850 },
  { id: 2, institution: 'XYZ International', amount: 62500, status: 'Paid', date: '2024-11-18', cards: 1250 },
  { id: 3, institution: 'Delhi Public School', amount: 105000, status: 'Pending', date: '2024-11-25', cards: 2100 },
  { id: 4, institution: 'Ryan International', amount: 90000, status: 'Paid', date: '2024-11-15', cards: 1800 },
];

export default function OwnerDashboard({ user, onLogout }: OwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSchool, setSelectedSchool] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  if (selectedSchool) {
    const school = institutionData.find(s => s.id === selectedSchool);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => setSelectedSchool(null)} className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                <div>
                  <h2 className="text-slate-800">{school?.name}</h2>
                  <p className="text-slate-600">{school?.location} • {school?.students} students</p>
                </div>
              </div>
              <img src={logo} alt="iDeck" className="h-10" />
            </div>
          </div>
        </header>

        {/* School Detail Content */}
        <div className="container mx-auto px-4 py-6">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <p className="text-slate-600">Total Students</p>
                  <p className="text-slate-900">{school?.students}</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <p className="text-slate-600">Progress</p>
                  <p className="text-slate-900">{school?.progress}%</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <p className="text-slate-600">Status</p>
                  <Badge variant={school?.status === 'Completed' ? 'default' : 'secondary'}>{school?.status}</Badge>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <p className="text-slate-600">Payment</p>
                  <Badge variant={school?.payment === 'Paid' ? 'default' : 'destructive'}>{school?.payment}</Badge>
                </CardContent>
              </Card>
            </div>

            {/* View Toggle */}
            <div className="flex items-center justify-between">
              <h3 className="text-slate-800">Student Data</h3>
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
                          <th className="text-left p-3 text-slate-700">Father Name</th>
                          <th className="text-left p-3 text-slate-700">Phone</th>
                          <th className="text-left p-3 text-slate-700">Status</th>
                          <th className="text-left p-3 text-slate-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {schoolStudentData.map((student) => (
                          <tr key={student.id} className="border-b hover:bg-slate-50">
                            <td className="p-3 text-slate-800">{student.admNo}</td>
                            <td className="p-3 text-slate-800">{student.name}</td>
                            <td className="p-3 text-slate-800">{student.class}-{student.div}</td>
                            <td className="p-3 text-slate-800">{student.rollNo}</td>
                            <td className="p-3 text-slate-800">{student.fatherName}</td>
                            <td className="p-3 text-slate-800">{student.phone}</td>
                            <td className="p-3">
                              <Badge variant={student.status === 'Complete' ? 'default' : 'destructive'}>
                                {student.status}
                              </Badge>
                            </td>
                            <td className="p-3">
                              <Button size="sm" variant="ghost">
                                <Eye className="w-4 h-4" />
                              </Button>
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
                {schoolStudentData.map((student) => (
                  <Card key={student.id} className="shadow-lg hover:shadow-xl transition-shadow">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white text-center rounded-t-lg">
                      <p>{school?.name}</p>
                    </div>
                    <CardContent className="pt-4 space-y-3">
                      <div className="flex justify-center">
                        <div className="w-24 h-24 bg-slate-200 rounded-lg flex items-center justify-center">
                          <Users className="w-12 h-12 text-slate-400" />
                        </div>
                      </div>
                      <div className="text-center space-y-1">
                        <p className="text-slate-900">{student.name}</p>
                        <p className="text-slate-600">Class: {student.class}-{student.div}</p>
                        <p className="text-slate-600">Adm: {student.admNo}</p>
                        <Badge variant={student.status === 'Complete' ? 'default' : 'destructive'}>
                          {student.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={logo} alt="iDeck" className="h-12" />
              <div>
                <h1 className="text-slate-800">Owner Dashboard</h1>
                <p className="text-slate-600">Company-wide Overview</p>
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
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 gap-2 h-auto bg-white p-2 rounded-xl shadow-lg border border-slate-200">
            <TabsTrigger value="overview" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="institutions" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <Building2 className="w-4 h-4" />
              Schools
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <DollarSign className="w-4 h-4" />
              Billing
            </TabsTrigger>
            <TabsTrigger value="templates" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <FileText className="w-4 h-4" />
              Templates
            </TabsTrigger>
            <TabsTrigger value="questions" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <FileText className="w-4 h-4" />
              Questions
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <Card className="shadow-lg bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
                <CardContent className="pt-6">
                  <Building2 className="w-8 h-8 text-indigo-600 mb-2" />
                  <p className="text-indigo-600">Institutions</p>
                  <p className="text-indigo-900">{companyStats.totalInstitutions}</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="pt-6">
                  <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                  <p className="text-blue-600">Active Projects</p>
                  <p className="text-blue-900">{companyStats.activeProjects}</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="pt-6">
                  <Users className="w-8 h-8 text-green-600 mb-2" />
                  <p className="text-green-600">Total Students</p>
                  <p className="text-green-900">{companyStats.totalStudents.toLocaleString()}</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
                <CardContent className="pt-6">
                  <DollarSign className="w-8 h-8 text-emerald-600 mb-2" />
                  <p className="text-emerald-600">Revenue</p>
                  <p className="text-emerald-900">₹{(companyStats.totalRevenue / 100000).toFixed(1)}L</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <CardContent className="pt-6">
                  <AlertCircle className="w-8 h-8 text-orange-600 mb-2" />
                  <p className="text-orange-600">Pending</p>
                  <p className="text-orange-900">₹{(companyStats.pendingPayments / 100000).toFixed(1)}L</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
                <CardContent className="pt-6">
                  <School className="w-8 h-8 text-teal-600 mb-2" />
                  <p className="text-teal-600">Completed</p>
                  <p className="text-teal-900">{companyStats.completedOrders}</p>
                </CardContent>
              </Card>
            </div>

            {/* Institution Performance */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Institution Performance</CardTitle>
                <CardDescription>Data collection progress across all schools</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {institutionData.map((inst) => (
                    <div key={inst.id} className="space-y-2 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-slate-900">{inst.name}</p>
                          <p className="text-slate-600">{inst.location} • {inst.students} students</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant={inst.status === 'Completed' ? 'default' : 'secondary'}>
                            {inst.progress}%
                          </Badge>
                          <Button size="sm" onClick={() => setSelectedSchool(inst.id)} className="gap-2">
                            <Eye className="w-4 h-4" />
                            View
                          </Button>
                        </div>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all"
                          style={{ width: `${inst.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Institutions Tab */}
          <TabsContent value="institutions" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">All Institutions</CardTitle>
                <CardDescription>View and manage registered schools</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-slate-50">
                        <th className="text-left p-3 text-slate-700">Institution</th>
                        <th className="text-left p-3 text-slate-700">Location</th>
                        <th className="text-left p-3 text-slate-700">Group</th>
                        <th className="text-right p-3 text-slate-700">Students</th>
                        <th className="text-right p-3 text-slate-700">Progress</th>
                        <th className="text-left p-3 text-slate-700">Status</th>
                        <th className="text-left p-3 text-slate-700">Payment</th>
                        <th className="text-left p-3 text-slate-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {institutionData.map((inst) => (
                        <tr key={inst.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-slate-800">{inst.name}</td>
                          <td className="p-3 text-slate-600">{inst.location}</td>
                          <td className="p-3 text-slate-600">{inst.group}</td>
                          <td className="text-right p-3 text-slate-800">{inst.students}</td>
                          <td className="text-right p-3 text-slate-800">{inst.progress}%</td>
                          <td className="p-3">
                            <Badge variant={inst.status === 'Completed' ? 'default' : 'secondary'}>
                              {inst.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Badge variant={inst.payment === 'Paid' ? 'default' : 'destructive'}>
                              {inst.payment}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Button size="sm" onClick={() => setSelectedSchool(inst.id)} className="gap-2">
                              <Eye className="w-4 h-4" />
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button className="gap-2 bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
                <Building2 className="w-4 h-4" />
                Add New Institution
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
                <CardContent className="pt-6">
                  <p className="text-green-600">Total Revenue</p>
                  <p className="text-green-900">₹ {companyStats.totalRevenue.toLocaleString()}</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-orange-50 to-amber-50">
                <CardContent className="pt-6">
                  <p className="text-orange-600">Pending Payments</p>
                  <p className="text-orange-900">₹ {companyStats.pendingPayments.toLocaleString()}</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-cyan-50">
                <CardContent className="pt-6">
                  <p className="text-blue-600">This Month</p>
                  <p className="text-blue-900">₹ {(companyStats.totalRevenue - companyStats.pendingPayments).toLocaleString()}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Billing Records</CardTitle>
                <CardDescription>Payment status and invoices</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-slate-50">
                        <th className="text-left p-3 text-slate-700">Institution</th>
                        <th className="text-right p-3 text-slate-700">Cards</th>
                        <th className="text-right p-3 text-slate-700">Amount</th>
                        <th className="text-left p-3 text-slate-700">Date</th>
                        <th className="text-left p-3 text-slate-700">Status</th>
                        <th className="text-left p-3 text-slate-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {billingData.map((bill) => (
                        <tr key={bill.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-slate-800">{bill.institution}</td>
                          <td className="text-right p-3 text-slate-800">{bill.cards}</td>
                          <td className="text-right p-3 text-slate-800">₹ {bill.amount.toLocaleString()}</td>
                          <td className="p-3 text-slate-600">{bill.date}</td>
                          <td className="p-3">
                            <Badge variant={bill.status === 'Paid' ? 'default' : 'destructive'}>
                              {bill.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Button size="sm" variant="outline">View Invoice</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Template Library</CardTitle>
                <CardDescription>Create and manage ID card templates</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['Student ID - Basic', 'Student ID - Detailed', 'Staff ID - Teaching', 'Staff ID - Non-Teaching', 'Visitor Pass', 'Event Badge'].map((template, idx) => (
                    <Card key={idx} className="hover:shadow-xl transition-shadow cursor-pointer border-slate-200">
                      <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-t-lg flex items-center justify-center">
                        <FileText className="w-16 h-16 text-blue-600" />
                      </div>
                      <CardContent className="pt-4">
                        <p className="text-slate-900">{template}</p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline" className="flex-1">Edit</Button>
                          <Button size="sm" variant="outline" className="flex-1">Preview</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button className="mt-6 gap-2 bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
                  <FileText className="w-4 h-4" />
                  Create New Template
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions">
            <QuestionBuilder />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
