# Integration Guide - New Features

## How to Add New Components to Existing Dashboards

---

## 1. **School Details Form**

### Add to Admin Dashboard:
```tsx
import SchoolDetailsForm from './components/SchoolDetailsForm';

// In Admin Dashboard, add a new tab:
<TabsTrigger value="school-details">
  <Building2 className="w-4 h-4" />
  School Details
</TabsTrigger>

// In tab content:
<TabsContent value="school-details">
  <SchoolDetailsForm 
    userRole="admin"
    onSave={(details) => {
      console.log('Saved:', details);
      // Save to backend
    }}
  />
</TabsContent>
```

### Add to SuperAdmin & Owner Dashboard:
Same as above, just change `userRole="superadmin"` or `userRole="owner"`

---

## 2. **Data Collection Lock System**

### Add to Owner Dashboard:
```tsx
import DataCollectionLockSystem from './components/DataCollectionLockSystem';

// Define lock status (get from backend or state)
const [lockStatus, setLockStatus] = useState({
  isLocked: false,
  lockedBy: '',
  lockedDate: '',
  deadline: '',
  reason: '',
});

// In a new tab or section:
<TabsContent value="data-lock">
  <DataCollectionLockSystem
    userRole="owner"
    lockStatus={lockStatus}
    onLock={(deadline, reason) => {
      setLockStatus({
        isLocked: true,
        lockedBy: 'Owner Name',
        lockedDate: new Date().toISOString(),
        deadline,
        reason,
      });
    }}
    onUnlock={() => {
      setLockStatus({...lockStatus, isLocked: false});
    }}
    onApproveExtension={(requestId) => {
      console.log('Approved:', requestId);
      // Update backend
    }}
    onRejectExtension={(requestId) => {
      console.log('Rejected:', requestId);
      // Update backend
    }}
  />
</TabsContent>
```

### Add to Admin/SuperAdmin Dashboard:
```tsx
<DataCollectionLockSystem
  userRole="admin" // or "superadmin"
  lockStatus={lockStatus}
  onRequestExtension={(newDeadline, reason) => {
    console.log('Extension requested:', newDeadline, reason);
    // Send to backend/owner
  }}
/>
```

---

## 3. **Teacher Profile Entry**

### Add to Teacher Dashboard:
```tsx
import TeacherProfileEntry from './components/TeacherProfileEntry';

// Add a new tab:
<TabsTrigger value="my-profile">
  <User className="w-4 h-4" />
  My Profile
</TabsTrigger>

// Tab content:
<TabsContent value="my-profile">
  <TeacherProfileEntry
    teacherName={user.username}
    onSave={(profileData) => {
      console.log('Profile saved:', profileData);
      // Save to backend for staff ID card
    }}
  />
</TabsContent>
```

---

## 4. **Template Selection System**

### Add to Admin Dashboard:
```tsx
import TemplateSelectionSystem from './components/TemplateSelectionSystem';

// Add as main overview or separate tab:
<TabsContent value="templates">
  <TemplateSelectionSystem
    onTemplateSelect={(templateId) => {
      console.log('Viewing:', templateId);
      // Navigate to filtered view
      setActiveTemplate(templateId);
    }}
    onAddData={(templateId) => {
      console.log('Adding to:', templateId);
      // Open appropriate entry form
      setShowAddForm(true);
      setActiveTemplate(templateId);
    }}
  />
</TabsContent>
```

---

## 5. **Attractive Backgrounds**

### Wrap Each Dashboard:
```tsx
import AttractiveBackground from './components/AttractiveBackground';

// Wrap dashboard content:
export default function OwnerDashboard({ user, onLogout }: Props) {
  return (
    <AttractiveBackground variant="owner">
      {/* Existing dashboard content */}
      <header>...</header>
      <main>...</main>
    </AttractiveBackground>
  );
}
```

### For Each Role:
- Owner: `variant="owner"`
- Super Admin: `variant="superadmin"`
- Admin: `variant="admin"`
- Teacher: `variant="teacher"`
- Parent: `variant="parent"`

---

## 6. **Reorganize Data Entry Buttons**

### Current Structure:
```tsx
<Button>Bulk Upload</Button>
<Button>Add Student</Button>
```

