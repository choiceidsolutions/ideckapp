import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  LogOut, Building2, BarChart3, School, Users, FileText, Settings, Download
} from 'lucide-react';
import { Badge } from './ui/badge';
import logo from 'figma:asset/e48fdac73cf1a2e01ed67e68cdca68e17e2b2e69.png';
import SearchSortBar from './SearchSortBar';
import QuestionBuilder from './QuestionBuilder';

interface SuperAdminDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data for group-level view
const groupStats = {
  totalSchools: 5,
  totalStudents: 6580,
  cardsRequired: 6350,
  dataSubmitted: 4890,
  remaining: 1460,
};

const schoolsData = [
  { id: 1, name: 'ABC School - Main Campus', location: 'Mumbai', students: 850, progress: 78, status: 'Active' },
  { id: 2, name: 'ABC School - Branch 1', location: 'Pune', students: 1250, progress: 92, status: 'Active' },
  { id: 3, name: 'ABC School - Branch 2', location: 'Nashik', students: 2100, progress: 45, status: 'Active' },
  { id: 4, name: 'ABC School - Branch 3', location: 'Thane', students: 1800, progress: 100, status: 'Completed' },
  { id: 5, name: 'ABC School - Branch 4', location: 'Nagpur', students: 580, progress: 65, status: 'Active' },
];

const consolidatedReport = [
  { class: '1', total: 520, required: 510, submitted: 485, remaining: 25 },
  { class: '2', total: 530, required: 520, submitted: 490, remaining: 30 },
  { class: '3', total: 545, required: 535, submitted: 510, remaining: 25 },
  { class: '4', total: 550, required: 540, submitted: 520, remaining: 20 },
  { class: '5', total: 560, required: 550, submitted: 540, remaining: 10 },
];

