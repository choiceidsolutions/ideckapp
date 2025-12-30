import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Plus, Trash2, GripVertical, CheckCircle } from 'lucide-react';
import { Badge } from './ui/badge';

interface Question {
  id: string;
  label: string;
  type: string;
  description: string;
  required: boolean;
  options?: string[];
}

export default function QuestionBuilder() {
  const [questions, setQuestions] = useState<Question[]>([
    { id: '1', label: 'Student Name', type: 'text', description: 'Full name as per records', required: true },
    { id: '2', label: 'Admission Number', type: 'text', description: 'Unique admission number', required: true },
    { id: '3', label: 'Class & Division', type: 'text', description: 'e.g., 5-B', required: true },
    { id: '4', label: 'Date of Birth', type: 'date', description: 'DD/MM/YYYY format', required: true },
    { id: '5', label: 'Father Name', type: 'text', description: '', required: true },
    { id: '6', label: 'Mother Name', type: 'text', description: '', required: true },
    { id: '7', label: 'Blood Group', type: 'select', description: '', required: true, options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] },
    { id: '8', label: 'Phone Number', type: 'tel', description: '10 digit mobile number', required: true },
    { id: '9', label: 'Photo Upload', type: 'file', description: 'Passport size photo', required: true },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState<Partial<Question>>({
    label: '',
    type: 'text',
    description: '',
    required: true,
  });

  const questionTypes = [
    { value: 'text', label: 'Short Answer' },
    { value: 'textarea', label: 'Paragraph' },
    { value: 'number', label: 'Numeric Field' },
    { value: 'select', label: 'Drop Down' },
    { value: 'radio', label: 'Multiple Choice' },
    { value: 'checkbox', label: 'Check Box' },
    { value: 'date', label: 'Date' },
    { value: 'tel', label: 'Phone Number' },
    { value: 'email', label: 'Email' },
    { value: 'file', label: 'Photo Upload' },
  ];

  const handleAddQuestion = () => {
    if (newQuestion.label) {
      setQuestions([...questions, {
        id: Date.now().toString(),
        label: newQuestion.label || '',
        type: newQuestion.type || 'text',
        description: newQuestion.description || '',
        required: newQuestion.required || false,
        options: newQuestion.options,
      }]);
      setNewQuestion({ label: '', type: 'text', description: '', required: true });
      setShowAddForm(false);
    }
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-slate-200">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
          <CardTitle className="flex items-center gap-2 text-slate-800">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            Form Questions Configuration
          </CardTitle>
          <CardDescription>Create and manage form fields for data collection</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {/* Existing Questions */}
          <div className="space-y-3 mb-6">
            {questions.map((question, index) => (
              <div key={question.id} className="flex items-start gap-3 bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors">
                <GripVertical className="w-5 h-5 text-slate-400 mt-1 cursor-move" />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-slate-800">{index + 1}. {question.label}</p>
                      {question.description && (
                        <p className="text-slate-600 mt-1">{question.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {question.required && <Badge variant="default">Required</Badge>}
                      <Badge variant="outline">{questionTypes.find(t => t.value === question.type)?.label}</Badge>
                    </div>
                  </div>
                  {question.options && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {question.options.map((option, idx) => (
                        <span key={idx} className="text-slate-600 bg-white px-2 py-1 rounded border border-slate-200">
                          {option}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDeleteQuestion(question.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {/* Add New Question Button */}
          {!showAddForm && (
            <Button onClick={() => setShowAddForm(true)} className="w-full gap-2 bg-gradient-to-r from-blue-600 to-blue-700">
              <Plus className="w-4 h-4" />
              Add New Question
            </Button>
          )}

          {/* Add Question Form */}
          {showAddForm && (
            <Card className="border-2 border-blue-300 bg-blue-50/50">
              <CardHeader>
                <CardTitle className="text-slate-800">Create New Question</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="question-label" className="text-slate-700">Question Label</Label>
                  <Input
                    id="question-label"
                    placeholder="e.g., Student Address"
                    value={newQuestion.label}
                    onChange={(e) => setNewQuestion({ ...newQuestion, label: e.target.value })}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="question-type" className="text-slate-700">Answer Type</Label>
                  <Select
                    value={newQuestion.type}
                    onValueChange={(value) => setNewQuestion({ ...newQuestion, type: value })}
                  >
                    <SelectTrigger id="question-type" className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {questionTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="question-description" className="text-slate-700">Help Text (Optional)</Label>
                  <Textarea
                    id="question-description"
                    placeholder="Add description to help users fill this field..."
                    value={newQuestion.description}
                    onChange={(e) => setNewQuestion({ ...newQuestion, description: e.target.value })}
                    className="mt-2"
                    rows={2}
                  />
                </div>

                {(newQuestion.type === 'select' || newQuestion.type === 'radio' || newQuestion.type === 'checkbox') && (
                  <div>
                    <Label htmlFor="question-options" className="text-slate-700">Options (comma separated)</Label>
                    <Input
                      id="question-options"
                      placeholder="e.g., Option 1, Option 2, Option 3"
                      onChange={(e) => setNewQuestion({ ...newQuestion, options: e.target.value.split(',').map(o => o.trim()) })}
                      className="mt-2"
                    />
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Switch
                    id="question-required"
                    checked={newQuestion.required}
                    onCheckedChange={(checked) => setNewQuestion({ ...newQuestion, required: checked })}
                  />
                  <Label htmlFor="question-required" className="text-slate-700">Mark as Required</Label>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleAddQuestion} className="flex-1 bg-gradient-to-r from-green-600 to-green-700">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Add Question
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Save All Button */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
              Save Form Template
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
