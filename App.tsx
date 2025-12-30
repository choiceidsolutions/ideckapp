import { useState } from "react";
import LoginPage from "./components/LoginPage";
import OwnerDashboard from "./components/OwnerDashboard";
import SuperAdminDashboard from "./components/SuperAdminDashboard";
import AdminDashboard from "./components/AdminDashboard";
import TeacherDashboard from "./components/TeacherDashboard";
import ParentDashboard from "./components/ParentDashboard";

export type UserRole =
  | "owner"
  | "superadmin"
  | "admin"
  | "teacher"
  | "parent"
  | null;

export interface User {
  username: string;
  role: UserRole;
  institutionName?: string;
  groupName?: string;
  className?: string;
  division?: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {currentUser.role === "owner" && (
        <OwnerDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
      {currentUser.role === "superadmin" && (
        <SuperAdminDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
      {currentUser.role === "admin" && (
        <AdminDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
      {currentUser.role === "teacher" && (
        <TeacherDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
      {currentUser.role === "parent" && (
        <ParentDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}