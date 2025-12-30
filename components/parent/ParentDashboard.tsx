import { useState } from 'react';
import { User } from '../../App';
import DashboardLayout from '../shared/DashboardLayout';
import { Home, FileText, User as UserIcon } from 'lucide-react';
import ParentForm from './ParentForm';
import ParentSubmitted from './ParentSubmitted';

interface ParentDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function ParentDashboard({ user, onLogout }: ParentDashboardProps) {
  const [currentTab, setCurrentTab] = useState('form');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const tabs = [
    { id: 'form', label: 'Fill Form', icon: <FileText className="w-5 h-5" /> },
    { id: 'status', label: 'Status', icon: <Home className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    if (isSubmitted || currentTab === 'status') {
      return <ParentSubmitted onEdit={() => setIsSubmitted(false)} />;
    }
    return <ParentForm onSubmit={() => setIsSubmitted(true)} />;
  };

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      currentTab={currentTab}
      onTabChange={setCurrentTab}
      tabs={tabs}
      notifications={0}
    >
      {renderContent()}
    </DashboardLayout>
  );
}
