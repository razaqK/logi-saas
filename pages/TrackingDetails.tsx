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
  AlertCircle 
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
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/shipments')}>
          <ArrowLeft size={16} className="mr-2" /> Back to List
        </Button>
        <h2 className="text-2xl font-bold text-gray-900">Tracking Details</h2>
      </div>

      {/* Main Status Card */}
      <Card className="border-t-4 border-t-blue-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-50 rounded-full">
              {getStatusIcon(shipment.status)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{shipment.status}</h3>
              <p className="text-gray-500">
                {shipment.status === ShipmentStatus.DELIVERED 
                  ? `Delivered on ${shipment.history[0].date}` 
                  : `Est. Delivery: ${shipment.estimatedDelivery}`}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono font-bold text-gray-800">{shipment.id}</div>
            <div className="text-sm text-gray-500">{shipment.carrier} - {shipment.service}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative mb-12 px-4">
          <div className="h-2 bg-gray-100 rounded-full w-full absolute top-1/2 -translate-y-1/2 left-0 z-0"></div>
          <div className="h-2 bg-blue-500 rounded-full w-2/3 absolute top-1/2 -translate-y-1/2 left-0 z-0"></div>
          
          <div className="relative z-10 flex justify-between">
             {['Label Created', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'].map((step, idx) => {
               const isCompleted = idx <= 2; // Mock completion
               return (
                 <div key={step} className="flex flex-col items-center gap-2">
                   <div className={`w-4 h-4 rounded-full border-2 ${isCompleted ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'}`}></div>
                   <span className={`text-xs font-medium ${isCompleted ? 'text-blue-600' : 'text-gray-400'}`}>{step}</span>
                 </div>
               );
             })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Travel History */}
        <div className="md:col-span-2 space-y-6">
           <Card title="Travel History">
              <div className="relative pl-4 border-l-2 border-gray-100 space-y-8 my-2">
                {shipment.history.map((event, idx) => (
                  <div key={idx} className="relative">
                    <div className={`
                      absolute -left-[25px] top-0 p-1.5 rounded-full border-2 border-white shadow-sm
                      ${event.active ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}
                    `}>
                      <event.icon size={14} />
                    </div>
                    <div>
                       <p className={`font-bold ${event.active ? 'text-blue-700' : 'text-gray-900'}`}>
                         {event.status}
                       </p>
                       <p className="text-sm text-gray-600">{event.location}</p>
                       <p className="text-xs text-gray-400 mt-1">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
           </Card>
        </div>

        {/* Right: Shipment Facts */}
        <div className="space-y-6">
          <Card title="Shipment Facts">
             <div className="space-y-4">
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-sm text-gray-500">Weight</span>
                 <span className="text-sm font-medium">{shipment.weight}</span>
               </div>
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-sm text-gray-500">Dimensions</span>
                 <span className="text-sm font-medium">{shipment.dimensions}</span>
               </div>
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-sm text-gray-500">Service</span>
                 <span className="text-sm font-medium">{shipment.service}</span>
               </div>
             </div>
          </Card>

          <Card>
            <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
               <div className="text-center">
                 <MapPin size={32} className="mx-auto mb-2 opacity-50" />
                 <span className="text-xs">Live Map Visualization</span>
               </div>
            </div>
            <div className="mt-4 space-y-2">
               <div className="flex items-center gap-3">
                 <div className="w-8 flex flex-col items-center">
                   <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                   <div className="w-0.5 h-full bg-gray-200 min-h-[20px]"></div>
                 </div>
                 <div>
                   <p className="text-xs text-gray-400">ORIGIN</p>
                   <p className="text-sm font-bold">{shipment.origin.city}, {shipment.origin.state}</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-8 flex flex-col items-center">
                   <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                 </div>
                 <div>
                   <p className="text-xs text-gray-400">DESTINATION</p>
                   <p className="text-sm font-bold">{shipment.destination.city}, {shipment.destination.state}</p>
                 </div>
               </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};