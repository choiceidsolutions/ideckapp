import { useState } from 'react';
import { User, UserRole } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Building2, GraduationCap, Users, UserCog, UserCircle, ArrowRight, Shield } from 'lucide-react';
import logo from 'figma:asset/e48fdac73cf1a2e01ed67e68cdca68e17e2b2e69.png';
import heroImage from 'figma:asset/de163ab49a077e24451648c680eaf51ee81ba727.png';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

// Mock database for users
const userDatabase = {
  // Format: schoolId_role
  'choicesolutions_owner': { password: 'owner123', phone: '9999900000', role: 'owner' as UserRole, name: 'Choice Solutions' },
  'ABCGroup_superadmin': { password: 'super123', phone: '9999900001', role: 'superadmin' as UserRole, groupName: 'ABC Group of Schools' },
  'ABCSchool_admin': { password: 'admin123', phone: '9999900002', role: 'admin' as UserRole, institutionName: 'ABC School', schoolId: 'ABCSchool' },
  'ABCSchool_teacher_5B': { password: 'teacher123', phone: '9999900003', role: 'teacher' as UserRole, institutionName: 'ABC School', className: '5', division: 'B', schoolId: 'ABCSchool' },
  'ABCSchool_parent_5B': { password: 'parent123', phone: '9876543210', role: 'parent' as UserRole, institutionName: 'ABC School', className: '5', division: 'B', schoolId: 'ABCSchool' },
  'XYZSchool_admin': { password: 'admin123', phone: '9999900004', role: 'admin' as UserRole, institutionName: 'XYZ International School', schoolId: 'XYZSchool' },
};

