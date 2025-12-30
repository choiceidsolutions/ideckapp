import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { mockBilling, mockSchools } from '../../lib/mockData';
import { CreditCard, Download, Upload, Plus, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function OwnerBilling() {
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [showInvoiceEditor, setShowInvoiceEditor] = useState(false);

  const selectedBilling = mockBilling.find(b => b.schoolId === selectedSchool);

  const handleDownloadQuotation = () => {
    toast.success('Quotation PDF downloaded');
  };

  const handleSaveInvoice = () => {
    toast.success('Invoice updated successfully');
    setShowInvoiceEditor(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Billing Management</h2>
        <p className="text-slate-600">Manage invoices and payments for all schools</p>
      </div>

      {/* Billing Overview Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockBilling.map((bill) => {
          const school = mockSchools.find(s => s.id === bill.schoolId);
          const balancePercentage = (bill.balance / bill.totalAmount) * 100;
          
          return (
            <Card key={bill.id} className="p-6 border-slate-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">{bill.schoolName}</h3>
                  <p className="text-sm text-slate-600">{school?.address}</p>
                </div>
                <CreditCard className="w-8 h-8 text-blue-600" />
              </div>

              <div className="space-y-4">
                {/* Amount Details */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Total Amount</div>
                    <div className="text-slate-900">
                      ₹{bill.totalAmount.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Advance Paid</div>
                    <div className="text-green-600">
                      ₹{bill.advancePaid.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Balance</div>
                    <div className="text-orange-600">
                      ₹{bill.balance.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Status</div>
                    <Badge variant={bill.balance === 0 ? 'default' : 'secondary'}>
                      {bill.balance === 0 ? 'Paid' : `${balancePercentage.toFixed(0)}% Due`}
                    </Badge>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-slate-200">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedSchool(bill.schoolId);
                      setShowInvoiceEditor(true);
                    }}
                    className="flex-1"
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadQuotation}
                    className="gap-2"
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Invoice Editor Dialog */}
      <Dialog open={showInvoiceEditor} onOpenChange={setShowInvoiceEditor}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Invoice Editor - {selectedBilling?.schoolName}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Invoice Items */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <Label>Invoice Items</Label>
                <Button size="sm" variant="outline" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Item
                </Button>
              </div>
              
              <div className="space-y-3">
                {selectedBilling?.items.map((item, index) => (
                  <Card key={index} className="p-4 border-slate-200">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="md:col-span-2">
                        <Label className="text-xs">Description</Label>
                        <Input
                          defaultValue={item.description}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Quantity</Label>
                        <Input
                          type="number"
                          defaultValue={item.quantity}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Rate (₹)</Label>
                        <Input
                          type="number"
                          defaultValue={item.rate}
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-200">
                      <div className="text-sm text-slate-600">
                        Amount: <span className="text-slate-900">₹{item.amount.toLocaleString('en-IN')}</span>
                      </div>
                      <Button size="sm" variant="ghost" className="text-red-600 gap-2">
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            <Card className="p-4 border-slate-200 bg-slate-50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Advance Payment (₹)</Label>
                  <Input
                    type="number"
                    defaultValue={selectedBilling?.advancePaid}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Advance Date</Label>
                  <Input
                    type="date"
                    defaultValue={selectedBilling?.advanceDate}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Balance Due (₹)</Label>
                  <Input
                    type="number"
                    defaultValue={selectedBilling?.balance}
                    className="mt-2"
                    disabled
                  />
                </div>
                <div>
                  <Label>Payment Due Date</Label>
                  <Input
                    type="date"
                    defaultValue={selectedBilling?.paymentDate}
                    className="mt-2"
                  />
                </div>
              </div>
            </Card>

            {/* Quotation Upload */}
            <div>
              <Label>Quotation PDF</Label>
              <div className="flex gap-2 mt-2">
                <Button variant="outline" className="gap-2 flex-1">
                  <Upload className="w-4 h-4" />
                  Upload Quotation
                </Button>
                {selectedBilling?.quotationPdf && (
                  <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </Button>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <Button onClick={handleSaveInvoice} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Save Invoice
              </Button>
              <Button variant="outline" onClick={() => setShowInvoiceEditor(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
