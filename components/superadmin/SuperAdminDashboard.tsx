import { useState } from 'react';
import { User } from '../../App';
import DashboardLayout from '../shared/DashboardLayout';
import { Home, FileText, Building2, Upload, Settings } from 'lucide-react';
import StatsCard from '../shared/StatsCard';
import { Users, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import DataTable, { ProgressCell } from '../shared/DataTable';
import { mockSchools } from '../../lib/mockData';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface SuperAdminDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function SuperAdminDashboard({ user, onLogout }: SuperAdminDashboardProps) {
  const [currentTab, setCurrentTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'schools', label: 'Branch Schools', icon: <Building2 className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
    { id: 'uploads', label: 'Uploads', icon: <Upload className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  // Filter schools by group
  const groupSchools = mockSchools.filter(s => s.groupId === user.groupId);
  const totalStudents = groupSchools.reduce((sum, s) => sum + s.totalStudents, 0);
  const totalSubmitted = groupSchools.reduce((sum, s) => sum + s.submitted, 0);
  const totalRemaining = groupSchools.reduce((sum, s) => sum + s.remaining, 0);
  const totalErrors = groupSchools.reduce((sum, s) => sum + s.errors, 0);

  const renderContent = () => {
    if (currentTab === 'overview') {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-slate-900 mb-2">Group Overview</h2>
            <p className="text-slate-600">Manage all branch schools under {user.groupName}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <StatsCard
              title="Branch Schools"
              value={groupSchools.length}
              icon={<Building2 className="w-6 h-6" />}
              color="blue"
            />
            <StatsCard
              title="Total Students"
              value={totalStudents.toLocaleString('en-IN')}
              icon={<Users className="w-6 h-6" />}
              color="purple"
            />
            <StatsCard
              title="Submitted"
              value={totalSubmitted.toLocaleString('en-IN')}
              icon={<CheckCircle className="w-6 h-6" />}
              color="green"
            />
            <StatsCard
              title="Remaining"
              value={totalRemaining.toLocaleString('en-IN')}
              icon={<Clock className="w-6 h-6" />}
              color="orange"
            />
          </div>

          <Card className="p-6 border-slate-200">
            <h3 className="text-slate-900 mb-6">Branch Schools Progress</h3>
            <DataTable
              columns={[
                { key: 'name', label: 'School Name', sortable: true },
                { key: 'totalStudents', label: 'Total', sortable: true },
                {
                  key: 'progress',
                  label: 'Progress',
                  render: (_: any, row: any) => (
                    <ProgressCell current={row.submitted} total={row.totalStudents} />
                  ),
                },
                {
                  key: 'errors',
                  label: 'Errors',
                  render: (value: number) => (
                    <Badge variant={value > 0 ? 'destructive' : 'secondary'}>{value}</Badge>
                  ),
                },
              ]}
              data={groupSchools}
              searchable={false}
              exportable
            />
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <Card className="p-8 text-center border-slate-200">
          <h3 className="text-slate-900 mb-2">{tabs.find(t => t.id === currentTab)?.label}</h3>
          <p className="text-slate-600 mb-4">
            Super Admin can manage branch schools, upload designs, and configure templates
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
      notifications={3}
    >
      {renderContent()}
    </DashboardLayout>
  );
}
