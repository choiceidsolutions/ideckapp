import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Users, GraduationCap, Briefcase, UserCheck, CheckCircle, Plus, Eye 
} from 'lucide-react';

interface Template {
  id: string;
  name: string;
  icon: any;
  color: string;
  gradient: string;
  description: string;
  enabled: boolean;
}

interface TemplateSelectionSystemProps {
  onTemplateSelect: (templateId: string) => void;
  onAddData: (templateId: string) => void;
}

export default function TemplateSelectionSystem({ onTemplateSelect, onAddData }: TemplateSelectionSystemProps) {
  const [templates, setTemplates] = useState<Template[]>([
    {
      id: 'students',
      name: 'Students',
      icon: GraduationCap,
      color: 'text-blue-600',
      gradient: 'from-blue-500 to-cyan-600',
      description: 'Add and manage student data for ID cards',
      enabled: true,
    },
    {
      id: 'teaching-staff',
      name: 'Teaching Staff',
      icon: Users,
      color: 'text-green-600',
      gradient: 'from-green-500 to-emerald-600',
      description: 'Add teacher and faculty information',
      enabled: true,
    },
    {
      id: 'non-teaching-staff',
      name: 'Non-Teaching Staff',
      icon: Briefcase,
      color: 'text-orange-600',
      gradient: 'from-orange-500 to-amber-600',
      description: 'Add administrative and support staff details',
      enabled: true,
    },
    {
      id: 'visitors',
      name: 'Visitors',
      icon: UserCheck,
      color: 'text-purple-600',
      gradient: 'from-purple-500 to-pink-600',
      description: 'Manage visitor passes and temporary ID cards',
      enabled: true,
    },
  ]);

  const enabledTemplates = templates.filter(t => t.enabled);

  return (
    <div className="space-y-6">
      <Card className="shadow-lg bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 border-2 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-blue-600" />
            <div>
              <h3 className="text-blue-900">Template-Based Data Management</h3>
              <p className="text-blue-700">Select a category to add or manage data for ID card creation</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Template Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {enabledTemplates.map((template) => {
          const Icon = template.icon;
          return (
            <Card 
              key={template.id} 
              className="shadow-xl border-2 border-slate-200 hover:border-blue-400 transition-all hover:shadow-2xl cursor-pointer group"
            >
              <CardHeader className={`bg-gradient-to-r ${template.gradient} text-white border-b`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl">{template.name}</CardTitle>
                      <CardDescription className="text-white/90 mt-1">
                        {template.description}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                    Active
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-200">
                      <p className="text-slate-600 mb-1">Total</p>
                      <p className={`${template.color}`}>
                        {template.id === 'students' ? '248' : 
                         template.id === 'teaching-staff' ? '45' :
                         template.id === 'non-teaching-staff' ? '32' : '12'}
                      </p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-center border border-green-200">
                      <p className="text-green-600 mb-1">Complete</p>
                      <p className="text-green-900">
                        {template.id === 'students' ? '210' : 
                         template.id === 'teaching-staff' ? '40' :
                         template.id === 'non-teaching-staff' ? '28' : '10'}
                      </p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg text-center border border-red-200">
                      <p className="text-red-600 mb-1">Pending</p>
                      <p className="text-red-900">
                        {template.id === 'students' ? '38' : 
                         template.id === 'teaching-staff' ? '5' :
                         template.id === 'non-teaching-staff' ? '4' : '2'}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2">
                    <Button 
                      onClick={() => onAddData(template.id)}
                      className={`w-full gap-2 bg-gradient-to-r ${template.gradient} hover:opacity-90`}
                    >
                      <Plus className="w-4 h-4" />
                      Add New {template.name}
                    </Button>
                    <Button 
                      onClick={() => onTemplateSelect(template.id)}
                      variant="outline"
                      className="w-full gap-2 group-hover:border-blue-400"
                    >
                      <Eye className="w-4 h-4" />
                      View All {template.name}
                    </Button>
                  </div>

                  {/* Template Features */}
                  <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-3 rounded-lg border border-slate-200">
                    <p className="text-slate-700 mb-2">Features:</p>
                    <ul className="space-y-1 text-sm text-slate-600">
                      {template.id === 'students' && (
                        <>
                          <li>✓ Single & bulk data entry</li>
                          <li>✓ Photo upload & management</li>
                          <li>✓ Class-wise organization</li>
                        </>
                      )}
                      {template.id === 'teaching-staff' && (
                        <>
                          <li>✓ Department-wise listing</li>
                          <li>✓ Qualification tracking</li>
                          <li>✓ Staff ID card generation</li>
                        </>
                      )}
                      {template.id === 'non-teaching-staff' && (
                        <>
                          <li>✓ Role-based categorization</li>
                          <li>✓ Department assignment</li>
                          <li>✓ Staff ID card creation</li>
                        </>
                      )}
                      {template.id === 'visitors' && (
                        <>
                          <li>✓ Temporary pass generation</li>
                          <li>✓ Visit date tracking</li>
                          <li>✓ Quick entry & exit logs</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Information Card */}
      <Card className="shadow-lg border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
        <CardContent className="pt-6">
          <h4 className="text-purple-900 mb-3">📋 Template System Benefits</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-800">
            <div className="space-y-2">
              <p>✓ Organized data management by category</p>
              <p>✓ Specific fields for each template type</p>
              <p>✓ Separate ID card designs per category</p>
            </div>
            <div className="space-y-2">
              <p>✓ Easy filtering and reporting</p>
              <p>✓ Role-specific access controls</p>
              <p>✓ Bulk operations support</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
