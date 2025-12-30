import { useState } from 'react';
import { User } from '../../App';
import DashboardLayout from '../shared/DashboardLayout';
import { Home, Building2, CreditCard, Users, FileText, Settings, Upload } from 'lucide-react';
import OwnerOverview from './OwnerOverview';
import OwnerReports from './OwnerReports';
import OwnerBilling from './OwnerBilling';
import OwnerInstitutions from './OwnerInstitutions';
import OwnerLogins from './OwnerLogins';
import OwnerTemplates from './OwnerTemplates';
import OwnerDesigns from './OwnerDesigns';

interface OwnerDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function OwnerDashboard({ user, onLogout }: OwnerDashboardProps) {
  const [currentTab, setCurrentTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'institutions', label: 'Institutions', icon: <Building2 className="w-5 h-5" /> },
    { id: 'logins', label: 'Manage Logins', icon: <Users className="w-5 h-5" /> },
    { id: 'templates', label: 'Templates', icon: <FileText className="w-5 h-5" /> },
    { id: 'designs', label: 'Designs', icon: <Upload className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (currentTab) {
      case 'overview':
        return <OwnerOverview />;
      case 'reports':
        return <OwnerReports />;
      case 'billing':
        return <OwnerBilling />;
      case 'institutions':
        return <OwnerInstitutions />;
      case 'logins':
        return <OwnerLogins />;
      case 'templates':
        return <OwnerTemplates />;
      case 'designs':
        return <OwnerDesigns />;
      default:
        return <OwnerOverview />;
    }
  };

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      currentTab={currentTab}
      onTabChange={setCurrentTab}
      tabs={tabs}
      notifications={5}
    >
      {renderContent()}
    </DashboardLayout>
  );
}
