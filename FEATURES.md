# iDeck - Complete Feature List

## 🔐 Enhanced Authentication System

### First-Time Login Flow
- Phone number + OTP verification
- Set password on first login
- Demo OTP: 123456

### Returning User Login
- Username + Phone + Password required
- Username format determines landing page
- Username structure: `SchoolID_role_additionalInfo`
  - Example: `ABCSchool_parent_5B`
  - Example: `ABCSchool_teacher_5B`
  - Example: `ABCSchool_admin`

### Role Detection
- Owner: `company_owner`
- Super Admin: `GroupName_superadmin`
- Admin: `SchoolID_admin`
- Teacher: `SchoolID_teacher_classDiv`
- Parent: `SchoolID_parent_classDiv`

## 📸 Photo Upload System

### Professional Guidelines
- Sample reference image (head + shoulders silhouette)
- Light background requirement (white, light blue, cream)
- Do's and Don'ts visual guide
- File size: Max 5MB
- Formats: JPG, PNG, JPEG
- Auto-crop guidance

### Features
- Drag and drop support
- Visual preview before upload
- Real-time validation
- Cropping suggestions

## 👨‍👩‍👧 Enhanced Parent Dashboard

### Student Search & Discovery
- Search entire school database
- Filters: Name, Admission No, Class, Division, Roll No
- Excel-like table view
- Card grid view
- Red highlighting for incomplete data
- Add students to personal dashboard
- Request edits for any student

### Personal Dashboard
- View all added children
- Complete data entry for new children
- Upload/change photos
- Request information updates
- Track edit request status

### Edit Request System
- Submit change requests with reason
- Real-time status tracking
- Approval hierarchy: Parent → Teacher

## 👨‍🏫 Enhanced Teacher Dashboard

### Approval Management
- Review parent edit requests
- Approve/Reject with comments
- Bulk actions support
- Request admin approval for own changes

### Student Management
- Excel view with sorting
- Card view with photos
- Red highlighting for incomplete data
- Bulk data import
- Individual data entry
- Class-specific filtering

### Approval Hierarchy
- Parent requests → Teacher approval
- Teacher requests → Admin approval

## 🏫 Enhanced Admin Dashboard

### Full School Management
- School-wide statistics
- Division-wise reports
- Error reports with red highlighting
- Question builder access
- Template management

### Approval System
- Review teacher edit requests
- Final approval authority
- Bulk approval options

### Permission Management (if Super Admin exists)
- Controlled by Super Admin
- Can restrict: Template editing, Question building, User management

## 👔 Enhanced Super Admin Dashboard

### Group Management
- Multi-school overview
- Consolidated reports
- Cross-school analytics

### Permission Control System
- Block/Grant admin permissions
- Control template access
- Manage question builder access
- User role management

### Features
- Question builder access
- Template standardization
- Group-wide settings

## 🏢 Enhanced Owner Dashboard

### Financial Management
- Advance payment tracking
- Multiple payment dates
- Payment history log
- Installment tracking
- Invoice generation

### School-wise View
- Individual school data access
- Excel view of all students
- Card view with photos
- Complete search and filter

### Payment Tracking Format
```
School: ABC School
Total Amount: ₹50,000
Advance Paid: ₹10,000 (Date: 01-Dec-2024)
Balance: ₹40,000
Payment 2: ₹20,000 (Date: 15-Dec-2024)
Remaining: ₹20,000
```

## 🔍 Universal Search & Sort

### Available for All Users (except Parents)
- Search by: Name, Admission Number, Roll Number, Father Name, Phone
- Sort by: Name (A-Z, Z-A), Admission Number, Roll Number, Class, Status
- Class filter dropdown (1-12)
- Division filter
- Export to Excel

### Parents
- Search entire school database
- Add students to personal view
- Limited to viewing permissions

## 🚨 Error Highlighting System

