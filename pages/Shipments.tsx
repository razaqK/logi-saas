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
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none"><Filter size={16} className="mr-2"/> Filter</Button>
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none"><Download size={16} className="mr-2"/> Export</Button>
        </div>
      </div>

      <Card className="p-4 bg-blue-50/50 border-blue-100">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 w-full sm:max-w-lg">
             <Input 
               placeholder="Enter Tracking Number..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               icon={<Search size={16} />}
             />
          </div>
          <Button type="submit" className="w-full sm:w-auto">Track Package</Button>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px] md:min-w-0">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-500">Tracking #</th>
                <th className="px-4 py-3 font-medium text-gray-500 hidden sm:table-cell">Date</th>
                <th className="px-4 py-3 font-medium text-gray-500">Route</th>
                <th className="px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Carrier</th>
                <th className="px-4 py-3 font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 font-medium text-gray-500 text-right">Cost</th>
                <th className="px-4 py-3 font-medium text-gray-500"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {shipments.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <button 
                      onClick={() => navigate(`/tracking/${s.id}`)}
                      className="font-medium text-blue-600 hover:text-blue-800 flex items-center gap-2"
                    >
                      {s.id}
                      <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <div className="sm:hidden text-xs text-gray-400 mt-1">{s.created}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap hidden sm:table-cell">{s.created}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col min-w-[120px]">
                      <div className="flex items-center text-xs text-gray-400 gap-1">
                          <span className="w-8">FROM</span> <span className="text-gray-700 font-medium truncate">{s.origin}</span>
                      </div>
                      <div className="flex items-center text-xs text-gray-400 gap-1 mt-0.5">
                          <span className="w-8">TO</span> <span className="text-gray-700 font-medium truncate">{s.destination}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap hidden md:table-cell">{s.carrier}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge variant={
                      s.status === ShipmentStatus.DELIVERED ? 'success' :
                      s.status === ShipmentStatus.EXCEPTION || s.status === ShipmentStatus.CANCELLED ? 'error' :
                      'default'
                    }>
                      {s.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">${s.cost.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right">
                    <button 
                      onClick={() => navigate(`/tracking/${s.id}`)}
                      className="text-gray-400 hover:text-gray-600 p-1"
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