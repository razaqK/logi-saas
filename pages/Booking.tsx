import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PaymentForm } from '../components/PaymentForm';
import { Check, Truck, CreditCard, MapPin, Calendar, Package, Camera, User, Phone, Mail, FileText } from 'lucide-react';

interface BookingProps {
  type: 'standard' | 'quick';
}

export const Booking: React.FC<BookingProps> = ({ type }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  
  const isQuick = type === 'quick';
  const orderData = location.state?.order; 
  
  // Unified Steps
  const steps = [
    { id: 1, label: 'Logistics', icon: MapPin },
    { id: 2, label: 'Item Details', icon: Package },
    { id: 3, label: 'Carrier', icon: Truck },
    { id: 4, label: 'Payment', icon: CreditCard }
  ];

  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    }
  };

  const handlePaymentSuccess = () => {
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto pt-12">
        <Card className="text-center py-12">
           <div className="animate-in fade-in zoom-in duration-300">
             <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <Check size={32} />
             </div>
             <h2 className="text-2xl font-bold text-gray-900 mb-2">Shipment Booked Successfully!</h2>
             <p className="text-gray-500 mb-6">
                Your payment was processed and the carrier has been notified.<br/>
                Tracking ID: <span className="font-mono font-bold text-gray-800">SH-{Math.floor(Math.random() * 90000) + 10000}</span>
                {orderData && <><br/><span className="text-sm text-blue-600">Order {orderData.id} marked as Shipped.</span></>}
             </p>
             <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={() => navigate('/')}>Dashboard</Button>
                <Button onClick={() => navigate('/shipments')}>View Shipments</Button>
             </div>
           </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          {orderData ? `Fulfilling Order ${orderData.id}` : (isQuick ? 'Quick Shipment Booking' : 'Create New Shipment')}
        </h2>
        <p className="text-gray-500">
          {orderData ? 'Confirm logistics and book carrier' : (isQuick ? 'Fast track shipping for immediate dispatch' : 'Standard booking flow')}
        </p>
        
        <div className="mt-6 flex items-center justify-between relative max-w-2xl mx-auto">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
          {steps.map((s, idx) => {
            const isCompleted = step > s.id;
            const isCurrent = step === s.id;
            return (
              <div key={idx} className="flex flex-col items-center gap-2 bg-gray-50 px-4">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${isCompleted || isCurrent ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-500'}
                `}>
                  {isCompleted ? <Check size={20} /> : <s.icon size={20} />}
                </div>
                <span className={`text-xs font-medium ${isCurrent ? 'text-blue-600' : 'text-gray-500'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Card className="min-h-[400px]">
        {/* STEP 1: Logistics */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                   <MapPin className="text-blue-500" size={18} /> Pickup Details (Sender)
                 </h3>
                 <Input label="Sender Name" placeholder="Your Name / Business" icon={<User size={16}/>} />
                 <Input label="Street Address" placeholder="123 Origin St" />
                 <div className="grid grid-cols-2 gap-3">
                   <Input label="City" placeholder="City" />
                   <Input label="Zip" placeholder="00000" />
                 </div>
                 <Input 
                   label="Pickup Date" 
                   type="date" 
                   icon={<Calendar size={16} />}
                 />
              </div>

              <div className="space-y-4">
                 <div className="flex justify-between items-center border-b pb-2">
                   <h3 className="font-bold text-gray-900 flex items-center gap-2">
                     <MapPin className="text-green-500" size={18} /> Destination (Recipient)
                   </h3>
                   {orderData && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Pre-filled</span>}
                 </div>
                 <Input 
                   label="Recipient Name" 
                   defaultValue={orderData?.recipient?.name}
                   readOnly={!!orderData}
                   className={orderData ? "bg-gray-50 opacity-80" : ""}
                 />
                 <Input 
                   label="Street Address" 
                   defaultValue={orderData?.recipient?.street}
                   readOnly={!!orderData}
                   className={orderData ? "bg-gray-50 opacity-80" : ""}
                 />
                 <div className="grid grid-cols-2 gap-3">
                   <Input 
                     label="City" 
                     defaultValue={orderData?.recipient?.city}
                     readOnly={!!orderData}
                     className={orderData ? "bg-gray-50 opacity-80" : ""}
                   />
                   <Input 
                      label="Zip" 
                      defaultValue={orderData?.recipient?.zip}
                      readOnly={!!orderData}
                      className={orderData ? "bg-gray-50 opacity-80" : ""}
                   />
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Item Details */}
        {step === 2 && (
          <div className="space-y-6 max-w-2xl mx-auto">
             <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                <Package className="text-blue-500" size={18} /> Package Details
             </h3>
             {orderData ? (
               <div className="bg-blue-50 rounded-lg p-4 border border-blue-100 mb-6">
                 <h4 className="flex items-center gap-2 font-bold text-blue-900 mb-3"><FileText size={18} /> Order Contents</h4>
                 <div className="space-y-2 bg-white rounded border border-blue-100 p-3">
                   {orderData.items.map((item: any, idx: number) => (
                     <div key={idx} className="flex justify-between items-center text-sm">
                       <span className="font-medium text-gray-700">{item.name}</span>
                       <span className="text-gray-500">Qty: {item.qty}</span>
                     </div>
                   ))}
                 </div>
               </div>
             ) : (
               <Input label="Item Description" placeholder="e.g. Vintage Lamp" />
             )}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <Input label="Weight (lbs)" placeholder="0.0" type="number" />
               <Input label="Length" placeholder="0" type="number" />
               <Input label="Width" placeholder="0" type="number" />
               <Input label="Height" placeholder="0" type="number" />
             </div>
             {!orderData && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Est. Delivery (Optional)" type="date" />
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 text-center text-gray-400">
                    <Camera size={20} className="mx-auto" />
                    <span className="text-xs">Upload Photo</span>
                  </div>
                </div>
             )}
          </div>
        )}

        {/* STEP 3: Carrier */}
        {step === 3 && (
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="font-bold text-gray-900 border-b pb-2">Select Service</h3>
            {[
              { name: 'FedEx Standard', price: 45.00, days: 1 },
              { name: 'UPS Ground', price: 15.00, days: 3 },
              { name: 'USPS Priority', price: 8.50, days: 2 }
            ].map((opt, i) => (
              <label key={i} className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-blue-500">
                <div className="flex items-center gap-3">
                  <input type="radio" name="carrier" defaultChecked={i===0} className="text-blue-600" />
                  <div>
                      <div className="font-medium">{opt.name}</div>
                      <div className="text-xs text-gray-500">{opt.days} day(s)</div>
                  </div>
                </div>
                <span className="font-bold">${opt.price.toFixed(2)}</span>
              </label>
            ))}
          </div>
        )}

        {/* STEP 4: Payment */}
        {step === 4 && (
          <div className="max-w-xl mx-auto">
             <PaymentForm amount={15.00} onSuccess={handlePaymentSuccess} />
          </div>
        )}
      </Card>

      <div className="mt-6 flex justify-between">
         <Button 
            variant="ghost" 
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1 || success}
         >
           Back
         </Button>
         {!success && step < 4 && (
           <Button onClick={handleNext}>Continue</Button>
         )}
      </div>
    </div>
  );
};