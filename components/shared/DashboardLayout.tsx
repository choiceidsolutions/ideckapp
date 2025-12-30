import { ReactNode, useState } from 'react';
import { Button } from '../ui/button';
import { Bell, LogOut, Menu, X, Home, Users, FileText, Settings, Upload, CreditCard, Building2, ClipboardList, BookOpen, UserCircle } from 'lucide-react';
import { User } from '../../App';
import { Badge } from '../ui/badge';

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
  children: ReactNode;
  currentTab: string;
  onTabChange: (tab: string) => void;
  tabs: Array<{ id: string; label: string; icon: ReactNode }>;
  notifications?: number;
}

export default function DashboardLayout({
  user,
  onLogout,
  children,
  currentTab,
  onTabChange,
  tabs,
  notifications = 0,
}: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getHeaderInfo = () => {
    switch (user.role) {
      case 'owner':
        return {
          title: 'Choice Solutions',
          subtitle: 'Owner Panel',
          address: 'Head Office - Bangalore, Karnataka',
        };
      case 'superadmin':
        return {
          title: user.groupName || 'Group Head Office',
          subtitle: 'Super Admin Panel',
          address: 'Managing Multiple Branches',
        };
      case 'admin':
        return {
          title: user.schoolName || 'School',
          subtitle: 'Admin Panel',
          address: 'Sector 15, HSR Layout, Bangalore - 560102',
        };
      case 'teacher':
        return {
          title: user.schoolName || 'School',
          subtitle: `Teacher - Class ${user.class}${user.division}`,
          address: 'Sector 15, HSR Layout, Bangalore - 560102',
        };
      case 'parent':
        return {
          title: 'Parent Portal',
          subtitle: user.name,
          address: user.schoolName || '',
        };
      default:
        return { title: '', subtitle: '', address: '' };
    }
  };

  const headerInfo = getHeaderInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-green-50">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <div className="text-slate-900">{headerInfo.title}</div>
              <div className="text-xs text-slate-600">{headerInfo.subtitle}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 hover:bg-slate-100 rounded-lg">
              <Bell className="w-5 h-5 text-slate-600" />
              {notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                  {notifications}
                </Badge>
              )}
            </button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-slate-600"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white">
            <nav className="py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                    currentTab === tab.id
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Desktop Layout */}
      <div className="lg:flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 min-h-screen bg-white border-r border-slate-200 shadow-sm">
          {/* Logo */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
              </div>
              <div>
                <div className="text-slate-900">Choice ID</div>
                <div className="text-xs text-slate-600">Collect</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Desktop Header */}
          <header className="hidden lg:block bg-white border-b border-slate-200 shadow-sm">
            <div className="px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-slate-900 mb-1">{headerInfo.title}</h1>
                  <p className="text-sm text-slate-600">{headerInfo.subtitle}</p>
                  {headerInfo.address && (
                    <p className="text-xs text-slate-500 mt-1">{headerInfo.address}</p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
                    <Bell className="w-5 h-5 text-slate-600" />
                    {notifications > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                        {notifications}
                      </Badge>
                    )}
                  </button>
                  <Button
                    variant="outline"
                    onClick={onLogout}
                    className="gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <div className="p-4 lg:p-8">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation - Only for Parent */}
      {user.role === 'parent' && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg">
          <nav className="flex justify-around py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                  currentTab === tab.id
                    ? 'text-blue-600'
                    : 'text-slate-600'
                }`}
              >
                {tab.icon}
                <span className="text-xs">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
