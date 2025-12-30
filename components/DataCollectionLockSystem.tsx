import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Lock, Unlock, Calendar, AlertCircle, CheckCircle, Clock, Send, Shield 
} from 'lucide-react';

interface LockStatus {
  isLocked: boolean;
  lockedBy: string;
  lockedDate: string;
  deadline: string;
  reason: string;
}

interface ExtensionRequest {
  id: number;
  requestedBy: string;
  requestedDate: string;
  requestedDeadline: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface DataCollectionLockSystemProps {
  userRole: 'admin' | 'superadmin' | 'owner';
  lockStatus: LockStatus;
  onLock?: (deadline: string, reason: string) => void;
  onUnlock?: () => void;
  onRequestExtension?: (newDeadline: string, reason: string) => void;
  onApproveExtension?: (requestId: number) => void;
  onRejectExtension?: (requestId: number) => void;
}

// Mock extension requests
const mockExtensionRequests: ExtensionRequest[] = [
  {
    id: 1,
    requestedBy: 'Super Admin - ABC School Group',
    requestedDate: '2024-12-02',
    requestedDeadline: '2024-12-20',
    reason: 'Many parents need more time to submit photos. Request 15 days extension.',
    status: 'pending',
  },
];

export default function DataCollectionLockSystem({
  userRole,
  lockStatus,
  onLock,
  onUnlock,
  onRequestExtension,
  onApproveExtension,
  onRejectExtension,
}: DataCollectionLockSystemProps) {
  const [showLockForm, setShowLockForm] = useState(false);
  const [showExtensionForm, setShowExtensionForm] = useState(false);
  const [deadline, setDeadline] = useState('');
  const [reason, setReason] = useState('');
  const [newDeadline, setNewDeadline] = useState('');
  const [extensionReason, setExtensionReason] = useState('');
  const [extensionRequests] = useState<ExtensionRequest[]>(mockExtensionRequests);

  const handleLock = () => {
    if (!deadline || !reason) {
      alert('Please provide both deadline and reason');
      return;
    }
    onLock?.(deadline, reason);
    setShowLockForm(false);
    setDeadline('');
    setReason('');
  };

  const handleRequestExtension = () => {
    if (!newDeadline || !extensionReason) {
      alert('Please provide both new deadline and reason');
      return;
    }
    onRequestExtension?.(newDeadline, extensionReason);
    setShowExtensionForm(false);
    setNewDeadline('');
    setExtensionReason('');
  };

  return (
    <div className="space-y-6">
      {/* Current Lock Status */}
      <Card className={`shadow-2xl border-2 ${lockStatus.isLocked ? 'border-red-300' : 'border-green-300'}`}>
        <CardHeader className={`bg-gradient-to-r ${
          lockStatus.isLocked 
            ? 'from-red-50 via-orange-50 to-red-50' 
            : 'from-green-50 via-emerald-50 to-green-50'
        } border-b`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl shadow-lg ${
                lockStatus.isLocked 
                  ? 'bg-gradient-to-br from-red-500 to-orange-600' 
                  : 'bg-gradient-to-br from-green-500 to-emerald-600'
              }`}>
                {lockStatus.isLocked ? (
                  <Lock className="w-8 h-8 text-white" />
                ) : (
                  <Unlock className="w-8 h-8 text-white" />
                )}
              </div>
              <div>
                <CardTitle className="text-slate-800 text-2xl">
                  Data Collection {lockStatus.isLocked ? 'Locked' : 'Open'}
                </CardTitle>
                <CardDescription className="mt-1">
                  {lockStatus.isLocked 
                    ? 'Data entry is currently locked. Viewing only.' 
                    : 'Data collection is active and accepting submissions'}
                </CardDescription>
              </div>
            </div>
            <Badge className={`text-lg px-4 py-2 ${
              lockStatus.isLocked ? 'bg-red-600' : 'bg-green-600'
            }`}>
              {lockStatus.isLocked ? 'LOCKED' : 'ACTIVE'}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-6 space-y-6">
          {/* Lock Details */}
          {lockStatus.isLocked && (
            <Alert className="bg-red-50 border-red-300">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <AlertDescription className="text-red-900">
                <div className="space-y-2">
                  <p><strong>Locked By:</strong> {lockStatus.lockedBy}</p>
                  <p><strong>Locked Date:</strong> {new Date(lockStatus.lockedDate).toLocaleDateString()}</p>
                  <p><strong>Original Deadline:</strong> {new Date(lockStatus.deadline).toLocaleDateString()}</p>
                  <p><strong>Reason:</strong> {lockStatus.reason}</p>
                  <p className="mt-3 text-red-800">
                    ⚠️ Data entry is disabled. You can view all data but cannot add or modify student information.
                  </p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Owner Controls */}
          {userRole === 'owner' && (
            <div className="space-y-4">
              {!lockStatus.isLocked ? (
                <>
                  {!showLockForm ? (
                    <Button 
                      onClick={() => setShowLockForm(true)}
                      className="w-full gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-lg py-6"
                    >
                      <Lock className="w-5 h-5" />
                      Lock Data Collection
                    </Button>
                  ) : (
                    <Card className="border-2 border-red-300 bg-red-50/50">
                      <CardContent className="pt-6 space-y-4">
                        <h3 className="text-red-900">Lock Data Collection System</h3>
                        <div>
                          <label className="text-slate-700 mb-2 block">Deadline Date *</label>
                          <Input
                            type="date"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            className="border-slate-300"
                          />
                        </div>
                        <div>
                          <label className="text-slate-700 mb-2 block">Reason for Locking *</label>
                          <Textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="e.g., Deadline reached, printing process started..."
                            className="border-slate-300"
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button onClick={handleLock} className="flex-1 gap-2 bg-red-600 hover:bg-red-700">
                            <Lock className="w-4 h-4" />
                            Confirm Lock
                          </Button>
                          <Button variant="outline" onClick={() => setShowLockForm(false)} className="flex-1">
                            Cancel
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </>
              ) : (
                <Button 
                  onClick={onUnlock}
                  className="w-full gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-lg py-6"
                >
                  <Unlock className="w-5 h-5" />
                  Unlock Data Collection
                </Button>
              )}

              {/* Extension Requests for Owner */}
              {lockStatus.isLocked && extensionRequests.length > 0 && (
                <Card className="border-2 border-orange-300">
                  <CardHeader className="bg-orange-50 border-b">
                    <CardTitle className="text-orange-900 flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Extension Requests
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    {extensionRequests.map((request) => (
                      <Card key={request.id} className="border border-orange-200">
                        <CardContent className="pt-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-slate-900">{request.requestedBy}</p>
                              <p className="text-slate-600">Requested on {new Date(request.requestedDate).toLocaleDateString()}</p>
                            </div>
                            <Badge className={
                              request.status === 'approved' ? 'bg-green-600' :
                              request.status === 'rejected' ? 'bg-red-600' :
                              'bg-orange-600'
                            }>
                              {request.status.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-lg">
                            <p className="text-slate-700">
                              <strong>New Deadline:</strong> {new Date(request.requestedDeadline).toLocaleDateString()}
                            </p>
                            <p className="text-slate-700 mt-2">
                              <strong>Reason:</strong> {request.reason}
                            </p>
                          </div>
                          {request.status === 'pending' && (
                            <div className="flex gap-2">
                              <Button 
                                onClick={() => onApproveExtension?.(request.id)}
                                className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
                              >
                                <CheckCircle className="w-4 h-4" />
                                Approve Extension
                              </Button>
                              <Button 
                                onClick={() => onRejectExtension?.(request.id)}
                                variant="outline"
                                className="flex-1 gap-2 border-red-300 text-red-700 hover:bg-red-50"
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Super Admin / Admin Controls */}
          {(userRole === 'superadmin' || userRole === 'admin') && lockStatus.isLocked && (
            <div className="space-y-4">
              <Alert className="bg-orange-50 border-orange-300">
                <Shield className="w-5 h-5 text-orange-600" />
                <AlertDescription className="text-orange-900">
                  <p className="mb-2">Data collection is locked by the Owner.</p>
                  <p>You can request an extension to reopen data collection with owner approval.</p>
                </AlertDescription>
              </Alert>

              {!showExtensionForm ? (
                <Button 
                  onClick={() => setShowExtensionForm(true)}
                  className="w-full gap-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-lg py-6"
                >
                  <Send className="w-5 h-5" />
                  Request Extension from Owner
                </Button>
              ) : (
                <Card className="border-2 border-orange-300 bg-orange-50/50">
                  <CardContent className="pt-6 space-y-4">
                    <h3 className="text-orange-900">Request Deadline Extension</h3>
                    <div>
                      <label className="text-slate-700 mb-2 block">Requested New Deadline *</label>
                      <Input
                        type="date"
                        value={newDeadline}
                        onChange={(e) => setNewDeadline(e.target.value)}
                        className="border-slate-300"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <label className="text-slate-700 mb-2 block">Reason for Extension *</label>
                      <Textarea
                        value={extensionReason}
                        onChange={(e) => setExtensionReason(e.target.value)}
                        placeholder="Explain why you need more time..."
                        className="border-slate-300"
                        rows={3}
                      />
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-blue-900 text-sm">
                        Your request will be sent to the Owner for approval. You'll be notified once it's reviewed.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={handleRequestExtension} className="flex-1 gap-2 bg-orange-600 hover:bg-orange-700">
                        <Send className="w-4 h-4" />
                        Submit Request
                      </Button>
                      <Button variant="outline" onClick={() => setShowExtensionForm(false)} className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Info for all users */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl p-4">
            <h4 className="text-blue-900 mb-2">📋 Important Information</h4>
            <ul className="list-disc list-inside space-y-1 text-blue-800 text-sm">
              <li>All existing data remains viewable even when locked</li>
              <li>Search, filter, and export functions continue to work</li>
              <li>Only new data entry and modifications are restricted</li>
              {userRole === 'owner' && <li>As Owner, you have full control to lock/unlock anytime</li>}
              {(userRole === 'superadmin' || userRole === 'admin') && (
                <li>You can request extensions which require Owner approval</li>
              )}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