export default function SuperAdminDashboard({ user, onLogout }: SuperAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={logo} alt="iDeck" className="h-12" />
              <div>
                <h1 className="text-slate-800">Super Admin Dashboard</h1>
                <p className="text-slate-600">{user.groupName || 'ABC Group of Schools'}</p>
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
            <TabsTrigger value="schools" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <Building2 className="w-4 h-4" />
              Schools
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <FileText className="w-4 h-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="questions" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <FileText className="w-4 h-4" />
              Questions
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Group Statistics */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Group-wide Statistics</CardTitle>
                <CardDescription>Overall progress across all schools in {user.groupName}</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl shadow-sm">
                    <p className="text-blue-600 mb-1">Schools</p>
                    <p className="text-blue-900">{groupStats.totalSchools}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl shadow-sm">
                    <p className="text-green-600 mb-1">Students</p>
                    <p className="text-green-900">{groupStats.totalStudents}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl shadow-sm">
                    <p className="text-purple-600 mb-1">Required</p>
                    <p className="text-purple-900">{groupStats.cardsRequired}</p>
                  </div>
                  <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-xl shadow-sm">
                    <p className="text-indigo-600 mb-1">Submitted</p>
                    <p className="text-indigo-900">{groupStats.dataSubmitted}</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl shadow-sm">
                    <p className="text-orange-600 mb-1">Remaining</p>
                    <p className="text-orange-900">{groupStats.remaining}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-700">Overall Progress</span>
                    <span className="text-slate-900">{Math.round((groupStats.dataSubmitted / groupStats.cardsRequired) * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 shadow-inner">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all shadow-sm"
                      style={{ width: `${(groupStats.dataSubmitted / groupStats.cardsRequired) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* School Performance */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">School Performance</CardTitle>
                <CardDescription>Data collection progress by school</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {schoolsData.map((school) => (
                    <div key={school.id} className="space-y-2 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-900">{school.name}</p>
                          <p className="text-slate-600">{school.location} • {school.students} students</p>
                        </div>
                        <Badge variant={school.status === 'Completed' ? 'default' : 'secondary'}>
                          {school.progress}%
                        </Badge>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2 shadow-inner">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                          style={{ width: `${school.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button variant="outline" className="justify-start gap-2 h-auto p-4 hover:border-blue-500">
                    <FileText className="w-6 h-6 text-blue-600" />
                    <div className="text-left">
                      <p className="text-slate-900">Generate Report</p>
                      <p className="text-slate-600">Consolidated group report</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="justify-start gap-2 h-auto p-4 hover:border-green-500">
                    <Building2 className="w-6 h-6 text-green-600" />
                    <div className="text-left">
                      <p className="text-slate-900">Manage Schools</p>
                      <p className="text-slate-600">View all schools</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="justify-start gap-2 h-auto p-4 hover:border-purple-500">
                    <Settings className="w-6 h-6 text-purple-600" />
                    <div className="text-left">
                      <p className="text-slate-900">Group Settings</p>
                      <p className="text-slate-600">Configure templates</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schools Tab */}
          <TabsContent value="schools" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Schools in Group</CardTitle>
                <CardDescription>Manage all schools under {user.groupName}</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-slate-50">
                        <th className="text-left p-3 text-slate-700">School Name</th>
                        <th className="text-left p-3 text-slate-700">Location</th>
                        <th className="text-right p-3 text-slate-700">Students</th>
                        <th className="text-right p-3 text-slate-700">Progress</th>
                        <th className="text-left p-3 text-slate-700">Status</th>
                        <th className="text-left p-3 text-slate-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {schoolsData.map((school) => (
                        <tr key={school.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-slate-800">{school.name}</td>
                          <td className="p-3 text-slate-600">{school.location}</td>
                          <td className="text-right p-3 text-slate-800">{school.students}</td>
                          <td className="text-right p-3 text-slate-800">{school.progress}%</td>
                          <td className="p-3">
                            <Badge variant={school.status === 'Completed' ? 'default' : 'secondary'}>
                              {school.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Button size="sm" variant="outline">View Details</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* School Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {schoolsData.map((school) => (
                <Card key={school.id} className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <School className="w-5 h-5 text-blue-600" />
                      <Badge variant={school.status === 'Completed' ? 'default' : 'secondary'}>
                        {school.progress}%
                      </Badge>
                    </div>
                    <CardTitle className="text-slate-800">{school.name.split(' - ')[1] || school.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-slate-600">{school.location}</p>
                      <p className="text-slate-900">{school.students} students</p>
                      <div className="w-full bg-slate-200 rounded-full h-2 mt-3 shadow-inner">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${school.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Consolidated Class-wise Report</CardTitle>
                <CardDescription>Combined data across all schools</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-slate-50">
                        <th className="text-left p-3 text-slate-700">Class</th>
                        <th className="text-right p-3 text-slate-700">Total</th>
                        <th className="text-right p-3 text-slate-700">Required</th>
                        <th className="text-right p-3 text-slate-700">Submitted</th>
                        <th className="text-right p-3 text-slate-700">Remaining</th>
                        <th className="text-right p-3 text-slate-700">Progress</th>
                      </tr>
                    </thead>
                    <tbody>
                      {consolidatedReport.map((row, idx) => (
                        <tr key={idx} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-slate-800">Class {row.class}</td>
                          <td className="text-right p-3 text-slate-800">{row.total}</td>
                          <td className="text-right p-3 text-slate-800">{row.required}</td>
                          <td className="text-right p-3 text-slate-800">{row.submitted}</td>
                          <td className="text-right p-3 text-slate-800">{row.remaining}</td>
                          <td className="text-right p-3">
                            <Badge variant={row.remaining === 0 ? 'default' : 'secondary'}>
                              {Math.round((row.submitted / row.required) * 100)}%
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Button variant="outline" className="gap-2 hover:border-blue-500">
                <Download className="w-4 h-4" />
                Download PDF Report
              </Button>
              <Button variant="outline" className="gap-2 hover:border-green-500">
                <Download className="w-4 h-4" />
                Download Excel Report
              </Button>
              <Button variant="outline" className="gap-2 hover:border-purple-500">
                <Users className="w-4 h-4" />
                Student List Export
              </Button>
            </div>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions">
            <QuestionBuilder />
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b">
                <CardTitle className="text-slate-800">Group Settings</CardTitle>
                <CardDescription>Configure settings for all schools</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <h3 className="text-slate-800 mb-3">Template Management</h3>
                  <p className="text-slate-600 mb-4">Apply consistent ID card templates across all schools</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="border border-slate-200 rounded-xl p-4 hover:border-blue-500 transition-colors">
                      <p className="text-slate-900 mb-2">Current Template</p>
                      <p className="text-slate-600">Student ID - Group Standard</p>
                      <Button size="sm" variant="outline" className="mt-3">Edit Template</Button>
                    </div>
                    <div className="border border-slate-200 rounded-xl p-4 hover:border-blue-500 transition-colors">
                      <p className="text-slate-900 mb-2">Group Branding</p>
                      <p className="text-slate-600">Logo and color scheme</p>
                      <Button size="sm" variant="outline" className="mt-3">Update Branding</Button>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-slate-800 mb-3">Access Control</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="text-slate-900">School Admin Access</p>
                        <p className="text-slate-600">5 active admins</p>
                      </div>
                      <Button size="sm" variant="outline">Manage</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="text-slate-900">Data Collection Timeline</p>
                        <p className="text-slate-600">Set deadlines for schools</p>
                      </div>
                      <Button size="sm" variant="outline">Configure</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
