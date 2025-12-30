import { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Upload, RotateCw } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PhotoCropModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (croppedImage: string) => void;
}

export default function PhotoCropModal({ open, onClose, onSave }: PhotoCropModalProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);

  const onFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImageSrc(reader.result?.toString() || null);
      });
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSave = () => {
    if (!imageSrc) {
      toast.error('Please select an image');
      return;
    }
    // In a real app, this would use react-easy-crop or similar
    // For prototype, we'll just pass the image as-is
    onSave(imageSrc);
    handleClose();
  };

  const handleClose = () => {
    setImageSrc(null);
    setRotation(0);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload & Crop Student Photo</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!imageSrc ? (
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-12">
              <label className="flex flex-col items-center justify-center cursor-pointer">
                <Upload className="w-12 h-12 text-slate-400 mb-4" />
                <span className="text-slate-700 mb-2">Click to upload photo</span>
                <span className="text-xs text-slate-500">PNG or JPG (Max 5MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={onFileChange}
                  className="hidden"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Image Preview with ID Card Frame Overlay */}
              <div className="relative bg-slate-100 rounded-xl overflow-hidden">
                <div className="aspect-[3/4] flex items-center justify-center p-8">
                  <div className="relative max-w-sm">
                    <img
                      src={imageSrc}
                      alt="Preview"
                      className="w-full h-auto rounded-lg"
                      style={{ transform: `rotate(${rotation}deg)` }}
                    />
                    {/* ID Frame Overlay */}
                    <div className="absolute inset-0 border-4 border-blue-600 rounded-lg pointer-events-none">
                      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-dashed border-blue-400 rounded-full" />
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg text-xs text-slate-700">
                  Position face within the circle
                </div>
              </div>

              {/* Controls */}
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setRotation((rotation + 90) % 360)}
                  className="gap-2"
                >
                  <RotateCw className="w-4 h-4" />
                  Rotate
                </Button>
                <label className="flex-1">
                  <Button type="button" variant="outline" className="w-full" asChild>
                    <span>Change Photo</span>
                  </Button>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <Button
              onClick={handleSave}
              disabled={!imageSrc}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Save & Use Photo
            </Button>
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
          </div>

          {/* Guidelines */}
          <div className="p-4 bg-blue-50 rounded-lg text-xs text-slate-700 space-y-1">
            <p className="font-medium text-blue-900 mb-2">Photo Guidelines:</p>
            <ul className="space-y-1 list-disc list-inside text-slate-600">
              <li>Use passport size photo with white background</li>
              <li>Face should be clearly visible and centered</li>
              <li>No sunglasses or caps</li>
              <li>Recent photo (taken within last 6 months)</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
