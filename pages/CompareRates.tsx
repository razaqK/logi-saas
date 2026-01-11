import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { CarrierRate } from '../types';
import { Box, DollarSign, Clock, MapPin, Calendar, CheckCircle2, Phone, Mail, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PaymentForm } from '../components/PaymentForm';

export const CompareRates: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [rates, setRates] = useState<CarrierRate[] | null>(null);
  
  // Booking & Payment State
  const [selectedRate, setSelectedRate] = useState<CarrierRate | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    senderName: '',
    senderStreet: '',
    senderCity: '',
    senderState: '',
    senderZip: '',
    recipientName: '',
    recipientEmail: '',
    recipientPhone: '',
    recipientStreet: '',
    recipientCity: '',
    recipientState: '',
    recipientZip: '',
    weight: '',
    length: '',
    width: '',
    height: '',
    description: '',
    targetDate: '',
    pickupDate: '' 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompare = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setRates(null);
    setShowSuccess(false);
    setSelectedRate(null);

    // Mock API simulation
    setTimeout(() => {
      setRates([
        { carrier: 'FedEx', service: 'Standard Overnight', price: 45.00, days: 1, logo: 'F' },
        { carrier: 'UPS', service: 'Ground', price: 12.50, days: 3, logo: 'U' },
        { carrier: 'USPS', service: 'Priority Mail', price: 8.95, days: 2, logo: 'P' },
        { carrier: 'DHL', service: 'Express Worldwide', price: 55.20, days: 1, logo: 'D' },
      ]);
      setLoading(false);
    }, 1000);
  };

  const initBooking = (rate: CarrierRate) => {
    setSelectedRate(rate);
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    setShowSuccess(true);
    // Redirect after success
    setTimeout(() => {
      navigate('/shipments');
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto pt-12">
        <Card className="text-center py-12">
          <div className="flex justify-center mb-4">
            <CheckCircle2 size={64} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-500 mb-6">
            Your shipment with {selectedRate?.carrier} has been booked. <br/>
            Tracking Number: <span className="font-mono font-bold text-gray-800">TRK-{Math.floor(Math.random() * 1000000)}</span>
          </p>
          <Button onClick={() => navigate('/shipments')}>Go to Shipments</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 relative">
      
      {/* Payment Modal Overlay */}
      {showPayment && selectedRate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-gray-900 text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-2">
                 <span className="font-semibold">Confirm & Pay</span>
              </div>
              <button onClick={() => setShowPayment(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div>
                   <p className="text-sm text-gray-500">Service Selection</p>
                   <p className="font-bold text-gray-900">{selectedRate.carrier} - {selectedRate.service}</p>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  ${selectedRate.price.toFixed(2)}
                </div>
              </div>

              <PaymentForm 
                amount={selectedRate.price} 
                onSuccess={handlePaymentSuccess}
                isModal={true}
              />
            </div>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">New Shipment & Rate Comparison</h2>
        <p className="text-gray-500">Enter full details to compare rates and book immediately.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Form */}
        <div className="lg:col-span-7 space-y-6">
          <Card title="Shipment Details">
            <form onSubmit={handleCompare} className="space-y-6">
              {/* Sender Section */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" /> Origin (Pickup)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input name="senderName" value={formData.senderName} onChange={handleChange} placeholder="Sender Name" required className="md:col-span-2" />
                  <Input name="senderStreet" value={formData.senderStreet} onChange={handleChange} placeholder="Street Address" required className="md:col-span-2" />
                  <Input name="senderCity" value={formData.senderCity} onChange={handleChange} placeholder="City" required />
                  <div className="grid grid-cols-2 gap-3">
                    <Input name="senderState" value={formData.senderState} onChange={handleChange} placeholder="State" required />
                    <Input name="senderZip" value={formData.senderZip} onChange={handleChange} placeholder="Zip" required />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 my-4"></div>

              {/* Recipient Section */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <MapPin size={16} className="text-green-600" /> Destination (Recipient)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input name="recipientName" value={formData.recipientName} onChange={handleChange} placeholder="Recipient Name" required className="md:col-span-2" />
                  <Input name="recipientEmail" value={formData.recipientEmail} onChange={handleChange} placeholder="Recipient Email" type="email" required icon={<Mail size={16} />} />
                  <Input name="recipientPhone" value={formData.recipientPhone} onChange={handleChange} placeholder="Recipient Phone" type="tel" required icon={<Phone size={16} />} />
                  <Input name="recipientStreet" value={formData.recipientStreet} onChange={handleChange} placeholder="Street Address" required className="md:col-span-2" />
                  <Input name="recipientCity" value={formData.recipientCity} onChange={handleChange} placeholder="City" required />
                  <div className="grid grid-cols-2 gap-3">
                    <Input name="recipientState" value={formData.recipientState} onChange={handleChange} placeholder="State" required />
                    <Input name="recipientZip" value={formData.recipientZip} onChange={handleChange} placeholder="Zip" required />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 my-4"></div>

              {/* Package & Preferences */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <Box size={16} className="text-gray-600" /> Package Info
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Input name="weight" value={formData.weight} onChange={handleChange} label="Weight (lbs)" placeholder="0" required type="number" step="0.1" />
                  <Input name="length" value={formData.length} onChange={handleChange} label="L (in)" placeholder="0" type="number" />
                  <Input name="width" value={formData.width} onChange={handleChange} label="W (in)" placeholder="0" type="number" />
                  <Input name="height" value={formData.height} onChange={handleChange} label="H (in)" placeholder="0" type="number" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                  <Input name="pickupDate" value={formData.pickupDate} onChange={handleChange} label="Expected Pickup Date" type="date" required icon={<Calendar size={14} />} />
                  <Input name="targetDate" value={formData.targetDate} onChange={handleChange} label="Target Delivery Date (Optional)" type="date" icon={<Calendar size={14} />} />
                  <Input name="description" value={formData.description} onChange={handleChange} label="Description (Optional)" placeholder="e.g. Electronics" className="md:col-span-2" />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" isLoading={loading}>
                Compare Rates
              </Button>
            </form>
          </Card>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-5 space-y-4">
          {!rates && !loading && (
            <div className="h-full min-h-[400px] border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 bg-gray-50/50">
              <Box size={48} className="mb-4 opacity-50" />
              <p className="text-center px-6">Fill out the shipment details to view available carriers and rates.</p>
            </div>
          )}

          {loading && (
             <div className="space-y-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className="h-28 bg-white rounded-xl border border-gray-100 shadow-sm p-4 animate-pulse flex items-center gap-4">
                   <div className="h-12 w-12 bg-gray-200 rounded-lg"></div>
                   <div className="flex-1 space-y-2">
                     <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                     <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                   </div>
                   <div className="h-8 w-20 bg-gray-200 rounded"></div>
                 </div>
               ))}
             </div>
          )}

          {rates && (
            <>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{rates.length} Rates Found</h3>
                <span className="text-xs text-gray-500">Sorted by Price</span>
              </div>
              
              {rates.map((rate, idx) => {
                 const isRecommended = formData.targetDate && rate.days <= 2; 
                 return (
                  <div key={idx} className={`bg-white p-4 rounded-xl border transition-all ${
                    isRecommended ? 'border-blue-300 ring-1 ring-blue-100 shadow-md' : 'border-gray-200 shadow-sm hover:shadow-md'
                  }`}>
                    {isRecommended && (
                      <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider">
                        <CheckCircle2 size={12} /> Recommended Match
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center text-xl font-bold shrink-0">
                          {rate.logo}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{rate.carrier}</h4>
                          <p className="text-sm text-gray-500">{rate.service}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center justify-end gap-1 text-xl font-bold text-gray-900">
                          <DollarSign size={18} />
                          <span>{rate.price.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-end gap-1 text-xs text-gray-500 mt-1">
                          <Clock size={12} />
                          <span>{rate.days} day{rate.days > 1 ? 's' : ''}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-3">
                      <div className="text-xs text-gray-400">
                        Est. Delivery: {new Date(Date.now() + rate.days * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </div>
                      <Button size="sm" onClick={() => initBooking(rate)}>
                        Book Shipment
                      </Button>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};