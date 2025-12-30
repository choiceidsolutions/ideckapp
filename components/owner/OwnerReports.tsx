import DataTable, { ProgressCell } from '../shared/DataTable';
import { mockSchools } from '../../lib/mockData';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function OwnerReports() {
  const handleExport = () => {
    toast.success('Report exported successfully!');
  };

  const columns = [
    {
      key: 'name',
      label: 'School Name',
      sortable: true,
    },
    {
      key: 'groupName',
      label: 'Group',
      sortable: true,
      render: (value: string) => value || <span className="text-slate-400">Independent</span>,
    },
    {
      key: 'totalStudents',
      label: 'Total Students',
      sortable: true,
      render: (value: number) => value.toLocaleString('en-IN'),
    },
    {
      key: 'progress',
      label: 'Progress',
      sortable: false,
      render: (_: any, row: any) => (
        <ProgressCell current={row.submitted} total={row.totalStudents} />
      ),
    },
    {
      key: 'submitted',
      label: 'Submitted',
      sortable: true,
      render: (value: number) => (
        <span className="text-green-600">{value.toLocaleString('en-IN')}</span>
      ),
    },
    {
      key: 'remaining',
      label: 'Remaining',
      sortable: true,
      render: (value: number) => (
        <span className="text-orange-600">{value.toLocaleString('en-IN')}</span>
      ),
    },
    {
      key: 'errors',
      label: 'Errors',
      sortable: true,
      render: (value: number) => (
        <Badge variant={value > 0 ? 'destructive' : 'secondary'}>
          {value}
        </Badge>
      ),
    },
  ];

  const errorData = mockSchools
    .filter(school => school.errors > 0)
    .map(school => ({
      school: school.name,
      errors: school.errors,
      type: 'Photo missing, Invalid data',
    }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">All Schools Report</h2>
        <p className="text-slate-600">Comprehensive data collection status across all institutions</p>
      </div>

      {/* Main Report Table */}
      <DataTable
        columns={columns}
        data={mockSchools}
        searchable
        exportable
        onExport={handleExport}
      />

      {/* Error Overview */}
      <Card className="p-6 border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-slate-900">Error Overview</h3>
          <Badge variant="destructive">
            {mockSchools.reduce((sum, s) => sum + s.errors, 0)} Total Errors
          </Badge>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">School</th>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">Error Count</th>
                <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase">Common Issues</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {errorData.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-sm text-slate-900">{row.school}</td>
                  <td className="px-4 py-3 text-sm">
                    <Badge variant="destructive">{row.errors}</Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
