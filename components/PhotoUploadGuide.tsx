import { Upload, Info, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';

interface PhotoUploadGuideProps {
  onFileSelect?: (file: File) => void;
}

export default function PhotoUploadGuide({ onFileSelect }: PhotoUploadGuideProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect?.(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Guidelines Alert */}
      <Alert className="bg-blue-50 border-blue-200">
        <Info className="w-4 h-4 text-blue-600" />
        <AlertDescription className="text-blue-900">
          <p className="mb-2">Photo Guidelines:</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Use a plain, light-colored background (white, light blue, cream)</li>
            <li>Face should be clearly visible with head and shoulders</li>
            <li>Good lighting, no shadows on face</li>
            <li>Neutral expression, no sunglasses or caps</li>
            <li>File size: Maximum 1MB</li>
            <li>Format: JPG, PNG, or JPEG</li>
          </ul>
        </AlertDescription>
      </Alert>

      {/* Sample Reference and Upload Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sample Photo */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-green-900">CORRECT Format</p>
            </div>
            
            {/* Sample Silhouette */}
            <div className="bg-white rounded-lg p-6 border-2 border-green-300 mb-3">
              <div className="relative w-full aspect-[3/4] bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg flex items-start justify-center pt-6">
                {/* Head */}
                <div className="relative">
                  <div className="w-20 h-24 bg-gradient-to-b from-slate-700 to-slate-600 rounded-full"></div>
                  {/* Shoulders */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-32 h-16 bg-gradient-to-b from-slate-600 to-slate-500 rounded-t-full"></div>
                  </div>
                </div>
                
                {/* Guidelines */}
                <div className="absolute top-2 left-2 text-xs text-blue-700 bg-white/80 px-2 py-1 rounded">
                  Light Background
                </div>
                <div className="absolute bottom-2 right-2 text-xs text-blue-700 bg-white/80 px-2 py-1 rounded">
                  Head + Shoulders
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="w-4 h-4" />
                <span>Plain light background</span>
              </div>
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="w-4 h-4" />
                <span>Face clearly visible</span>
              </div>
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle className="w-4 h-4" />
                <span>Head and shoulders included</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wrong Example */}
        <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <XCircle className="w-5 h-5 text-red-600" />
              <p className="text-red-900">AVOID These</p>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-red-700 bg-white/60 p-2 rounded">
                <XCircle className="w-4 h-4" />
                <span>Dark or busy background</span>
              </div>
              <div className="flex items-center gap-2 text-red-700 bg-white/60 p-2 rounded">
                <XCircle className="w-4 h-4" />
                <span>Face partially covered</span>
              </div>
              <div className="flex items-center gap-2 text-red-700 bg-white/60 p-2 rounded">
                <XCircle className="w-4 h-4" />
                <span>Poor lighting or shadows</span>
              </div>
              <div className="flex items-center gap-2 text-red-700 bg-white/60 p-2 rounded">
                <XCircle className="w-4 h-4" />
                <span>Wearing sunglasses/cap</span>
              </div>
              <div className="flex items-center gap-2 text-red-700 bg-white/60 p-2 rounded">
                <XCircle className="w-4 h-4" />
                <span>Only face (no shoulders)</span>
              </div>
              <div className="flex items-center gap-2 text-red-700 bg-white/60 p-2 rounded">
                <XCircle className="w-4 h-4" />
                <span>Blurry or low quality</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload Area */}
      <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-500 cursor-pointer transition-colors bg-white">
        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileChange}
          className="hidden"
          id="photo-upload"
        />
        <label htmlFor="photo-upload" className="cursor-pointer">
          <Upload className="w-16 h-16 text-slate-400 mx-auto mb-3" />
          <p className="text-slate-900 mb-1">Click to upload photo</p>
          <p className="text-slate-600 mb-2">or drag and drop here</p>
          <p className="text-slate-500">JPG, PNG (max 1MB)</p>
          <p className="text-blue-600 mt-4">Follow the sample reference above for best results</p>
        </label>
      </div>
    </div>
  );
}