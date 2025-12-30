import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Plus, GripVertical, Trash2, Eye } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { mockTemplates } from '../../lib/mockData';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function OwnerTemplates() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [fields, setFields] = useState<any[]>([]);

  const fieldTypes = [
    { value: 'text', label: 'Text Input' },
    { value: 'number', label: 'Number Input' },
    { value: 'date', label: 'Date Picker' },
    { value: 'dropdown', label: 'Dropdown' },
    { value: 'textarea', label: 'Text Area' },
    { value: 'phone', label: 'Phone Number' },
    { value: 'email', label: 'Email' },
    { value: 'file', label: 'File Upload' },
  ];

  const addField = () => {
    setFields([...fields, { id: Date.now(), type: 'text', label: '', required: false }]);
  };

  const handleSaveTemplate = () => {
    toast.success('Template saved successfully!');
    setShowBuilder(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-2">Form Templates</h2>
          <p className="text-slate-600">Create and manage data collection forms</p>
        </div>
        <Button onClick={() => setShowBuilder(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4" />
          Create Template
        </Button>
      </div>

      {/* Existing Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockTemplates.map((template) => (
          <Card key={template.id} className="p-6 border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-slate-900">{template.name}</h3>
                  {template.isActive && (
                    <Badge variant="default" className="bg-green-600">Active</Badge>
                  )}
                </div>
                <p className="text-sm text-slate-600">{template.fields.length} fields configured</p>
              </div>
            </div>

            <div className="space-y-2 mb-4 p-4 bg-slate-50 rounded-lg max-h-48 overflow-y-auto">
              {template.fields.slice(0, 5).map((field) => (
                <div key={field.id} className="flex items-center gap-2 text-sm">
                  <span className="text-slate-600">{field.label}</span>
                  {field.required && <Badge variant="secondary" className="text-xs">Required</Badge>}
                </div>
              ))}
              {template.fields.length > 5 && (
                <div className="text-xs text-slate-500">+ {template.fields.length - 5} more fields</div>
              )}
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                Edit
              </Button>
              <Button variant="outline" size="sm" className="text-red-600 gap-2">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Template Builder Dialog */}
      <Dialog open={showBuilder} onOpenChange={setShowBuilder}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Form Template Builder</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <Label>Template Name *</Label>
              <Input placeholder="Enter template name" className="mt-2" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <Label>Form Fields</Label>
                <Button onClick={addField} size="sm" variant="outline" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Field
                </Button>
              </div>

              <div className="space-y-4">
                {fields.map((field, index) => (
                  <Card key={field.id} className="p-4 border-slate-200">
                    <div className="flex items-start gap-3">
                      <button className="mt-3 cursor-move">
                        <GripVertical className="w-5 h-5 text-slate-400" />
                      </button>
                      
                      <div className="flex-1 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs">Field Type</Label>
                            <Select defaultValue="text">
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {fieldTypes.map((type) => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className="text-xs">Field Label</Label>
                            <Input placeholder="Enter label" className="mt-1" />
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Switch id={`required-${field.id}`} />
                            <Label htmlFor={`required-${field.id}`} className="text-xs cursor-pointer">
                              Required
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox id={`reuse-${field.id}`} />
                            <Label htmlFor={`reuse-${field.id}`} className="text-xs cursor-pointer">
                              Allow reuse
                            </Label>
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setFields(fields.filter((f) => f.id !== field.id))}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}

                {fields.length === 0 && (
                  <div className="text-center py-12 text-slate-500">
                    No fields added yet. Click "Add Field" to start building your form.
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <Button onClick={handleSaveTemplate} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Save Template
              </Button>
              <Button variant="outline" onClick={() => setShowBuilder(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
