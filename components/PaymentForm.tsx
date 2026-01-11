import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { CreditCard, Lock, CheckCircle2 } from 'lucide-react';

interface PaymentFormProps {
  amount: number;
  onSuccess: () => void;
  onCancel?: () => void;
  isModal?: boolean;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ amount, onSuccess, onCancel, isModal = false }) => {
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    // Simulate gateway delay
    setTimeout(() => {
      setProcessing(false);
      setComplete(true);
      // Allow success animation to play
      setTimeout(onSuccess, 1500);
    }, 2000);
  };

  if (complete) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
        <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Payment Successful</h3>
        <p className="text-gray-500 mt-2">Transaction ID: TXN-{Math.floor(Math.random() * 1000000)}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!isModal && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Total Amount</span>
            <span className="text-xl font-bold text-gray-900">${amount.toFixed(2)}</span>
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Lock size={12}/> Secure 256-bit SSL Encrypted
          </div>
        </div>
      )}

      <Input label="Card Number" placeholder="0000 0000 0000 0000" icon={<CreditCard size={16} />} required />
      <div className="grid grid-cols-2 gap-4">
        <Input label="Expiry Date" placeholder="MM/YY" required />
        <Input label="CVC" placeholder="123" required />
      </div>
      <Input label="Cardholder Name" placeholder="Name on card" required />

      <div className="pt-4 flex gap-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        )}
        <Button type="submit" className="flex-1" isLoading={processing}>
          Pay ${amount.toFixed(2)}
        </Button>
      </div>
      <p className="text-xs text-center text-gray-400 mt-2 flex items-center justify-center gap-1">
         <Lock size={10} /> Payments processed securely via Stripe
      </p>
    </form>
  );
};