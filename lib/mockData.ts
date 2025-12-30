// Mock data for the prototype

export interface School {
  id: string;
  name: string;
  address: string;
  groupId?: string;
  groupName?: string;
  totalStudents: number;
  submitted: number;
  remaining: number;
  errors: number;
  principalSign?: string;
  schoolLogo?: string;
  cardDesign?: string;
  designLocked: boolean;
}

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  class: string;
  division: string;
  fatherName: string;
  motherName: string;
  dob: string;
  bloodGroup: string;
  address: string;
  phone: string;
  photo?: string;
  schoolId: string;
  submitted: boolean;
  hasError: boolean;
  errorMessage?: string;
}

export interface EditRequest {
  id: string;
  studentId: string;
  studentName: string;
  requestedBy: string;
  role: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  schoolId: string;
  class: string;
}

export interface Template {
  id: string;
  name: string;
  fields: TemplateField[];
  createdBy: string;
  isActive: boolean;
}

export interface TemplateField {
  id: string;
  type: 'text' | 'number' | 'date' | 'dropdown' | 'textarea' | 'phone' | 'email' | 'file';
  label: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
  helpText?: string;
}

export interface BillingRecord {
  id: string;
  schoolId: string;
  schoolName: string;
  items: BillingItem[];
  quotationPdf?: string;
  totalAmount: number;
  advancePaid: number;
  balance: number;
  paymentDate?: string;
  advanceDate?: string;
}

export interface BillingItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export const mockSchools: School[] = [
  {
    id: 'sch1',
    name: 'ABC International School',
    address: 'Sector 15, HSR Layout, Bangalore - 560102',
    groupId: 'grp1',
    groupName: 'ABC Group of Schools',
    totalStudents: 850,
    submitted: 620,
    remaining: 230,
    errors: 15,
    designLocked: true,
  },
  {
    id: 'sch2',
    name: 'ABC Public School - Branch 2',
    address: 'Whitefield Main Road, Bangalore - 560066',
    groupId: 'grp1',
    groupName: 'ABC Group of Schools',
    totalStudents: 620,
    submitted: 580,
    remaining: 40,
    errors: 8,
    designLocked: true,
  },
  {
    id: 'sch3',
    name: 'Delhi Public School',
    address: 'MG Road, Mumbai - 400001',
    totalStudents: 1200,
    submitted: 950,
    remaining: 250,
    errors: 22,
    designLocked: false,
  },
  {
    id: 'sch4',
    name: 'St. Mary\'s Convent',
    address: 'Church Street, Pune - 411001',
    totalStudents: 480,
    submitted: 455,
    remaining: 25,
    errors: 5,
    designLocked: false,
  },
  {
    id: 'sch5',
    name: 'VCR Model School',
    address: 'Anna Nagar, Chennai - 600040',
    totalStudents: 720,
    submitted: 680,
    remaining: 40,
    errors: 12,
    designLocked: false,
  },
];

export const mockStudents: Student[] = [
  {
    id: 'std1',
    admissionNo: 'ABC2024001',
    name: 'Aarav Kumar',
    class: '5',
    division: 'B',
    fatherName: 'Rajesh Kumar',
    motherName: 'Priya Kumar',
    dob: '2014-05-15',
    bloodGroup: 'O+',
    address: 'Flat 301, Green Park, HSR Layout, Bangalore',
    phone: '9876543210',
    schoolId: 'sch1',
    submitted: true,
    hasError: false,
  },
  {
    id: 'std2',
    admissionNo: 'ABC2024002',
    name: 'Diya Sharma',
    class: '5',
    division: 'B',
    fatherName: 'Amit Sharma',
    motherName: 'Sunita Sharma',
    dob: '2014-08-22',
    bloodGroup: 'A+',
    address: 'House 15, Bellandur, Bangalore',
    phone: '9876543211',
    schoolId: 'sch1',
    submitted: true,
    hasError: false,
  },
  {
    id: 'std3',
    admissionNo: 'ABC2024003',
    name: 'Arjun Patel',
    class: '5',
    division: 'B',
    fatherName: 'Vikram Patel',
    motherName: 'Meena Patel',
    dob: '2014-03-10',
    bloodGroup: 'B+',
    address: 'Villa 22, Whitefield, Bangalore',
    phone: '9876543212',
    schoolId: 'sch1',
    submitted: false,
    hasError: true,
    errorMessage: 'Photo not uploaded',
  },
  {
    id: 'std4',
    admissionNo: 'ABC2024004',
    name: 'Ananya Reddy',
    class: '5',
    division: 'B',
    fatherName: 'Kiran Reddy',
    motherName: 'Lakshmi Reddy',
    dob: '2014-11-30',
    bloodGroup: 'AB+',
    address: 'Apartment 501, Marathahalli, Bangalore',
    phone: '9876543213',
    schoolId: 'sch1',
    submitted: false,
    hasError: false,
  },
];

