import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { CheckCircle, Edit, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import IDCardPreview from '../shared/IDCardPreview';
import { mockStudents } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';

interface ParentSubmittedProps {
  onEdit: () => void;
}

export default function ParentSubmitted({ onEdit }: ParentSubmittedProps) {
  const [showEditRequest, setShowEditRequest] = useState(false);
  const [editReason, setEditReason] = useState('');
  
  const student = mockStudents[0];

  const handleSubmitEditRequest = () => {
    if (!editReason.trim()) {
      toast.error('Please provide a reason for the edit');
      return;
    }
    toast.success('Edit request submitted to teacher');
    setShowEditRequest(false);
    setEditReason('');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success Message */}
      <Card className="p-8 border-green-200 bg-green-50 mb-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-green-900 mb-2">Data Submitted Successfully!</h2>
          <p className="text-green-700 mb-6">
            Your child&apos;s information has been submitted for ID card generation.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              onClick={() => setShowEditRequest(true)}
              variant="outline"
              className="gap-2 border-green-600 text-green-700 hover:bg-green-100"
            >
              <Edit className="w-4 h-4" />
              Request Edit
            </Button>
            <Button
              onClick={() => window.print()}
              variant="outline"
              className="gap-2 border-green-600 text-green-700 hover:bg-green-100"
            >
              <FileText className="w-4 h-4" />
              Download Form
            </Button>
          </div>
        </div>
      </Card>

      {/* Submitted Data */}
      <Card className="p-6 border-slate-200">
        <h3 className="text-slate-900 mb-6">Submitted Information</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <div className="text-xs text-slate-600 mb-1">Admission Number</div>
              <div className="text-slate-900">{student.admissionNo}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Student Name</div>
              <div className="text-slate-900">{student.name}</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-600 mb-1">Class</div>
                <div className="text-slate-900">{student.class}</div>
              </div>
              <div>
                <div className="text-xs text-slate-600 mb-1">Division</div>
                <div className="text-slate-900">{student.division}</div>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Date of Birth</div>
              <div className="text-slate-900">{new Date(student.dob).toLocaleDateString('en-IN')}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Blood Group</div>
              <div className="text-slate-900">{student.bloodGroup}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Father&apos;s Name</div>
              <div className="text-slate-900">{student.fatherName}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Mother&apos;s Name</div>
              <div className="text-slate-900">{student.motherName}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Contact Number</div>
              <div className="text-slate-900">{student.phone}</div>
            </div>
            <div>
              <div className="text-xs text-slate-600 mb-1">Address</div>
              <div className="text-slate-900">{student.address}</div>
            </div>
          </div>

          {/* ID Card Preview */}
          <div>
            <div className="text-xs text-slate-600 mb-3">ID Card Preview</div>
            <IDCardPreview
              student={{
                ...student,
                photo: student.photo,
              }}
            />
          </div>
        </div>
      </Card>

      {/* Edit Request Dialog */}
      <Dialog open={showEditRequest} onOpenChange={setShowEditRequest}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Edit</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <p className="text-sm text-slate-600">
              Please provide a reason for the edit request. Your teacher will review and approve it.
            </p>
            
            <div>
              <Label>Reason for Edit *</Label>
              <Textarea
                value={editReason}
                onChange={(e) => setEditReason(e.target.value)}
                placeholder="e.g., Need to update phone number, Correct spelling mistake..."
                className="mt-2"
                rows={4}
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleSubmitEditRequest}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Submit Request
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowEditRequest(false);
                  setEditReason('');
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