### New Structure:
```tsx
{/* Primary: Single Entry (Always on top) */}
<Card className="mb-4">
  <CardContent className="pt-6">
    <Button 
      onClick={() => setShowSingleEntry(true)}
      className="w-full gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-lg py-6"
    >
      <UserPlus className="w-5 h-5" />
      Add Individual Student
    </Button>
  </CardContent>
</Card>

{/* Secondary: Bulk Upload (Below, Admin+ only) */}
{(userRole === 'admin' || userRole === 'superadmin' || userRole === 'owner') && (
  <Card>
    <CardContent className="pt-6">
      <Button 
        onClick={() => setShowBulkUpload(true)}
        variant="outline"
        className="w-full gap-2"
      >
        <Upload className="w-4 h-4" />
        Bulk Upload (Excel)
      </Button>
    </CardContent>
  </Card>
)}
```

---

## 7. **Lock Status Indicator**

### Add to All Dashboards (Top Banner):
```tsx
import { Lock, AlertCircle } from 'lucide-react';

{lockStatus.isLocked && (
  <Alert className="bg-red-50 border-red-300 mb-6">
    <Lock className="w-5 h-5 text-red-600" />
    <AlertDescription className="text-red-900">
      <strong>Data Collection Locked</strong> - 
      Viewing only. No new entries allowed until {new Date(lockStatus.deadline).toLocaleDateString()}
    </AlertDescription>
  </Alert>
)}
```

### Disable Forms When Locked:
```tsx
<Button 
  onClick={() => setShowAddForm(true)}
  disabled={lockStatus.isLocked}
  className="..."
>
  Add Student
</Button>

{lockStatus.isLocked && (
  <p className="text-red-600 text-sm mt-2">
    Data entry disabled. Contact owner for extension.
  </p>
)}
```

---

## 8. **Complete Teacher Dashboard Integration**

### Full Example:
```tsx
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import AttractiveBackground from './components/AttractiveBackground';
import TeacherProfileEntry from './components/TeacherProfileEntry';
import DataCollectionLockSystem from './components/DataCollectionLockSystem';

export default function TeacherDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [lockStatus, setLockStatus] = useState({ isLocked: false });

  return (
    <AttractiveBackground variant="teacher">
      <header>...</header>
      
      {/* Lock Status Banner */}
      {lockStatus.isLocked && (
        <Alert className="bg-red-50 border-red-300">
          <Lock className="w-5 h-5 text-red-600" />
          <AlertDescription>Data collection is locked...</AlertDescription>
        </Alert>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">My Class</TabsTrigger>
          <TabsTrigger value="all-students">All Students</TabsTrigger>
          <TabsTrigger value="my-profile">My Profile</TabsTrigger>
          <TabsTrigger value="requests">Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          {/* Existing class students */}
        </TabsContent>

        <TabsContent value="all-students">
          {/* All school students with filters */}
        </TabsContent>

        <TabsContent value="my-profile">
          <TeacherProfileEntry
            teacherName={user.username}
            onSave={(data) => console.log('Saved', data)}
          />
        </TabsContent>

        <TabsContent value="requests">
          {/* Edit requests */}
        </TabsContent>
      </Tabs>
    </AttractiveBackground>
  );
}
```

---

## 9. **Complete Admin Dashboard Integration**

### Full Example:
```tsx
import TemplateSelectionSystem from './components/TemplateSelectionSystem';
import SchoolDetailsForm from './components/SchoolDetailsForm';
import DataCollectionLockSystem from './components/DataCollectionLockSystem';
import AttractiveBackground from './components/AttractiveBackground';

export default function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('templates');
  const [lockStatus, setLockStatus] = useState({ isLocked: false });

  return (
    <AttractiveBackground variant="admin">
      <header>...</header>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="templates">Data Entry</TabsTrigger>
          <TabsTrigger value="school-details">School Details</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="templates">
          <TemplateSelectionSystem
            onTemplateSelect={(id) => console.log('Selected:', id)}
            onAddData={(id) => console.log('Add to:', id)}
          />
        </TabsContent>

        <TabsContent value="school-details">
          <SchoolDetailsForm
            userRole="admin"
            onSave={(details) => console.log('Saved:', details)}
          />
        </TabsContent>

        <TabsContent value="reports">
          {/* Reports */}
        </TabsContent>
      </Tabs>
    </AttractiveBackground>
  );
}
```

---

## 10. **State Management Recommendations**

