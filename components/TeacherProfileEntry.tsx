import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { User, Upload, Eye, Save, Edit, CheckCircle } from 'lucide-react';
import PhotoCropReference from './PhotoCropReference';
import DataPreviewModal from './DataPreviewModal';

interface TeacherProfileEntryProps {
  teacherName: string;
  onSave: (profileData: any) => void;
}

export default function TeacherProfileEntry({ teacherName, onSave }: TeacherProfileEntryProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showPhotoGuide, setShowPhotoGuide] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [profileData, setProfileData] = useState({
    name: 'Mr. Rajesh Kumar',
    employeeId: 'EMP001',
    designation: 'Senior Teacher',
    department: 'Mathematics',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    email: 'rajesh.kumar@abcschool.edu',
    phone: '9876543210',
    emergencyContact: '9876543299',
    joiningDate: '2015-06-15',
    bloodGroup: 'O+',
    address: '456, Teacher Colony, Mumbai - 400002',
    photo: null as File | null,
  });

  const handlePhotoSelect = (file: File) => {
    if (file.size > 1048576) {
      alert('File size exceeds 1MB. Please select a smaller file.');
      return;
    }
    setSelectedPhoto(file);
    setProfileData({ ...profileData, photo: file });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name') as string,
      employeeId: formData.get('employeeId') as string,
      designation: formData.get('designation') as string,
      department: formData.get('department') as string,
      qualification: formData.get('qualification') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      emergencyContact: formData.get('emergencyContact') as string,
      joiningDate: formData.get('joiningDate') as string,
      bloodGroup: formData.get('bloodGroup') as string,
      address: formData.get('address') as string,
      photo: selectedPhoto,
    };
    setProfileData(data);
    setShowPreview(true);
  };

  const handleConfirmSubmit = () => {
    onSave(profileData);
    setShowPreview(false);
    setIsEditing(false);
    alert('Profile updated successfully! This will be used for your staff ID card.');
  };

  return (
    <div className="space-y-6">
      {/* Preview Modal */}
      {showPreview && (
        <DataPreviewModal
          studentData={{
            admNo: profileData.employeeId,
            name: profileData.name,
            class: profileData.designation,
            div: profileData.department,
            rollNo: '',
            fatherName: profileData.qualification,
            motherName: '',
            phone: profileData.phone,
            bloodGroup: profileData.bloodGroup,
            dob: profileData.joiningDate,
            address: profileData.address,
            emergency: profileData.emergencyContact,
            photo: profileData.photo,
          }}
          onConfirm={handleConfirmSubmit}
          onGoBack={() => setShowPreview(false)}
        />
      )}

      <Card className="shadow-2xl border-2 border-orange-200">
        <CardHeader className="bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border-b border-orange-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-xl shadow-lg">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-slate-800 text-2xl">My Staff Profile</CardTitle>
                <CardDescription className="mt-1">
                  Your information for staff ID card generation
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-orange-600 text-white">Teacher</Badge>
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)} className="gap-2">
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          {!isEditing ? (
            // View Mode
            <div className="space-y-6">
              {/* Photo Display */}
              <div className="flex justify-center">
                <div className="w-40 h-48 bg-gradient-to-b from-slate-100 to-slate-200 rounded-xl border-2 border-orange-300 flex items-center justify-center shadow-lg">
                  {selectedPhoto ? (
                    <img src={URL.createObjectURL(selectedPhoto)} alt="Profile" className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <User className="w-20 h-20 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Profile Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ProfileField label="Employee ID" value={profileData.employeeId} />
                <ProfileField label="Full Name" value={profileData.name} />
                <ProfileField label="Designation" value={profileData.designation} />
                <ProfileField label="Department" value={profileData.department} />
                <ProfileField label="Qualification" value={profileData.qualification} className="md:col-span-2" />
                <ProfileField label="Email" value={profileData.email} />
                <ProfileField label="Phone" value={profileData.phone} />
                <ProfileField label="Emergency Contact" value={profileData.emergencyContact} />
                <ProfileField label="Joining Date" value={profileData.joiningDate} />
                <ProfileField label="Blood Group" value={profileData.bloodGroup} />
                <ProfileField label="Address" value={profileData.address} className="md:col-span-2" />
              </div>

              <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-green-900">Profile is complete and ready for staff ID card generation</p>
                  <p className="text-green-700 text-sm">This information is visible to Admin for ID card processing</p>
                </div>
              </div>
            </div>
          ) : (
            // Edit Mode
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-700 mb-2 block">Employee ID *</label>
                  <Input name="employeeId" defaultValue={profileData.employeeId} className="border-slate-300" required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Full Name *</label>
                  <Input name="name" defaultValue={profileData.name} className="border-slate-300" required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Designation *</label>
                  <Input name="designation" defaultValue={profileData.designation} className="border-slate-300" required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Department/Subject *</label>
                  <Input name="department" defaultValue={profileData.department} className="border-slate-300" required />
                </div>
                <div className="md:col-span-2">
                  <label className="text-slate-700 mb-2 block">Qualification *</label>
                  <Input name="qualification" defaultValue={profileData.qualification} className="border-slate-300" required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Email Address *</label>
                  <Input name="email" type="email" defaultValue={profileData.email} className="border-slate-300" required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Phone Number *</label>
                  <Input name="phone" defaultValue={profileData.phone} className="border-slate-300" maxLength={10} required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Emergency Contact</label>
                  <Input name="emergencyContact" defaultValue={profileData.emergencyContact} className="border-slate-300" />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Joining Date *</label>
                  <Input name="joiningDate" type="date" defaultValue={profileData.joiningDate} className="border-slate-300" required />
                </div>
                <div>
                  <label className="text-slate-700 mb-2 block">Blood Group</label>
                  <Input name="bloodGroup" defaultValue={profileData.bloodGroup} className="border-slate-300" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-slate-700 mb-2 block">Complete Address *</label>
                  <Textarea name="address" defaultValue={profileData.address} className="border-slate-300" rows={2} required />
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-slate-700">Profile Photo * (Max 1MB)</label>
                  <Button 
                    type="button"
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowPhotoGuide(!showPhotoGuide)}
                    className="gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    {showPhotoGuide ? 'Hide' : 'Show'} Photo Guide
                  </Button>
                </div>

                {showPhotoGuide && <PhotoCropReference />}

                {!showPhotoGuide && (
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-orange-500 cursor-pointer transition-colors relative">
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png"
                      onChange={(e) => e.target.files && handlePhotoSelect(e.target.files[0])}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {selectedPhoto ? (
                      <div className="space-y-2">
                        <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
                        <p className="text-green-900">{selectedPhoto.name}</p>
                        <p className="text-green-700">{(selectedPhoto.size / 1024).toFixed(0)} KB</p>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                        <p className="text-slate-600">Click or drag photo here</p>
                        <p className="text-slate-500 mt-1">Max 1MB • JPG, PNG</p>
                        <Button type="button" variant="link" onClick={(e) => { e.preventDefault(); setShowPhotoGuide(true); }} className="mt-2">
                          View cropping guidelines
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button type="submit" className="flex-1 gap-2 bg-gradient-to-r from-orange-600 to-orange-700">
                  <Eye className="w-4 h-4" />
                  Preview & Save
                </Button>
                <Button type="button" variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileField({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return (
    <div className={`space-y-1 ${className}`}>
      <label className="text-slate-600">{label}</label>
      <p className="text-slate-900 bg-orange-50 p-3 rounded-lg border border-orange-200">{value}</p>
    </div>
  );
}
