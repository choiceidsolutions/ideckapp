import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Plus, Building2, Edit, Trash2 } from 'lucide-react';
import { mockSchools } from '../../lib/mockData';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function OwnerInstitutions() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [institutionType, setInstitutionType] = useState<'school' | 'group'>('school');

  const handleAddInstitution = () => {
    toast.success(`${institutionType === 'school' ? 'School' : 'Group'} added successfully`);
    setShowAddDialog(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-2">Manage Institutions</h2>
          <p className="text-slate-600">Add and manage schools and groups</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4" />
          Add Institution
        </Button>
      </div>

      {/* Schools List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockSchools.map((school) => (
          <Card key={school.id} className="p-6 border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">{school.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">{school.address}</p>
                  {school.groupName && (
                    <Badge variant="secondary" className="text-xs">
                      {school.groupName}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <div>
                <div className="text-xs text-slate-600 mb-1">Total Students</div>
                <div className="text-slate-900">{school.totalStudents}</div>
              </div>
              <div>
                <div className="text-xs text-slate-600 mb-1">Submitted</div>
                <div className="text-green-600">{school.submitted}</div>
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-slate-200">
              <Button variant="outline" size="sm" className="flex-1 gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button variant="outline" size="sm" className="text-red-600 gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Institution Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Institution</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <Label>Institution Type</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  type="button"
                  variant={institutionType === 'school' ? 'default' : 'outline'}
                  onClick={() => setInstitutionType('school')}
                  className="flex-1"
                >
                  Single School
                </Button>
                <Button
                  type="button"
                  variant={institutionType === 'group' ? 'default' : 'outline'}
                  onClick={() => setInstitutionType('group')}
                  className="flex-1"
                >
                  School Group
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Institution Name *</Label>
                <Input placeholder="Enter institution name" className="mt-2" />
              </div>
              <div>
                <Label>Contact Person *</Label>
                <Input placeholder="Enter contact person name" className="mt-2" />
              </div>
              <div>
                <Label>Email Address *</Label>
                <Input type="email" placeholder="email@example.com" className="mt-2" />
              </div>
              <div>
                <Label>Phone Number *</Label>
                <Input type="tel" placeholder="Enter phone number" className="mt-2" />
              </div>
            </div>

            <div>
              <Label>Complete Address *</Label>
              <Input placeholder="Enter complete address" className="mt-2" />
            </div>

            {institutionType === 'school' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Total Students (Approx)</Label>
                  <Input type="number" placeholder="Enter count" className="mt-2" />
                </div>
                <div>
                  <Label>Academic Year</Label>
                  <Input placeholder="2024-2025" className="mt-2" />
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <Button onClick={handleAddInstitution} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Add Institution
              </Button>
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
