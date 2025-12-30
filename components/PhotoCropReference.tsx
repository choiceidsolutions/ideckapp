import { Info, CheckCircle, Crop } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';

export default function PhotoCropReference() {
  return (
    <div className="space-y-4">
      {/* Instructions Alert */}
      <Alert className="bg-blue-50 border-blue-200">
        <Info className="w-4 h-4 text-blue-600" />
        <AlertDescription className="text-blue-900">
          <p className="mb-2">Follow this reference when cropping your photo:</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Include head and shoulders (like the sample below)</li>
            <li>Face should be centered and clearly visible</li>
            <li>Keep some space above the head</li>
            <li>Crop just below the shoulders</li>
            <li>Use a plain, light-colored background</li>
            <li>File size: Maximum 1MB</li>
          </ul>
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sample Reference Photo */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-green-900">REFERENCE SAMPLE</p>
            </div>
            
            {/* Sample Photo with Crop Guidelines */}
            <div className="relative bg-white rounded-lg p-2 shadow-inner">
              <div className="relative aspect-[3/4] bg-gradient-to-b from-blue-100 to-white rounded overflow-hidden">
                {/* Sample silhouette with proper proportions */}
                <div className="absolute inset-0 flex flex-col items-center pt-8">
                  {/* Head */}
                  <div className="relative">
                    <div className="w-24 h-28 bg-gradient-to-b from-slate-700 to-slate-600 rounded-full"></div>
                    {/* Neck */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-10 h-6 bg-gradient-to-b from-slate-600 to-slate-500"></div>
                  </div>
                  {/* Shoulders */}
                  <div className="mt-1 w-40 h-12 bg-gradient-to-b from-slate-600 to-slate-500 rounded-t-full"></div>
                </div>

                {/* Crop Guide Lines */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Top margin line */}
                  <div className="absolute top-4 left-0 right-0 h-px bg-green-500 border-t-2 border-dashed border-green-500"></div>
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                    Space above head
                  </div>

                  {/* Bottom crop line */}
                  <div className="absolute bottom-20 left-0 right-0 h-px bg-green-500 border-t-2 border-dashed border-green-500"></div>
                  <div className="absolute bottom-16 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                    Crop here
                  </div>

                  {/* Center guide */}
                  <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-8 h-8 rounded-full border-2 border-green-500"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-green-800">Head centered with space above</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-green-800">Shoulders visible and included</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-green-800">Light background (blue/white)</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cropping Tips */}
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-300 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Crop className="w-5 h-5 text-blue-600" />
              <p className="text-blue-900">CROPPING TIPS</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-slate-900 mb-2">1. Position & Framing</p>
                <p className="text-sm text-slate-600">Center the face in the frame. Include head and shoulders like a passport photo.</p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-slate-900 mb-2">2. Top Margin</p>
                <p className="text-sm text-slate-600">Leave some space above the head (about 10-15% of total height).</p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-slate-900 mb-2">3. Bottom Crop</p>
                <p className="text-sm text-slate-600">Cut just below the shoulders. Don't include the full chest.</p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-slate-900 mb-2">4. Aspect Ratio</p>
                <p className="text-sm text-slate-600">Use a 3:4 ratio (portrait orientation) for best ID card results.</p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-slate-900 mb-2">5. Background</p>
                <p className="text-sm text-slate-600">Ensure background is plain and light-colored (white, light blue, or cream).</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Reference Visual */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6">
        <h3 className="text-purple-900 mb-4 flex items-center gap-2">
          <Crop className="w-5 h-5" />
          Quick Visual Guide
        </h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="bg-white rounded-lg p-4 mb-2 shadow-sm">
              <div className="relative w-full aspect-[3/4] bg-gradient-to-b from-blue-100 to-white rounded overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center pt-6">
                  <div className="w-16 h-20 bg-slate-600 rounded-full"></div>
                  <div className="w-8 h-4 bg-slate-500 mt-1"></div>
                  <div className="w-24 h-8 bg-slate-500 rounded-t-full mt-0.5"></div>
                </div>
              </div>
            </div>
            <p className="text-green-700">✓ Correct</p>
            <p className="text-xs text-slate-600">Head + Shoulders</p>
          </div>
          
          <div>
            <div className="bg-white rounded-lg p-4 mb-2 shadow-sm opacity-50">
              <div className="relative w-full aspect-[3/4] bg-gradient-to-b from-gray-400 to-gray-300 rounded overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center pt-20">
                  <div className="w-16 h-20 bg-slate-700 rounded-full"></div>
                </div>
              </div>
            </div>
            <p className="text-red-700">✗ Wrong</p>
            <p className="text-xs text-slate-600">Only face</p>
          </div>
          
          <div>
            <div className="bg-white rounded-lg p-4 mb-2 shadow-sm opacity-50">
              <div className="relative w-full aspect-[3/4] bg-gradient-to-b from-gray-400 to-gray-300 rounded overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center pt-2">
                  <div className="w-16 h-20 bg-slate-700 rounded-full"></div>
                  <div className="w-8 h-4 bg-slate-600 mt-1"></div>
                  <div className="w-32 h-20 bg-slate-600 rounded-t-full mt-0.5"></div>
                </div>
              </div>
            </div>
            <p className="text-red-700">✗ Wrong</p>
            <p className="text-xs text-slate-600">Too much body</p>
          </div>
        </div>
      </div>
    </div>
  );
}