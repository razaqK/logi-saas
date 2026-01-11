import React from 'react';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export const Analytics: React.FC = () => {
  const shipmentData = [
    { name: 'Mon', shipments: 4 },
    { name: 'Tue', shipments: 3 },
    { name: 'Wed', shipments: 10 },
    { name: 'Thu', shipments: 7 },
    { name: 'Fri', shipments: 12 },
    { name: 'Sat', shipments: 5 },
    { name: 'Sun', shipments: 2 },
  ];

  const costData = [
    { name: 'Week 1', cost: 120 },
    { name: 'Week 2', cost: 300 },
    { name: 'Week 3', cost: 250 },
    { name: 'Week 4', cost: 450 },
  ];

  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-bold text-gray-900">Performance Analytics</h2>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card title="Shipment Volume (Last 7 Days)">
            <div className="h-72 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={shipmentData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f3f4f6'}} />
                  <Bar dataKey="shipments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
         </Card>

         <Card title="Shipping Costs (This Month)">
            <div className="h-72 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={3} dot={{r: 4}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
         </Card>
       </div>
    </div>
  );
};