import { useState } from 'react';
import { User } from '../../App';
import DashboardLayout from '../shared/DashboardLayout';
import { Home, FileText, Users, Upload, Settings, UserPlus } from 'lucide-react';
import StatsCard from '../shared/StatsCard';
import { Users as UsersIcon, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import DataTable, { ProgressCell } from '../shared/DataTable';
import { mockStudents, mockSchools } from '../../lib/mockData';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentTab, setCurrentTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'students', label: 'Students', icon: <UsersIcon className="w-5 h-5" /> },
    { id: 'data-entry', label: 'Data Entry', icon: <Upload className="w-5 h-5" /> },
    { id: 'logins', label: 'Manage Logins', icon: <UserPlus className="w-5 h-5" /> },
    { id: 'setup', label: 'Setup', icon: <Settings className="w-5 h-5" /> },
  ];

  const school = mockSchools.find(s => s.id === user.schoolId);
  const schoolStudents = mockStudents.filter(s => s.schoolId === user.schoolId);

  const renderContent = () => {
    if (currentTab === 'overview') {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-slate-900 mb-2">School Dashboard</h2>
            <p className="text-slate-600">Complete overview of student data collection</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <StatsCard
              title="Total Students"
              value={school?.totalStudents || 0}
              icon={<UsersIcon className="w-6 h-6" />}
              color="blue"
            />
            <StatsCard
              title="Submitted"
              value={school?.submitted || 0}
              icon={<CheckCircle className="w-6 h-6" />}
              color="green"
            />
            <StatsCard
              title="Remaining"
              value={school?.remaining || 0}
              icon={<Clock className="w-6 h-6" />}
              color="orange"
            />
            <StatsCard
              title="Errors"
              value={school?.errors || 0}
              icon={<AlertCircle className="w-6 h-6" />}
              color="red"
            />
          </div>

          <Card className="p-6 border-slate-200">
            <h3 className="text-slate-900 mb-6">Class-wise Progress</h3>
            <DataTable
              columns={[
                { key: 'class', label: 'Class', sortable: true },
                { key: 'totalStudents', label: 'Total Students', sortable: true },
                {
                  key: 'submitted',
                  label: 'Submitted',
                  sortable: true,
                  render: (value: number) => (
                    <span className="text-green-600">{value}</span>
                  ),
                },
                {
                  key: 'remaining',
                  label: 'Remaining',
                  sortable: true,
                  render: (value: number) => (
                    <span className="text-orange-600">{value}</span>
                  ),
                },
              ]}
              data={[
                { class: 'Class 5A', totalStudents: 45, submitted: 40, remaining: 5 },
                { class: 'Class 5B', totalStudents: 42, submitted: 38, remaining: 4 },
                { class: 'Class 6A', totalStudents: 48, submitted: 45, remaining: 3 },
                { class: 'Class 6B', totalStudents: 50, submitted: 42, remaining: 8 },
              ]}
              searchable={false}
              exportable
            />
          </Card>
        </div>
      );
    }

    if (currentTab === 'students') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-slate-900 mb-2">Student Records</h2>
              <p className="text-slate-600">View and manage all student data</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">Add Student</Button>
          </div>

          <DataTable
            columns={[
              { key: 'admissionNo', label: 'Admission No', sortable: true },
              { key: 'name', label: 'Student Name', sortable: true },
              { key: 'class', label: 'Class', sortable: true },
              { key: 'division', label: 'Div', sortable: true },
              {
                key: 'submitted',
                label: 'Status',
                render: (value: boolean, row: any) =>
                  row.hasError ? (
                    <Badge variant="destructive">Error</Badge>
                  ) : value ? (
                    <Badge className="bg-green-600">Submitted</Badge>
                  ) : (
                    <Badge variant="secondary">Pending</Badge>
                  ),
              },
            ]}
            data={schoolStudents}
            exportable
          />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <Card className="p-8 text-center border-slate-200">
          <h3 className="text-slate-900 mb-2">{tabs.find(t => t.id === currentTab)?.label}</h3>
          <p className="text-slate-600 mb-4">
            Admin can manage student data, create logins, and configure school settings
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700">Coming Soon</Button>
        </Card>
      </div>
    );
  };

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      currentTab={currentTab}
      onTabChange={setCurrentTab}
      tabs={tabs}
      notifications={2}
    >
      {renderContent()}
    </DashboardLayout>
  );
}