type LoginMode = 'returning' | 'firstTime' | 'otp';

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [loginMode, setLoginMode] = useState<LoginMode>('returning');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleReturningLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const userRecord = userDatabase[username as keyof typeof userDatabase];
    
    if (!userRecord) {
      setError('Invalid credentials');
      return;
    }

    if (userRecord.phone !== phone) {
      setError('Phone number does not match');
      return;
    }

    if (userRecord.password !== password) {
      setError('Invalid password');
      return;
    }

    // Parse username to extract school and role
    const [schoolId, role, ...extra] = username.split('_');
    
    const user: User = {
      username,
      role: userRecord.role,
      institutionName: userRecord.institutionName,
      groupName: userRecord.groupName,
      className: userRecord.className,
      division: userRecord.division,
    };

    onLogin(user);
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const userRecord = userDatabase[username as keyof typeof userDatabase];
    
    if (!userRecord) {
      setError('Username not found in system');
      return;
    }

    if (userRecord.phone !== phone) {
      setError('Phone number does not match records');
      return;
    }

    // Simulate OTP sending
    setOtpSent(true);
    setSuccess(`OTP sent to ${phone.slice(0, 4)}****${phone.slice(-2)}`);
    setLoginMode('otp');
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock OTP verification (in production, verify with backend)
    if (otp !== '123456') {
      setError('Invalid OTP. Use 123456 for demo');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setSuccess('Password set successfully! Please login with your credentials.');
    setTimeout(() => {
      setLoginMode('returning');
      setPassword(newPassword);
      setOtp('');
      setNewPassword('');
      setConfirmPassword('');
      setOtpSent(false);
      setSuccess('');
    }, 2000);
  };

  const roleIcons = [
    { icon: Building2, label: 'Owner', color: 'from-indigo-500 to-purple-600', textColor: 'text-indigo-600' },
    { icon: UserCog, label: 'Super Admin', color: 'from-blue-500 to-cyan-600', textColor: 'text-blue-600' },
    { icon: GraduationCap, label: 'Admin', color: 'from-green-500 to-emerald-600', textColor: 'text-green-600' },
    { icon: Users, label: 'Teacher', color: 'from-orange-500 to-amber-600', textColor: 'text-orange-600' },
    { icon: UserCircle, label: 'Parent', color: 'from-pink-500 to-rose-600', textColor: 'text-pink-600' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-blue-500 to-cyan-500 p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side - Hero Image */}
        <div className="hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <img src={heroImage} alt="Students with ID Cards" className="w-full h-auto rounded-2xl shadow-2xl" />
            <div className="mt-6 text-center">
              <img src={logo} alt="iDeck Logo" className="h-16 mx-auto mb-4" />
              <h2 className="text-white mb-2">iDeck ID Collection System</h2>
              <p className="text-white/90">Streamline your school's ID card data collection with ease</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="space-y-6">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-6">
            <img src={logo} alt="iDeck Logo" className="h-20 mx-auto mb-4" />
            <h1 className="text-white">iDeck</h1>
            <p className="text-white/90">ID Collection System</p>
          </div>

          {/* Login Mode Toggle */}
          <div className="flex gap-2 bg-white/20 backdrop-blur-sm p-2 rounded-xl">
            <Button
              onClick={() => setLoginMode('returning')}
              className={`flex-1 ${
                loginMode === 'returning'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'bg-transparent text-white hover:bg-white/10'
              }`}
            >
              Returning User
            </Button>
            <Button
              onClick={() => {
                setLoginMode('firstTime');
                setError('');
                setSuccess('');
              }}
              className={`flex-1 ${
                loginMode === 'firstTime'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'bg-transparent text-white hover:bg-white/10'
              }`}
            >
              First Time Login
            </Button>
          </div>

          {/* Login Card */}
          <Card className="shadow-2xl border-white/20 bg-white/95 backdrop-blur-sm">
            <CardHeader className="space-y-1">
              <CardTitle className="text-slate-800 flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-600" />
                {loginMode === 'returning' ? 'Sign In' : loginMode === 'otp' ? 'Verify OTP' : 'First Time Setup'}
              </CardTitle>
              <CardDescription>
                {loginMode === 'returning' 
                  ? 'Enter your credentials to access your dashboard'
                  : loginMode === 'otp'
                  ? 'Enter the OTP sent to your phone and set your password'
                  : 'Enter your assigned username and phone number'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Returning User Login */}
              {loginMode === 'returning' && (
                <form onSubmit={handleReturningLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-slate-700">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="e.g., ABCSchool_parent_5B"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="border-slate-300 focus:border-blue-500"
                    />
                    <p className="text-xs text-slate-500">Format: SchoolID_role (e.g., ABCSchool_parent)</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-700">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="10 digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      maxLength={10}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-700">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                      {error}
                    </div>
                  )}

                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg">
                    Sign In
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}

              {/* First Time Login */}
              {loginMode === 'firstTime' && (
                <form onSubmit={handleSendOTP} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username-new" className="text-slate-700">Assigned Username</Label>
                    <Input
                      id="username-new"
                      type="text"
                      placeholder="e.g., ABCSchool_parent_5B"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="border-slate-300 focus:border-blue-500"
                    />
                    <p className="text-xs text-slate-500">Contact your school admin for your username</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone-new" className="text-slate-700">Registered Phone Number</Label>
                    <Input
                      id="phone-new"
                      type="tel"
                      placeholder="10 digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      maxLength={10}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                      {success}
                    </div>
                  )}

                  <Button type="submit" className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg">
                    Send OTP
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}

              {/* OTP Verification & Password Setup */}
              {loginMode === 'otp' && (
                <form onSubmit={handleVerifyOTP} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-slate-700">Enter OTP</Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="6 digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                      maxLength={6}
                      className="border-slate-300 focus:border-blue-500 text-center text-2xl tracking-widest"
                    />
                    <p className="text-xs text-slate-500">Demo OTP: 123456</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="new-password" className="text-slate-700">Set New Password</Label>
                    <Input
                      id="new-password"
                      type="password"
                      placeholder="Minimum 6 characters"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={6}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password" className="text-slate-700">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                      {success}
                    </div>
                  )}

                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg">
                    Verify & Set Password
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Role Indicators */}
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-center text-slate-800">Access Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {roleIcons.map(({ icon: Icon, label, textColor }) => (
                  <div key={label} className="flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${textColor}`} />
                    </div>
                    <span className="text-slate-700 text-center">{label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Demo Credentials */}
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-slate-800">Demo Credentials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="bg-white/80 p-3 rounded-lg border border-indigo-100">
                  <p className="text-indigo-700">Owner: choicesolutions_owner / 9999900000 / owner123</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg border border-blue-100">
                  <p className="text-blue-700">Super Admin: ABCGroup_superadmin / 9999900001 / super123</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg border border-green-100">
                  <p className="text-green-700">Admin: ABCSchool_admin / 9999900002 / admin123</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg border border-orange-100">
                  <p className="text-orange-700">Teacher: ABCSchool_teacher_5B / 9999900003 / teacher123</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg border border-pink-100">
                  <p className="text-pink-700">Parent: ABCSchool_parent_5B / 9876543210 / parent123</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
