import { useState } from 'react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Download, Users, FileSpreadsheet } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function OwnerLogins() {
  const [selectedRole, setSelectedRole] = useState('admin');
  const [selectedSchool, setSelectedSchool] = useState('sch1');

  const handleBulkCreate = () => {
    toast.success('Login credentials created and downloaded!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Manage Login Credentials</h2>
        <p className="text-slate-600">Create and manage login access for all users</p>
      </div>

      {/* Bulk Creation */}
      <Card className="p-6 border-slate-200">
        <h3 className="text-slate-900 mb-6">Bulk Login Creation</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <Label>Select Role *</Label>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="superadmin">Super Admin</SelectItem>
                <SelectItem value="admin">School Admin</SelectItem>
                <SelectItem value="teacher">Teacher</SelectItem>
                <SelectItem value="parent">Parent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Select School/Group *</Label>
            <Select value={selectedSchool} onValueChange={setSelectedSchool}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sch1">ABC International School</SelectItem>
                <SelectItem value="sch2">ABC Public School - Branch 2</SelectItem>
                <SelectItem value="sch3">Delhi Public School</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {selectedRole === 'teacher' || selectedRole === 'parent' ? (
          <div className="mb-6">
            <Label>Select Class & Division</Label>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Class" />
                </SelectTrigger>
                <SelectContent>
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((cls) => (
                    <SelectItem key={cls} value={cls}>Class {cls}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Division" />
                </SelectTrigger>
                <SelectContent>
                  {['A', 'B', 'C', 'D'].map((div) => (
                    <SelectItem key={div} value={div}>Division {div}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        ) : null}

        <div className="flex gap-3">
          <Button onClick={handleBulkCreate} className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2">
            <Users className="w-4 h-4" />
            Create Logins
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download Template
          </Button>
        </div>
      </Card>

      {/* Recent Credentials */}
      <Card className="p-6 border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-slate-900">Recently Created Credentials</h3>
          <Button variant="outline" size="sm" className="gap-2">
            <FileSpreadsheet className="w-4 h-4" />
            Export All
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">Username</th>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">Role</th>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">School</th>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">Created</th>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[
                { username: 'ABCSchool', role: 'Admin', school: 'ABC International', date: '2024-11-20' },
                { username: 'ABCTeacher5B', role: 'Teacher', school: 'ABC International', date: '2024-11-21' },
                { username: 'ABCParent5B', role: 'Parent', school: 'ABC International', date: '2024-11-22' },
              ].map((cred, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-sm text-slate-900">{cred.username}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{cred.role}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{cred.school}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{cred.date}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
