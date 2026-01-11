import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ShipmentStatus } from '../types';
import { 
  ArrowLeft, 
  MapPin, 
  Truck, 
  Package, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Copy
} from 'lucide-react';

export const TrackingDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock Shipment Data based on ID
  const shipment = {
    id: id || 'TRK-Unknown',
    carrier: 'FedEx',
    service: 'Standard Overnight',
    status: ShipmentStatus.IN_TRANSIT,
    estimatedDelivery: 'Tomorrow by 5:00 PM',
    origin: { city: 'Austin', state: 'TX', zip: '78701' },
    destination: { city: 'New York', state: 'NY', zip: '10001' },
    weight: '2.5 lbs',
    dimensions: '12x8x6 in',
    history: [
      { status: 'In Transit', location: 'Memphis, TN', date: 'Oct 25, 10:30 AM', icon: Truck, active: true },
      { status: 'Arrived at Hub', location: 'Memphis, TN', date: 'Oct 25, 04:15 AM', icon: MapPin, active: false },
      { status: 'Departed Origin', location: 'Austin, TX', date: 'Oct 24, 08:00 PM', icon: MapPin, active: false },
      { status: 'Picked Up', location: 'Austin, TX', date: 'Oct 24, 04:30 PM', icon: Package, active: false },
      { status: 'Label Created', location: 'Austin, TX', date: 'Oct 24, 09:00 AM', icon: Calendar, active: false },
    ]
  };

  const getStatusIcon = (status: ShipmentStatus) => {
    switch(status) {
      case ShipmentStatus.DELIVERED: return <CheckCircle2 className="text-green-600" size={32} />;
      case ShipmentStatus.EXCEPTION: return <AlertCircle className="text-red-600" size={32} />;
      default: return <Truck className="text-blue-600" size={32} />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate('/shipments')} className="-ml-2">
            <ArrowLeft size={16} className="mr-2" /> Back
            </Button>
            <h2 className="text-2xl font-bold text-gray-900">Tracking Details</h2>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white p-2 rounded-lg border shadow-sm self-start sm:self-auto">
            <span className="font-medium">Tracking ID:</span>
            <span className="font-mono text-gray-900">{shipment.id}</span>
            <button className="text-blue-600 hover:text-blue-800 ml-1 transition-colors" title="Copy Tracking ID">
                <Copy size={14}/>
            </button>
        </div>
      </div>

      {/* Main Status Card */}
      <Card className="border-t-4 border-t-blue-500 overflow-hidden">
        <div className="p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-full shrink-0">
                    {getStatusIcon(shipment.status)}
                    </div>
                    <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{shipment.status}</h3>
                    <p className="text-gray-500 mt-1">
                        {shipment.status === ShipmentStatus.DELIVERED 
                        ? `Delivered on ${shipment.history[0].date}` 
                        : `Estimated Delivery: ${shipment.estimatedDelivery}`}
                    </p>
                    </div>
                </div>
                <div className="w-full lg:w-auto bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="grid grid-cols-2 gap-8 sm:gap-12 text-sm">
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold">Carrier</p>
                            <p className="font-medium text-gray-900 mt-1">{shipment.carrier}</p>
                        </div>
                         <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold">Service</p>
                            <p className="font-medium text-gray-900 mt-1">{shipment.service}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Responsive Progress Bar */}
            <div className="relative px-2 sm:px-4 pb-4">
                {/* Desktop/Tablet View */}
                <div className="hidden sm:block relative">
                     <div className="h-1 bg-gray-200 w-full absolute top-3 left-0 -z-10 rounded-full"></div>
                     <div className="h-1 bg-blue-600 w-2/3 absolute top-3 left-0 -z-10 rounded-full transition-all duration-1000"></div>
                     
                     <div className="flex justify-between w-full">
                        {['Label Created', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'].map((step, idx) => {
                            const isCompleted = idx <= 2;
                            const isCurrent = idx === 2;
                            return (
                                <div key={step} className="flex flex-col items-center gap-3 w-24 text-center group cursor-default">
                                    <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 bg-white transition-all duration-300
                                        ${isCompleted ? 'border-blue-600 scale-110' : 'border-gray-300'}
                                    `}>
                                        {isCompleted && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                                    </div>
                                    <span className={`text-xs font-medium transition-colors duration-300
                                        ${isCurrent ? 'text-blue-700 font-bold' : isCompleted ? 'text-gray-900' : 'text-gray-400'}
                                    `}>
                                        {step}
                                    </span>
                                </div>
                            );
                        })}
                     </div>
                </div>

                {/* Mobile Stepper View */}
                <div className="sm:hidden space-y-6">
                     <div className="flex items-center gap-3">
                         <div className="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100"></div>
                         <div className="h-1 flex-1 bg-gray-100 rounded-full overflow-hidden">
                             <div className="h-full bg-blue-600 w-2/3"></div>
                         </div>
                         <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                     </div>
                     <div className="flex justify-between items-end">
                         <div>
                             <p className="text-xs text-gray-500 uppercase font-semibold tracking-wide">Current Status</p>
                             <p className="text-lg font-bold text-blue-600 mt-1">In Transit</p>
                         </div>
                         <div className="text-right">
                             <p className="text-xs text-gray-400 font-medium">Step 3 of 5</p>
                         </div>
                     </div>
                </div>
            </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Travel History */}
        <div className="lg:col-span-2">
           <Card title="Travel History" className="h-full">
              <div className="p-0"> {/* Removed padding from Card body to control it here if needed, but standard Card has p-6 */}
                {/* Note: Card component has p-6 by default, so we use negative margins or just standard flow */}
                <div className="relative border-l-2 border-gray-100 ml-3 sm:ml-4 space-y-8 pb-2 my-2">
                    {shipment.history.map((event, idx) => (
                    <div key={idx} className="relative pl-6 sm:pl-8 group">
                        <div className={`
                        absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow-sm transition-colors
                        ${event.active ? 'bg-blue-600 ring-4 ring-blue-50' : 'bg-gray-200 group-hover:bg-gray-300'}
                        `}></div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4">
                            <div>
                                <p className={`font-semibold text-base ${event.active ? 'text-gray-900' : 'text-gray-700'}`}>
                                    {event.status}
                                </p>
                                <p className="text-sm text-gray-500 mt-0.5">{event.location}</p>
                            </div>
                            <div className="flex items-center text-xs sm:text-sm text-gray-400 whitespace-nowrap bg-gray-50 px-2 py-1 rounded-md sm:bg-transparent sm:p-0 w-fit mt-1 sm:mt-0">
                                <Clock size={14} className="mr-1.5" />
                                {event.date}
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
              </div>
           </Card>
        </div>

        {/* Shipment Facts & Map */}
        <div className="space-y-6">
          <Card title="Shipment Details">
             <div className="space-y-0 divide-y divide-gray-50">
                <FactRow label="Weight" value={shipment.weight} />
                <FactRow label="Dimensions" value={shipment.dimensions} />
                <FactRow label="Service Type" value={shipment.service} />
                <FactRow label="Total Pieces" value="1" />
             </div>
          </Card>

          <Card className="overflow-hidden border-0 shadow-md">
            <div className="h-48 bg-slate-100 flex items-center justify-center relative group overflow-hidden">
               {/* Static Map Placeholder Pattern */}
               <div className="absolute inset-0 bg-slate-200 opacity-50" style={{
                   backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                   backgroundSize: '20px 20px'
               }}></div>
               
               <div className="relative z-10 text-center p-4 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border border-white/50 transition-transform group-hover:scale-105">
                 <MapPin size={24} className="mx-auto mb-1 text-blue-600" />
                 <span className="text-xs font-semibold text-gray-700">Live Map Tracking</span>
               </div>
            </div>
            <div className="p-6 bg-white border-t border-gray-100">
               <div className="space-y-0">
                  <LocationRow 
                    label="ORIGIN" 
                    location={`${shipment.origin.city}, ${shipment.origin.state}`} 
                    zip={shipment.origin.zip}
                    color="green"
                  />
                  <div className="pl-3.5 py-1">
                      <div className="border-l-2 border-dashed border-gray-200 h-8"></div>
                  </div>
                  <LocationRow 
                    label="DESTINATION" 
                    location={`${shipment.destination.city}, ${shipment.destination.state}`} 
                    zip={shipment.destination.zip}
                    color="red"
                  />
               </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const FactRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
        <span className="text-sm text-gray-500">{label}</span>
        <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
);

const LocationRow = ({ label, location, zip, color }: { label: string, location: string, zip: string, color: 'green' | 'red' }) => (
    <div className="flex items-start gap-3">
        <div className="mt-1 shrink-0">
            <div className={`w-3.5 h-3.5 rounded-full border-[3px] border-white shadow-sm ring-1 ring-gray-100 ${color === 'green' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
        </div>
        <div>
            <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-0.5 leading-none">{label}</p>
            <p className="text-sm font-bold text-gray-900 leading-tight">{location}</p>
            <p className="text-xs text-gray-500 mt-0.5">{zip}</p>
        </div>
    </div>
);
