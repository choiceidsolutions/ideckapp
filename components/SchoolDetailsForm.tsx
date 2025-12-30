import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Building2, Upload, CheckCircle, User, Phone, Mail, Edit, Save, X } from 'lucide-react';

interface SchoolDetails {
  schoolName: string;
  phone: string;
  email: string;
  address: string;
  website?: string;
  schoolPhoto?: File | string;
  contact1Name: string;
  contact1Phone: string;
  contact1Email: string;
  contact1Designation: string;
  contact2Name: string;
  contact2Phone: string;
  contact2Email: string;
  contact2Designation: string;
  personInCharge: string;
  personInChargePhone: string;
  personInChargeEmail: string;
  personInChargeDesignation: string;
}

interface SchoolDetailsFormProps {
  userRole: 'admin' | 'superadmin' | 'owner';
  onSave: (details: SchoolDetails) => void;
}

export default function SchoolDetailsForm({ userRole, onSave }: SchoolDetailsFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [schoolPhoto, setSchoolPhoto] = useState<File | null>(null);
  const [formData, setFormData] = useState<SchoolDetails>({
    schoolName: 'ABC International School',
    phone: '022-12345678',
    email: 'info@abcschool.edu',
    address: '123, Education Street, Mumbai - 400001',
    website: 'www.abcschool.edu',
    contact1Name: 'Mr. Rajesh Kumar',
    contact1Phone: '9876543210',
    contact1Email: 'rajesh.kumar@abcschool.edu',
    contact1Designation: 'Principal',
    contact2Name: 'Ms. Priya Sharma',
    contact2Phone: '9876543211',
    contact2Email: 'priya.sharma@abcschool.edu',
    contact2Designation: 'Vice Principal',
    personInCharge: 'Mr. Amit Verma',
    personInChargePhone: '9876543212',
    personInChargeEmail: 'amit.verma@abcschool.edu',
    personInChargeDesignation: 'ID Card Coordinator',
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 2097152) { // 2MB limit for school photo
        alert('School photo size should not exceed 2MB');
        return;
      }
      setSchoolPhoto(file);
    }
  };

  const handleSave = () => {
    onSave({ ...formData, schoolPhoto: schoolPhoto || formData.schoolPhoto });
    setIsEditing(false);
  };

  const renderRoleBadge = () => {
    const badges = {
      admin: { label: 'Admin', color: 'bg-green-600' },
      superadmin: { label: 'Super Admin', color: 'bg-blue-600' },
      owner: { label: 'Owner', color: 'bg-indigo-600' },
    };
    const badge = badges[userRole];
    return <Badge className={`${badge.color} text-white`}>{badge.label}</Badge>;
  };

  return (
    <Card className="shadow-2xl border-2 border-blue-200">
      <CardHeader className="bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border-b border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-slate-800 text-2xl">School Details</CardTitle>
              <CardDescription className="mt-1">
                Manage school information and contact details
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {renderRoleBadge()}
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} className="gap-2">
                <Edit className="w-4 h-4" />
                Edit Details
              </Button>
            ) : (
              <>
                <Button onClick={handleSave} className="gap-2 bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4" />
                  Save
                </Button>
                <Button variant="outline" onClick={() => setIsEditing(false)} className="gap-2">
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6 space-y-8">
        {/* School Photo */}
        <div className="flex flex-col items-center gap-4 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
          <div className="w-48 h-48 bg-white rounded-xl border-2 border-blue-300 overflow-hidden flex items-center justify-center shadow-lg">
            {schoolPhoto ? (
              <img src={URL.createObjectURL(schoolPhoto)} alt="School" className="w-full h-full object-cover" />
            ) : (
              <Building2 className="w-24 h-24 text-blue-300" />
            )}
          </div>
          {isEditing && (
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="school-photo"
              />
              <label htmlFor="school-photo">
                <Button className="gap-2 cursor-pointer" asChild>
                  <span>
                    <Upload className="w-4 h-4" />
                    Upload School Photo
                  </span>
                </Button>
              </label>
              <p className="text-slate-500 mt-2 text-center">Max 2MB • JPG, PNG</p>
            </div>
          )}
        </div>

        {/* Basic School Information */}
        <div className="space-y-4">
          <h3 className="text-slate-800 pb-2 border-b-2 border-blue-200">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-700 mb-2 block">School Name *</label>
              {isEditing ? (
                <Input
                  value={formData.schoolName}
                  onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">{formData.schoolName}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Phone Number *</label>
              {isEditing ? (
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">{formData.phone}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Email Address *</label>
              {isEditing ? (
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">{formData.email}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Website</label>
              {isEditing ? (
                <Input
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">{formData.website || 'Not provided'}</p>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="text-slate-700 mb-2 block">Complete Address *</label>
              {isEditing ? (
                <Textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="border-slate-300"
                  rows={2}
                />
              ) : (
                <p className="text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">{formData.address}</p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Person 1 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-green-200">
            <User className="w-5 h-5 text-green-600" />
            <h3 className="text-slate-800">Primary Contact Person</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-700 mb-2 block">Full Name *</label>
              {isEditing ? (
                <Input
                  value={formData.contact1Name}
                  onChange={(e) => setFormData({ ...formData, contact1Name: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-green-50 p-3 rounded-lg border border-green-200">{formData.contact1Name}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Designation *</label>
              {isEditing ? (
                <Input
                  value={formData.contact1Designation}
                  onChange={(e) => setFormData({ ...formData, contact1Designation: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-green-50 p-3 rounded-lg border border-green-200">{formData.contact1Designation}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Phone Number *</label>
              {isEditing ? (
                <Input
                  value={formData.contact1Phone}
                  onChange={(e) => setFormData({ ...formData, contact1Phone: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-green-50 p-3 rounded-lg border border-green-200 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-green-600" />
                  {formData.contact1Phone}
                </p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Email Address *</label>
              {isEditing ? (
                <Input
                  type="email"
                  value={formData.contact1Email}
                  onChange={(e) => setFormData({ ...formData, contact1Email: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-green-50 p-3 rounded-lg border border-green-200 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-green-600" />
                  {formData.contact1Email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Person 2 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-purple-200">
            <User className="w-5 h-5 text-purple-600" />
            <h3 className="text-slate-800">Secondary Contact Person</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-700 mb-2 block">Full Name *</label>
              {isEditing ? (
                <Input
                  value={formData.contact2Name}
                  onChange={(e) => setFormData({ ...formData, contact2Name: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-purple-50 p-3 rounded-lg border border-purple-200">{formData.contact2Name}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Designation *</label>
              {isEditing ? (
                <Input
                  value={formData.contact2Designation}
                  onChange={(e) => setFormData({ ...formData, contact2Designation: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-purple-50 p-3 rounded-lg border border-purple-200">{formData.contact2Designation}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Phone Number *</label>
              {isEditing ? (
                <Input
                  value={formData.contact2Phone}
                  onChange={(e) => setFormData({ ...formData, contact2Phone: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-purple-50 p-3 rounded-lg border border-purple-200 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-purple-600" />
                  {formData.contact2Phone}
                </p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Email Address *</label>
              {isEditing ? (
                <Input
                  type="email"
                  value={formData.contact2Email}
                  onChange={(e) => setFormData({ ...formData, contact2Email: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-purple-50 p-3 rounded-lg border border-purple-200 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-purple-600" />
                  {formData.contact2Email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Person In Charge */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-orange-200">
            <User className="w-5 h-5 text-orange-600" />
            <h3 className="text-slate-800">Person In Charge (ID Card Coordinator)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-700 mb-2 block">Full Name *</label>
              {isEditing ? (
                <Input
                  value={formData.personInCharge}
                  onChange={(e) => setFormData({ ...formData, personInCharge: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-orange-50 p-3 rounded-lg border border-orange-200">{formData.personInCharge}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Designation *</label>
              {isEditing ? (
                <Input
                  value={formData.personInChargeDesignation}
                  onChange={(e) => setFormData({ ...formData, personInChargeDesignation: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-orange-50 p-3 rounded-lg border border-orange-200">{formData.personInChargeDesignation}</p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Phone Number *</label>
              {isEditing ? (
                <Input
                  value={formData.personInChargePhone}
                  onChange={(e) => setFormData({ ...formData, personInChargePhone: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-orange-50 p-3 rounded-lg border border-orange-200 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-orange-600" />
                  {formData.personInChargePhone}
                </p>
              )}
            </div>
            <div>
              <label className="text-slate-700 mb-2 block">Email Address *</label>
              {isEditing ? (
                <Input
                  type="email"
                  value={formData.personInChargeEmail}
                  onChange={(e) => setFormData({ ...formData, personInChargeEmail: e.target.value })}
                  className="border-slate-300"
                />
              ) : (
                <p className="text-slate-900 bg-orange-50 p-3 rounded-lg border border-orange-200 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-orange-600" />
                  {formData.personInChargeEmail}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Success Message */}
        {!isEditing && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="text-green-900">School details are up to date</p>
              <p className="text-green-700 text-sm">
                {userRole === 'admin' && 'Visible to Super Admin and Owner'}
                {userRole === 'superadmin' && 'Visible to Owner'}
                {userRole === 'owner' && 'These details are visible to you only'}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
