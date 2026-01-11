import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ShipmentStatus } from '../types';
import { MoreHorizontal, Filter, Download, Search, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Shipments: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const shipments = [
    { id: 'TRK-992102', created: 'Oct 24, 2023', origin: 'Austin, TX', destination: 'New York, NY', carrier: 'FedEx', status: ShipmentStatus.IN_TRANSIT, cost: 45.00 },
    { id: 'TRK-992101', created: 'Oct 23, 2023', origin: 'Dallas, TX', destination: 'Miami, FL', carrier: 'UPS', status: ShipmentStatus.DELIVERED, cost: 22.50 },
    { id: 'TRK-992100', created: 'Oct 22, 2023', origin: 'Houston, TX', destination: 'Seattle, WA', carrier: 'USPS', status: ShipmentStatus.EXCEPTION, cost: 12.00 },
    { id: 'TRK-992099', created: 'Oct 21, 2023', origin: 'Austin, TX', destination: 'Chicago, IL', carrier: 'FedEx', status: ShipmentStatus.CANCELLED, cost: 0.00 },
  ];

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tracking/${searchQuery}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Shipments</h2>
          <p className="text-sm text-gray-500">Manage and track your outgoing packages.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Filter size={16} className="mr-2"/> Filter</Button>
          <Button variant="outline" size="sm"><Download size={16} className="mr-2"/> Export</Button>
        </div>
      </div>

      <Card className="p-4 bg-blue-50/50 border-blue-100">
        <form onSubmit={handleTrack} className="flex gap-4 items-center">
          <div className="flex-1 max-w-lg">
             <Input 
               placeholder="Enter Tracking Number..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               icon={<Search size={16} />}
             />
          </div>
          <Button type="submit">Track Package</Button>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-medium text-gray-500">Tracking #</th>
                <th className="px-6 py-4 font-medium text-gray-500">Date</th>
                <th className="px-6 py-4 font-medium text-gray-500">Route</th>
                <th className="px-6 py-4 font-medium text-gray-500">Carrier</th>
                <th className="px-6 py-4 font-medium text-gray-500">Status</th>
                <th className="px-6 py-4 font-medium text-gray-500 text-right">Cost</th>
                <th className="px-6 py-4 font-medium text-gray-500"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {shipments.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => navigate(`/tracking/${s.id}`)}
                      className="font-medium text-blue-600 hover:text-blue-800 flex items-center gap-2"
                    >
                      {s.id}
                      <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{s.created}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400">FROM</span>
                      <span>{s.origin}</span>
                      <span className="text-xs text-gray-400 mt-1">TO</span>
                      <span>{s.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{s.carrier}</td>
                  <td className="px-6 py-4">
                    <Badge variant={
                      s.status === ShipmentStatus.DELIVERED ? 'success' :
                      s.status === ShipmentStatus.EXCEPTION || s.status === ShipmentStatus.CANCELLED ? 'error' :
                      'default'
                    }>
                      {s.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">${s.cost.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => navigate(`/tracking/${s.id}`)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};