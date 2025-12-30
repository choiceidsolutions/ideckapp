import { useState } from 'react';
import { User } from '../../App';
import DashboardLayout from '../shared/DashboardLayout';
import { Home, Users, Upload, Bell } from 'lucide-react';
import StatsCard from '../shared/StatsCard';
import { Users as UsersIcon, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import DataTable from '../shared/DataTable';
import { mockStudents, mockEditRequests } from '../../lib/mockData';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function TeacherDashboard({ user, onLogout }: TeacherDashboardProps) {
  const [currentTab, setCurrentTab] = useState('overview');
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'students', label: 'Students', icon: <UsersIcon className="w-5 h-5" /> },
    { id: 'data-entry', label: 'Add Data', icon: <Upload className="w-5 h-5" /> },
    { id: 'requests', label: 'Requests', icon: <Bell className="w-5 h-5" /> },
  ];

  // Filter students by teacher's class
  const classStudents = mockStudents.filter(
    s => s.schoolId === user.schoolId && s.class === user.class && s.division === user.division
  );
  
  const submitted = classStudents.filter(s => s.submitted).length;
  const remaining = classStudents.filter(s => !s.submitted).length;
  const errors = classStudents.filter(s => s.hasError).length;

  const handleApproveRequest = (requestId: string) => {
    toast.success('Edit request approved');
    setSelectedRequest(null);
  };

  const handleRejectRequest = (requestId: string) => {
    toast.error('Edit request rejected');
    setSelectedRequest(null);
  };

  const renderContent = () => {
    if (currentTab === 'overview') {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-slate-900 mb-2">Class {user.class}{user.division} Dashboard</h2>
            <p className="text-slate-600">Manage data collection for your class</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <StatsCard
              title="Total Students"
              value={classStudents.length}
              icon={<UsersIcon className="w-6 h-6" />}
              color="blue"
            />
            <StatsCard
              title="Submitted"
              value={submitted}
              icon={<CheckCircle className="w-6 h-6" />}
              color="green"
            />
            <StatsCard
              title="Remaining"
              value={remaining}
              icon={<Clock className="w-6 h-6" />}
              color="orange"
            />
            <StatsCard
              title="Errors"
              value={errors}
              icon={<AlertCircle className="w-6 h-6" />}
              color="red"
            />
          </div>

          <Card className="p-6 border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-slate-900">Student List</h3>
              <Button className="bg-blue-600 hover:bg-blue-700">Add Student</Button>
            </div>
            <DataTable
              columns={[
                { key: 'admissionNo', label: 'Admission No', sortable: true },
                { key: 'name', label: 'Student Name', sortable: true },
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
              data={classStudents}
              searchable
              exportable
            />
          </Card>
        </div>
      );
    }

    if (currentTab === 'requests') {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="text-slate-900 mb-2">Edit Requests</h2>
            <p className="text-slate-600">Review and approve parent edit requests</p>
          </div>

          <Card className="p-6 border-slate-200">
            <div className="space-y-4">
              {mockEditRequests.map((request) => (
                <div
                  key={request.id}
                  className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                  onClick={() => setSelectedRequest(request)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-slate-900">{request.studentName}</div>
                      <div className="text-sm text-slate-600 mt-1">{request.reason}</div>
                    </div>
                    <Badge variant="secondary">{request.status}</Badge>
                  </div>
                  <div className="text-xs text-slate-500">
                    Requested by {request.requestedBy} • {new Date(request.createdAt).toLocaleDateString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <Card className="p-8 text-center border-slate-200">
          <h3 className="text-slate-900 mb-2">{tabs.find(t => t.id === currentTab)?.label}</h3>
          <p className="text-slate-600 mb-4">
            Add student data through bulk import or single entry
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700">Coming Soon</Button>
        </Card>
      </div>
    );
  };

  return (
    <>
      <DashboardLayout
        user={user}
        onLogout={onLogout}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        tabs={tabs}
        notifications={mockEditRequests.length}
      >
        {renderContent()}
      </DashboardLayout>

      {/* Request Review Dialog */}
      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Edit Request</DialogTitle>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-4 py-4">
              <div>
                <div className="text-xs text-slate-600 mb-1">Student</div>
                <div className="text-slate-900">{selectedRequest.studentName}</div>
              </div>
              <div>
                <div className="text-xs text-slate-600 mb-1">Requested By</div>
                <div className="text-slate-900">{selectedRequest.requestedBy}</div>
              </div>
              <div>
                <div className="text-xs text-slate-600 mb-1">Reason</div>
                <div className="text-slate-900">{selectedRequest.reason}</div>
              </div>
              
              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <Button
                  onClick={() => handleApproveRequest(selectedRequest.id)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Approve
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleRejectRequest(selectedRequest.id)}
                  className="flex-1 text-red-600"
                >
                  Reject
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
