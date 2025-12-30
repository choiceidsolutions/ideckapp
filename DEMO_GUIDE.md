# Choice ID Collect - Demo Guide

## Overview
A comprehensive school ID card data collection system with 5 role-based dashboards, built with React, TypeScript, Tailwind CSS, and Shadcn/ui components.

## Demo Credentials

### Owner (Company Level)
- **Username:** `choicesolutionsowner` or `vcrowner`
- **Password:** `owner123`
- **Access:** All schools, billing, templates, designs, complete reports

### Super Admin (Group Head Office)
- **Username:** `ABCGroup` or `head@abc`
- **Password:** `super123`
- **Access:** Multiple branch schools under ABC Group, group-level reports

### Admin (Single School)
- **Username:** `ABCSchool`
- **Password:** `admin123`
- **Access:** ABC International School data, student management, login creation

### Teacher (Class Level)
- **Username:** `ABCTeacher5B`
- **Password:** `teacher123`
- **Access:** Class 5B students only, edit request approvals

### Parent (Mobile-First)
- **Username:** `ABCParent5B`
- **Password:** `parent123`
- **Access:** Child's form only, simple data entry

## Key Features

### 🔐 Auto Role Detection
- Login automatically detects role from username pattern
- Instant redirect to correct dashboard
- No role selection needed

### 📊 Role-Specific Dashboards

#### Owner Dashboard
- Company-wide statistics and reports
- School-wise progress tracking
- Billing management with invoice editor
- Institution management (add schools/groups)
- Bulk login creation for all roles
- Form template builder (drag-drop fields)
- ID card & lanyard design library
- Edit request approvals

#### Super Admin Dashboard
- Group-level statistics
- Branch school management
- Group reports and progress tracking
- Template usage and light editing
- Design selection for branch schools
- Deadline management

#### Admin Dashboard
- School-level statistics
- Class-wise progress breakdown
- Student data management
- Bulk import functionality
- Teacher & parent login creation
- School setup wizard
- Edit request handling

#### Teacher Dashboard
- Class-specific statistics
- Student list for assigned class
- Data entry for class students
- Parent edit request approvals
- Bulk/single student addition

#### Parent Dashboard (Mobile-First)
- Ultra-simple form interface
- Dynamic form fields
- Photo upload with crop guide
- Live ID card preview
- Submit confirmation
- Edit request system

### 🎨 Design Features

#### Theme
- Primary: Soft Blue (#2563EB, #3B82F6)
- Accent: Green (#10B981)
- Indian education aesthetic
- Generous padding and spacing
- Large touch targets for mobile

#### Mobile-First Design
- Responsive layouts for all screens
- Bottom navigation for mobile (parent)
- Sticky submit buttons
- Optimized touch interactions
- Mobile menu with overlay

#### Components
- Beautiful stat cards with icons
- Searchable, sortable data tables
- Progress bars everywhere
- Real-time ID card preview
- Photo cropper with frame overlay
- Toast notifications
- Modal dialogs

### 📸 Photo Upload
- Modal with upload interface
- ID frame overlay guide
- Rotation controls
- Guidelines display
- File size validation
- Real-time preview

### 💳 ID Card Preview
- Front and back views
- School branding
- Student photo
- All details formatted
- Realistic card design
- Print-ready layout

### 📈 Data Management
- Searchable tables
- Sortable columns
- Export to Excel
- Progress tracking
- Error highlighting
- Status badges

### 🔔 Notifications
- Toast notifications
- Edit request alerts
- Success confirmations
- Error messages
- Bell icon with count

### 🎯 Key Workflows

#### Parent Flow
1. Login with credentials
2. See child's form
3. Fill all required fields
4. Upload & crop photo
5. Preview ID card
6. Submit form
7. View confirmation
8. Request edits if needed

#### Teacher Flow
1. Login to class dashboard
2. View class progress
3. Review parent submissions
4. Approve/reject edit requests
5. Add missing students
6. Export class data

#### Admin Flow
1. View school overview
2. Monitor class-wise progress
3. Manage all student data
4. Handle bulk imports
5. Create teacher/parent logins
6. Approve edit requests
7. Configure school settings

#### Owner Flow
1. Monitor all schools
2. Track company-wide progress
3. Manage billing & invoices
4. Create templates
5. Upload designs
6. Manage institutions
7. Generate reports

## Technical Stack
- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Shadcn/ui
- **Icons:** Lucide React
- **Notifications:** Sonner
- **State Management:** React useState/localStorage
- **Routing:** Role-based conditional rendering

## Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Mock Data
- 5 Schools (including 2 in ABC Group)
- 4 Students in ABC International School
- 2 Edit requests pending
- Complete billing records
- Template library
- Design gallery

## Future Enhancements (Production)
- Supabase backend integration
- Real-time updates
- File upload to cloud storage
- Advanced photo cropping (react-easy-crop)
- Bulk Excel import with SheetJS
- PDF generation for quotations
- Email notifications
- SMS integration
- Duplicate detection algorithms
- Advanced reporting & analytics
- Multi-language support
- Offline mode support

## Notes
- All credentials are demo/test only
- Data persists in localStorage
- No real backend (frontend prototype)
- Images use placeholder sources
- Fully responsive design
- Production-ready UI/UX