### For Lock Status:
```tsx
// Use Context or Redux for global lock status
import { createContext, useContext, useState } from 'react';

const LockContext = createContext();

export function LockProvider({ children }) {
  const [lockStatus, setLockStatus] = useState({
    isLocked: false,
    lockedBy: '',
    lockedDate: '',
    deadline: '',
    reason: '',
  });

  return (
    <LockContext.Provider value={{ lockStatus, setLockStatus }}>
      {children}
    </LockContext.Provider>
  );
}

export const useLockStatus = () => useContext(LockContext);
```

### In Dashboards:
```tsx
import { useLockStatus } from './contexts/LockContext';

function Dashboard() {
  const { lockStatus, setLockStatus } = useLockStatus();
  // Use lockStatus throughout
}
```

---

## 11. **Backend Integration Points**

### API Endpoints Needed:

**School Details:**
```
POST   /api/school-details
GET    /api/school-details/:schoolId
PUT    /api/school-details/:schoolId
```

**Lock System:**
```
POST   /api/data-lock/lock
POST   /api/data-lock/unlock
POST   /api/data-lock/request-extension
GET    /api/data-lock/status
PUT    /api/data-lock/approve-extension/:requestId
PUT    /api/data-lock/reject-extension/:requestId
```

**Teacher Profile:**
```
POST   /api/teacher-profile
GET    /api/teacher-profile/:teacherId
PUT    /api/teacher-profile/:teacherId
```

**Templates:**
```
GET    /api/templates
POST   /api/templates/:templateId/data
GET    /api/templates/:templateId/data
```

---

## 12. **Testing Checklist**

### School Details Form:
- [ ] Can enter all fields
- [ ] Photo uploads successfully (max 2MB)
- [ ] Save button works
- [ ] Edit mode toggles correctly
- [ ] Visibility rules work (Admin → SuperAdmin → Owner)

### Lock System:
- [ ] Owner can lock
- [ ] Owner can unlock
- [ ] Admin/SuperAdmin can request extension
- [ ] Owner can approve/reject extensions
- [ ] Locked state disables entry forms
- [ ] Data viewing still works when locked

### Teacher Profile:
- [ ] All fields save correctly
- [ ] Photo uploads (max 1MB)
- [ ] Preview shows all data
- [ ] Admin can view teacher profiles

### Template System:
- [ ] All 4 templates display
- [ ] Stats show correctly
- [ ] Add New opens appropriate form
- [ ] View All filters by template

### Backgrounds:
- [ ] Animations run smoothly
- [ ] No performance issues
- [ ] Correct colors per role
- [ ] Mobile responsive

---

## 13. **Progressive Enhancement**

### Phase 1 (Immediate):
1. Add AttractiveBackground to all dashboards
2. Reorganize single/bulk entry buttons
3. Add PhotoCropReference to existing forms

### Phase 2 (Week 1):
1. Integrate School Details Form
2. Add Teacher Profile Entry
3. Implement Template Selection

### Phase 3 (Week 2):
1. Implement Lock System
2. Add extension request workflow
3. Connect to backend APIs

### Phase 4 (Polish):
1. Add analytics
2. Performance optimization
3. Advanced features
4. User feedback integration

---

## 14. **Quick Start Command**

### To Use These Components:

```tsx
// 1. Import what you need
import AttractiveBackground from './components/AttractiveBackground';
import SchoolDetailsForm from './components/SchoolDetailsForm';
import DataCollectionLockSystem from './components/DataCollectionLockSystem';
import TeacherProfileEntry from './components/TeacherProfileEntry';
import TemplateSelectionSystem from './components/TemplateSelectionSystem';

// 2. Wrap your dashboard
<AttractiveBackground variant="owner">
  {/* Your content */}
</AttractiveBackground>

// 3. Add components where needed
<SchoolDetailsForm userRole="owner" onSave={handleSave} />
<DataCollectionLockSystem userRole="owner" lockStatus={status} ... />
<TeacherProfileEntry teacherName="John" onSave={handleSave} />
<TemplateSelectionSystem onTemplateSelect={...} onAddData={...} />
```

---

## 15. **Troubleshooting**

### Issue: Animations not working
**Solution**: Ensure `/styles/globals.css` has the keyframes

### Issue: Background colors not showing
**Solution**: Check Tailwind purge settings, add color classes to safelist

### Issue: Lock status not persisting
**Solution**: Implement proper state management (Context/Redux)

### Issue: Photos not uploading
**Solution**: Check file size validation, MIME type restrictions

---

## 🎉 **Ready to Go!**

All components are production-ready and can be integrated into existing dashboards with minimal changes. Follow the examples above for smooth integration.