### Red Indicators for:
- Missing required fields
- Duplicate admission numbers
- Missing photos
- Incomplete phone numbers
- Invalid data formats
- Pending approvals

### Visual Cues
- Red background rows in tables
- Red border on cards
- Red status badges
- Alert icons
- Error count badges

## 📊 Data Views

### Excel View
- Sortable columns
- Inline editing
- Bulk selection
- Export functionality
- Filter by multiple criteria

### Card/Grid View
- Photo-centric display
- ID card preview
- Quick status indicators
- Touch-friendly for mobile
- Swipe gestures

## 🔄 Approval Hierarchy

### Three-Tier System
1. **Parent → Teacher**
   - Parents request edits
   - Teachers approve/reject
   
2. **Teacher → Admin**
   - Teachers request changes
   - Admins approve/reject

3. **Admin → Super Admin** (optional)
   - Admins request permission changes
   - Super Admin controls access

### Approval Features
- Request tracking
- Status notifications
- Comment/reason required
- Approval history
- Bulk approval options

## 📱 Mobile Optimization

### Responsive Features
- Touch-friendly buttons
- Swipe gestures
- Bottom sheet modals
- Sticky headers
- Optimized images
- Reduced data for mobile

### Mobile-Specific
- Collapsible menus
- Large tap targets
- Vertical scrolling priority
- Reduced form fields per screen
- Quick action buttons

## 🎨 Professional Design

### Color System
- Owner: Indigo/Purple gradient
- Super Admin: Blue/Cyan gradient
- Admin: Green/Emerald gradient
- Teacher: Orange/Amber gradient
- Parent: Pink/Rose gradient

### UI Elements
- Glassmorphism effects
- Smooth animations
- Shadow elevations
- Gradient backgrounds
- Modern cards
- Professional typography

## 🔐 Permission Matrix

| Feature | Owner | Super Admin | Admin | Teacher | Parent |
|---------|-------|-------------|-------|---------|--------|
| View All Schools | ✅ | ✅ | ❌ | ❌ | ❌ |
| View Own School | ✅ | ✅ | ✅ | ✅ | ✅ |
| Question Builder | ✅ | ✅ | ✅* | ❌ | ❌ |
| Template Editor | ✅ | ✅ | ✅* | ❌ | ❌ |
| Student Search | ✅ | ✅ | ✅ | ✅ | ✅ |
| Add Students | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edit Students | ✅ | ✅ | ✅ | ✅ | ❌** |
| Approve Edits | ✅ | ✅ | ✅ | ✅ | ❌ |
| Billing | ✅ | ✅ | ❌ | ❌ | ❌ |
| User Management | ✅ | ✅ | ✅* | ❌ | ❌ |

*If allowed by Super Admin
**Can only request edits

## 🚀 Demo Credentials

### Owner
- Username: `choicesolutions_owner`
- Phone: `9999900000`
- Password: `owner123`

### Super Admin
- Username: `ABCGroup_superadmin`
- Phone: `9999900001`
- Password: `super123`

### Admin
- Username: `ABCSchool_admin`
- Phone: `9999900002`
- Password: `admin123`

### Teacher
- Username: `ABCSchool_teacher_5B`
- Phone: `9999900003`
- Password: `teacher123`

### Parent
- Username: `ABCSchool_parent_5B`
- Phone: `9876543210`
- Password: `parent123`

## 📝 Next Steps for Production

1. **Backend Integration**
   - Real OTP service (Twilio, AWS SNS)
   - Database integration (PostgreSQL/MongoDB)
   - File storage (AWS S3, Cloudinary)
   - API endpoints

2. **Security**
   - JWT authentication
   - Rate limiting
   - Input sanitization
   - SQL injection prevention
   - XSS protection

3. **Performance**
   - Image optimization
   - Lazy loading
   - Pagination
   - Caching strategy
   - CDN integration

4. **Testing**
   - Unit tests
   - Integration tests
   - E2E tests
   - Load testing
   - Security audits
