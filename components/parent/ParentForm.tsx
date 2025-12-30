import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Camera, Eye } from 'lucide-react';
import PhotoCropModal from '../shared/PhotoCropModal';
import IDCardPreview from '../shared/IDCardPreview';
import { mockStudents } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';

interface ParentFormProps {
  onSubmit: () => void;
}

export default function ParentForm({ onSubmit }: ParentFormProps) {
  const [showCropper, setShowCropper] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  
  const student = mockStudents[0]; // First student for demo

  const [formData, setFormData] = useState({
    admissionNo: student.admissionNo,
    name: student.name,
    class: student.class,
    division: student.division,
    fatherName: student.fatherName,
    motherName: student.motherName,
    dob: student.dob,
    bloodGroup: student.bloodGroup,
    address: student.address,
    phone: student.phone,
  });

  const handlePhotoSave = (croppedImage: string) => {
    setPhoto(croppedImage);
    setShowCropper(false);
    toast.success('Photo uploaded successfully!');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo) {
      toast.error('Please upload student photo');
      return;
    }
    onSubmit();
  };

  const handleSaveDraft = () => {
    toast.success('Form saved as draft');
  };

  return (
    <div className="max-w-6xl mx-auto pb-24 lg:pb-8">
      <div className="mb-6">
        <h2 className="text-slate-900 mb-2">Student Information Form</h2>
        <p className="text-slate-600">Fill in all required details carefully</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form - Left Side */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Photo Upload */}
            <Card className="p-6 border-slate-200">
              <Label className="mb-4 block">Student Photo *</Label>
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {photo ? (
                  <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-blue-600">
                    <img src={photo} alt="Student" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-xl bg-slate-100 flex items-center justify-center border-2 border-dashed border-slate-300">
                    <Camera className="w-8 h-8 text-slate-400" />
                  </div>
                )}
                <div className="flex-1 space-y-2">
                  <Button
                    type="button"
                    onClick={() => setShowCropper(true)}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    {photo ? 'Change Photo' : 'Upload Photo'}
                  </Button>
                  <p className="text-xs text-slate-600">
                    Upload passport size photo with white background
                  </p>
                </div>
              </div>
            </Card>

            {/* Basic Information */}
            <Card className="p-6 border-slate-200">
              <h3 className="text-slate-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Admission Number *</Label>
                  <Input
                    value={formData.admissionNo}
                    onChange={(e) => setFormData({ ...formData, admissionNo: e.target.value })}
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <Label>Student Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <Label>Class *</Label>
                  <Select value={formData.class} onValueChange={(v) => setFormData({ ...formData, class: v })}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((cls) => (
                        <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Division *</Label>
                  <Select value={formData.division} onValueChange={(v) => setFormData({ ...formData, division: v })}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {['A', 'B', 'C', 'D'].map((div) => (
                        <SelectItem key={div} value={div}>{div}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Date of Birth *</Label>
                  <Input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <Label>Blood Group</Label>
                  <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                        <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Parent Information */}
            <Card className="p-6 border-slate-200">
              <h3 className="text-slate-900 mb-4">Parent Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Father&apos;s Name *</Label>
                  <Input
                    value={formData.fatherName}
                    onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <Label>Mother&apos;s Name *</Label>
                  <Input
                    value={formData.motherName}
                    onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                    className="mt-2"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label>Contact Number *</Label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-2"
                    placeholder="10 digit mobile number"
                    required
                  />
                </div>
              </div>
            </Card>

            {/* Address */}
            <Card className="p-6 border-slate-200">
              <h3 className="text-slate-900 mb-4">Contact Details</h3>
              <div>
                <Label>Complete Address *</Label>
                <Textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="mt-2"
                  rows={3}
                  required
                />
              </div>
            </Card>

            {/* Submit Buttons - Mobile Sticky */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg">
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSaveDraft}
                  className="flex-1"
                >
                  Save Draft
                </Button>
                <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                  Submit
                </Button>
              </div>
            </div>

            {/* Submit Buttons - Desktop */}
            <div className="hidden lg:flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleSaveDraft}
                className="flex-1"
              >
                Save Draft
              </Button>
              <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                Submit Form
              </Button>
            </div>
          </form>
        </div>

        {/* ID Preview - Right Side (Desktop Only) */}
        <div className="hidden lg:block">
          <div className="sticky top-4">
            <Card className="p-6 border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-slate-900">ID Card Preview</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreview(true)}
                  className="gap-2 lg:hidden"
                >
                  <Eye className="w-4 h-4" />
                  View
                </Button>
              </div>
              <IDCardPreview
                student={{
                  ...formData,
                  photo: photo || undefined,
                }}
              />
            </Card>
          </div>
        </div>

        {/* Mobile Preview Button */}
        <div className="lg:hidden">
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowPreview(true)}
            className="w-full gap-2"
          >
            <Eye className="w-4 h-4" />
            Preview ID Card
          </Button>
        </div>
      </div>

      {/* Photo Crop Modal */}
      <PhotoCropModal
        open={showCropper}
        onClose={() => setShowCropper(false)}
        onSave={handlePhotoSave}
      />

      {/* Mobile Preview Modal */}
      {showPreview && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="p-6 max-w-sm w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-900">ID Card Preview</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowPreview(false)}>
                Close
              </Button>
            </div>
            <IDCardPreview
              student={{
                ...formData,
                photo: photo || undefined,
              }}
            />
          </Card>
        </div>
      )}
    </div>
  );
}
