import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Upload, Trash2, Eye } from 'lucide-react';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function OwnerDesigns() {
  const [designs] = useState([
    { id: 1, name: 'Modern Blue Design', type: 'ID Card', schoolsUsing: 12, preview: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=300&h=200&fit=crop' },
    { id: 2, name: 'Classic Red Border', type: 'ID Card', schoolsUsing: 8, preview: 'https://images.unsplash.com/photo-1589395937658-0e18b68d1faf?w=300&h=200&fit=crop' },
    { id: 3, name: 'Green Minimalist', type: 'Lanyard', schoolsUsing: 15, preview: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=200&fit=crop' },
    { id: 4, name: 'School Pride Yellow', type: 'ID Card', schoolsUsing: 5, preview: 'https://images.unsplash.com/photo-1591029823350-b0e5ddea0314?w=300&h=200&fit=crop' },
  ]);

  const handleUpload = () => {
    toast.success('Design uploaded successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-2">Card & Lanyard Designs</h2>
          <p className="text-slate-600">Upload and manage ID card and lanyard designs</p>
        </div>
        <Button onClick={handleUpload} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Upload className="w-4 h-4" />
          Upload Design
        </Button>
      </div>

      {/* Design Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {designs.map((design) => (
          <Card key={design.id} className="overflow-hidden border-slate-200 hover:shadow-lg transition-shadow">
            <div className="aspect-[3/4] bg-slate-100 overflow-hidden">
              <img
                src={design.preview}
                alt={design.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 space-y-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-slate-900">{design.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">{design.type}</Badge>
                  <span className="text-xs text-slate-600">
                    {design.schoolsUsing} schools
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2">
                  <Eye className="w-4 h-4" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}

        {/* Upload Card */}
        <Card className="border-2 border-dashed border-slate-300 hover:border-blue-500 transition-colors">
          <button
            onClick={handleUpload}
            className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-6 text-slate-600 hover:text-blue-600"
          >
            <Upload className="w-12 h-12 mb-4" />
            <div className="text-center">
              <p className="mb-1">Upload New Design</p>
              <p className="text-xs text-slate-500">PNG, JPG or PDF (Max 5MB)</p>
            </div>
          </button>
        </Card>
      </div>
    </div>
  );
}
