import StatsCard from '../shared/StatsCard';
import { Building2, Users, CheckCircle, AlertCircle, CreditCard, Clock } from 'lucide-react';
import { mockSchools } from '../../lib/mockData';
import { Card } from '../ui/card';
import { Progress } from '../ui/progress';

export default function OwnerOverview() {
  const totalSchools = mockSchools.length;
  const totalStudents = mockSchools.reduce((sum, school) => sum + school.totalStudents, 0);
  const totalSubmitted = mockSchools.reduce((sum, school) => sum + school.submitted, 0);
  const totalRemaining = mockSchools.reduce((sum, school) => sum + school.remaining, 0);
  const totalErrors = mockSchools.reduce((sum, school) => sum + school.errors, 0);
  
  const totalRevenue = 2847500; // Mock data
  const pendingPayments = 892000;
  
  const submissionPercentage = Math.round((totalSubmitted / totalStudents) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Company Dashboard</h2>
        <p className="text-slate-600">Complete overview of all schools and operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatsCard
          title="Total Schools"
          value={totalSchools}
          icon={<Building2 className="w-6 h-6" />}
          color="blue"
          subtitle="Active institutions"
        />
        <StatsCard
          title="Total Students"
          value={totalStudents.toLocaleString('en-IN')}
          icon={<Users className="w-6 h-6" />}
          color="purple"
          subtitle="Across all schools"
        />
        <StatsCard
          title="Submitted"
          value={totalSubmitted.toLocaleString('en-IN')}
          icon={<CheckCircle className="w-6 h-6" />}
          color="green"
          subtitle={`${submissionPercentage}% complete`}
        />
        <StatsCard
          title="Remaining"
          value={totalRemaining.toLocaleString('en-IN')}
          icon={<Clock className="w-6 h-6" />}
          color="orange"
          subtitle="Pending submission"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <StatsCard
          title="Errors"
          value={totalErrors}
          icon={<AlertCircle className="w-6 h-6" />}
          color="red"
          subtitle="Need attention"
        />
        <StatsCard
          title="Total Revenue"
          value={`₹${(totalRevenue / 100000).toFixed(1)}L`}
          icon={<CreditCard className="w-6 h-6" />}
          color="green"
          subtitle="This academic year"
        />
        <StatsCard
          title="Pending Payments"
          value={`₹${(pendingPayments / 100000).toFixed(1)}L`}
          icon={<CreditCard className="w-6 h-6" />}
          color="orange"
          subtitle="Outstanding balance"
        />
      </div>

      {/* School-wise Progress */}
      <Card className="p-6 border-slate-200">
        <h3 className="text-slate-900 mb-6">School-wise Progress</h3>
        <div className="space-y-6">
          {mockSchools.map((school) => {
            const percentage = Math.round((school.submitted / school.totalStudents) * 100);
            return (
              <div key={school.id} className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-slate-900">{school.name}</div>
                    <div className="text-sm text-slate-600 mt-1">{school.address}</div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-slate-900">{percentage}%</div>
                    <div className="text-xs text-slate-600 mt-1">
                      {school.submitted} / {school.totalStudents}
                    </div>
                  </div>
                </div>
                <Progress value={percentage} className="h-3" />
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-green-600">
                    ✓ {school.submitted} Submitted
                  </span>
                  <span className="text-orange-600">
                    ⏱ {school.remaining} Remaining
                  </span>
                  {school.errors > 0 && (
                    <span className="text-red-600">
                      ⚠ {school.errors} Errors
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6 border-slate-200">
        <h3 className="text-slate-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { school: 'ABC International School', action: 'Completed data submission for Class 10', time: '2 hours ago', type: 'success' },
            { school: 'Delhi Public School', action: 'Upload 45 new student entries', time: '4 hours ago', type: 'info' },
            { school: 'St. Mary\'s Convent', action: 'Requested edit for 3 students', time: '5 hours ago', type: 'warning' },
            { school: 'VCR Model School', action: 'Payment of ₹25,000 received', time: '1 day ago', type: 'success' },
          ].map((activity, index) => (
            <div key={index} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'success' ? 'bg-green-500' :
                activity.type === 'warning' ? 'bg-orange-500' :
                'bg-blue-500'
              }`} />
              <div className="flex-1">
                <div className="text-slate-900">{activity.school}</div>
                <div className="text-sm text-slate-600 mt-1">{activity.action}</div>
                <div className="text-xs text-slate-500 mt-1">{activity.time}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
