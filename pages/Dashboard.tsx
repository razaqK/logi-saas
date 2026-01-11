import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  AlertCircle, 
  Plus, 
  Search, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { User, UserRole, ShipmentStatus } from '../types';

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const navigate = useNavigate();
  const isBusiness = user.role === UserRole.BUSINESS;

  // Mock Data
  const stats = [
    { title: 'In Transit', value: '12', icon: <Truck className="text-blue-600" size={24} />, change: '+2 this week' },
    { title: 'Delivered', value: '148', icon: <Package className="text-green-600" size={24} />, change: '+15 this month' },
    { title: 'Exceptions', value: '1', icon: <AlertCircle className="text-red-600" size={24} />, change: 'Action required' },
    ...(isBusiness ? [{ title: 'Pending Orders', value: '5', icon: <Clock className="text-orange-600" size={24} />, change: 'Needs processing' }] : [])
  ];

  const recentShipments = [
    { id: 'SH-9921', destination: 'New York, NY', status: ShipmentStatus.IN_TRANSIT, eta: '2 days' },
    { id: 'SH-9920', destination: 'Austin, TX', status: ShipmentStatus.DELIVERED, eta: 'Delivered' },
    { id: 'SH-9919', destination: 'Miami, FL', status: ShipmentStatus.PENDING, eta: 'Pending pickup' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Welcome back, {user.firstName}!</h2>
          <p className="text-gray-500">Here's what's happening with your logistics today.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" onClick={() => navigate('/compare-rates')}>
             <Search size={16} className="mr-2" />
             Compare Rates
           </Button>
           <Button onClick={() => navigate('/book/quick')}>
             <Plus size={16} className="mr-2" />
             Quick Ship
           </Button>
        </div>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-3 ${isBusiness ? 'lg:grid-cols-4' : ''} gap-6`}>
        {stats.map((stat, idx) => (
          <Card key={idx} className="border-l-4 border-l-blue-500">
             <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-gray-50 rounded-lg">{stat.icon}</div>
                <span className="text-xs font-medium text-gray-400">{stat.change}</span>
             </div>
             <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
             <div className="text-sm text-gray-500">{stat.title}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card 
            title="Recent Shipments" 
            actions={
              <Button variant="ghost" size="sm" onClick={() => navigate('/shipments')}>View All</Button>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500">
                    <th className="pb-3 font-medium">Tracking ID</th>
                    <th className="pb-3 font-medium">Destination</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">ETA</th>
                    <th className="pb-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentShipments.map((shipment) => (
                    <tr key={shipment.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="py-3 font-medium text-blue-600">{shipment.id}</td>
                      <td className="py-3">{shipment.destination}</td>
                      <td className="py-3">
                        <Badge variant={
                          shipment.status === ShipmentStatus.DELIVERED ? 'success' :
                          shipment.status === ShipmentStatus.IN_TRANSIT ? 'default' : 'warning'
                        }>
                          {shipment.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-gray-500">{shipment.eta}</td>
                      <td className="py-3 text-right">
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100">
                          <ArrowRight size={16} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {recentShipments.length === 0 && (
                 <div className="text-center py-8 text-gray-400">No recent shipments found.</div>
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
           {isBusiness && (
             <Card title="Pending Tasks" className="bg-orange-50/50 border-orange-100">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-orange-100 shadow-sm">
                    <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Order #1023 requires verification</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                    <Button variant="ghost" size="sm">View</Button>
                  </div>
                   <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-orange-100 shadow-sm">
                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Low stock: Shipping Boxes (M)</p>
                      <p className="text-xs text-gray-500">5 hours ago</p>
                    </div>
                     <Button variant="ghost" size="sm">View</Button>
                  </div>
                </div>
             </Card>
           )}
           
           <Card title="Quick Actions">
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => navigate('/book/standard')} className="p-3 text-center rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                   <Package className="mx-auto mb-2 text-gray-400 group-hover:text-blue-500" size={24} />
                   <div className="text-xs font-medium text-gray-700 group-hover:text-blue-700">Ship Item</div>
                </button>
                 <button onClick={() => navigate('/compare-rates')} className="p-3 text-center rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                   <Search className="mx-auto mb-2 text-gray-400 group-hover:text-blue-500" size={24} />
                   <div className="text-xs font-medium text-gray-700 group-hover:text-blue-700">Get Quote</div>
                </button>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};