export const mockEditRequests: EditRequest[] = [
  {
    id: 'req1',
    studentId: 'std1',
    studentName: 'Aarav Kumar',
    requestedBy: 'ABCParent5B',
    role: 'parent',
    reason: 'Need to update phone number',
    status: 'pending',
    createdAt: '2024-11-26T10:30:00',
    schoolId: 'sch1',
    class: '5B',
  },
  {
    id: 'req2',
    studentId: 'std2',
    studentName: 'Diya Sharma',
    requestedBy: 'ABCParent5B',
    role: 'parent',
    reason: 'Correct spelling of mother\'s name',
    status: 'pending',
    createdAt: '2024-11-26T14:15:00',
    schoolId: 'sch1',
    class: '5B',
  },
];

export const mockTemplates: Template[] = [
  {
    id: 'temp1',
    name: 'Standard School ID Form',
    createdBy: 'owner',
    isActive: true,
    fields: [
      { id: 'f1', type: 'text', label: 'Admission Number', required: true, placeholder: 'Enter admission number' },
      { id: 'f2', type: 'text', label: 'Student Name', required: true, placeholder: 'Full name as per records' },
      { id: 'f3', type: 'dropdown', label: 'Class', required: true, options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
      { id: 'f4', type: 'dropdown', label: 'Division', required: true, options: ['A', 'B', 'C', 'D'] },
      { id: 'f5', type: 'text', label: 'Father Name', required: true, placeholder: 'Father\'s full name' },
      { id: 'f6', type: 'text', label: 'Mother Name', required: true, placeholder: 'Mother\'s full name' },
      { id: 'f7', type: 'date', label: 'Date of Birth', required: true },
      { id: 'f8', type: 'dropdown', label: 'Blood Group', required: false, options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
      { id: 'f9', type: 'textarea', label: 'Address', required: true, placeholder: 'Complete residential address' },
      { id: 'f10', type: 'phone', label: 'Contact Number', required: true, placeholder: '10 digit mobile number' },
      { id: 'f11', type: 'file', label: 'Student Photo', required: true, helpText: 'Passport size photo with white background' },
    ],
  },
];

export const mockBilling: BillingRecord[] = [
  {
    id: 'bill1',
    schoolId: 'sch1',
    schoolName: 'ABC International School',
    items: [
      { description: 'ID Cards (850 students)', quantity: 850, rate: 45, amount: 38250 },
      { description: 'Lanyards', quantity: 850, rate: 15, amount: 12750 },
      { description: 'Setup Charges', quantity: 1, rate: 2000, amount: 2000 },
    ],
    totalAmount: 53000,
    advancePaid: 25000,
    balance: 28000,
    advanceDate: '2024-10-15',
  },
  {
    id: 'bill2',
    schoolId: 'sch2',
    schoolName: 'ABC Public School - Branch 2',
    items: [
      { description: 'ID Cards (620 students)', quantity: 620, rate: 45, amount: 27900 },
      { description: 'Lanyards', quantity: 620, rate: 15, amount: 9300 },
    ],
    totalAmount: 37200,
    advancePaid: 20000,
    balance: 17200,
    advanceDate: '2024-10-20',
  },
];

// Mock login credentials
export const mockUsers: Record<string, any> = {
  // Owner
  'choicesolutionsowner': { password: 'owner123', role: 'owner', name: 'Choice Solutions Owner' },
  'vcrowner': { password: 'owner123', role: 'owner', name: 'VCR Owner' },
  
  // SuperAdmin
  'ABCGroup': { password: 'super123', role: 'superadmin', name: 'ABC Group Head Office', groupId: 'grp1', groupName: 'ABC Group of Schools' },
  'head@abc': { password: 'super123', role: 'superadmin', name: 'ABC Group Head Office', groupId: 'grp1', groupName: 'ABC Group of Schools' },
  
  // Admin
  'ABCSchool': { password: 'admin123', role: 'admin', name: 'School Admin', schoolId: 'sch1', schoolName: 'ABC International School' },
  
  // Teacher
  'ABCTeacher5B': { password: 'teacher123', role: 'teacher', name: 'Teacher - Class 5B', schoolId: 'sch1', schoolName: 'ABC International School', class: '5', division: 'B' },
  
  // Parent
  'ABCParent5B': { password: 'parent123', role: 'parent', name: 'Rajesh Kumar (Parent)', schoolId: 'sch1', schoolName: 'ABC International School', childrenIds: ['std1'] },
};