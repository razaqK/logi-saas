import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { OrderStatus } from '../types';
import { Plus, Truck, X, ArrowLeft, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PaymentForm } from '../components/PaymentForm';

export const Orders: React.FC = () => {
  const navigate = useNavigate();
  const [selectedOrders, setSelectedOrders] = useState<Set<string>>(new Set());
  const [showBulkShipModal, setShowBulkShipModal] = useState(false);
  
  // Bulk Shipping State
  const [bulkStep, setBulkStep] = useState(1);
  const [selectedCarrier, setSelectedCarrier] = useState<any>(null);

  const carriers = [
    { id: 'usps', name: 'USPS Priority', price: 8.50, days: 2 },
    { id: 'ups', name: 'UPS Ground', price: 10.00, days: 4 },
    { id: 'fedex', name: 'FedEx Standard', price: 12.50, days: 3 },
  ];

  const orders = [
    { 
      id: 'ORD-001', 
      customer: 'Acme Corp', 
      items: 12, 
      value: 1200.00, 
      status: OrderStatus.NEW, 
      date: '2h ago',
      details: {
        recipient: { name: 'Acme Corp', email: 'log@acme.com', phone: '555-0101', street: '123 Ind', city: 'Chi', state: 'IL', zip: '60601' },
        lineItems: [{ name: 'Widget', qty: 10 }]
      }
    },
    { 
      id: 'ORD-002', 
      customer: 'John Doe', 
      items: 1, 
      value: 50.00, 
      status: OrderStatus.READY_TO_SHIP, 
      date: '5h ago',
      details: {
        recipient: { name: 'John Doe', email: 'jd@ex.com', phone: '555-0102', street: '42 Maple', city: 'Spr', state: 'OR', zip: '97477' },
        lineItems: [{ name: 'Headphones', qty: 1 }]
      }
    },
    { 
      id: 'ORD-003', 
      customer: 'TechStart Inc', 
      items: 5, 
      value: 450.00, 
      status: OrderStatus.SHIPPED, 
      date: '1d ago',
      details: {
        recipient: { name: 'Tech', email: 'ship@tech.io', phone: '555-0103', street: '100 Inn', city: 'SF', state: 'CA', zip: '94105' },
        lineItems: []
      }
    },
  ];

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedOrders);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedOrders(newSet);
  };

  const handleShipOrder = (order: any) => {
    navigate('/book/standard', { 
      state: { 
        order: {
          id: order.id,
          recipient: order.details.recipient,
          items: order.details.lineItems
        } 
      } 
    });
  };

  const openBulkModal = () => {
    setBulkStep(1);
    setSelectedCarrier(carriers[0]); // Default to first option
    setShowBulkShipModal(true);
  };

  const handleBulkSuccess = () => {
    setShowBulkShipModal(false);
    setSelectedOrders(new Set());
    // In a real app, refresh list or update statuses
    navigate('/shipments');
  };

  return (
    <div className="space-y-6 relative">
      {/* Bulk Ship Modal */}
      {showBulkShipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden m-4">
             <div className="p-4 border-b flex justify-between items-center bg-gray-50">
               <h3 className="font-bold text-gray-900 flex items-center gap-2">
                 <Truck size={18} className="text-blue-600"/> 
                 {bulkStep === 1 ? 'Select Carrier' : 'Confirm Payment'}
               </h3>
               <button onClick={() => setShowBulkShipModal(false)}><X size={20} className="text-gray-500" /></button>
             </div>
             <div className="p-6">
                {bulkStep === 1 && (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                      Select a shipping service for the <strong>{selectedOrders.size} selected orders</strong>. 
                      This service will be applied to all packages.
                    </p>

                    <div className="space-y-3">
                      {carriers.map((c) => (
                        <label key={c.id} className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${selectedCarrier?.id === c.id ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'hover:border-blue-300 hover:bg-gray-50'}`}>
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="bulkCarrier" 
                              checked={selectedCarrier?.id === c.id}
                              onChange={() => setSelectedCarrier(c)}
                              className="text-blue-600 focus:ring-blue-500" 
                            />
                            <div>
                                <div className="font-medium text-gray-900">{c.name}</div>
                                <div className="text-xs text-gray-500">{c.days} day(s) est.</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">${c.price.toFixed(2)}</div>
                            <div className="text-xs text-gray-500">per order</div>
                          </div>
                        </label>
                      ))}
                    </div>

                    <div className="pt-4 flex justify-between items-center border-t mt-2">
                      <div className="text-sm">
                        <span className="text-gray-500">Est. Total: </span>
                        <span className="font-bold text-gray-900">${((selectedCarrier?.price || 0) * selectedOrders.size).toFixed(2)}</span>
                      </div>
                      <Button onClick={() => setBulkStep(2)}>Continue</Button>
                    </div>
                  </div>
                )}

                {bulkStep === 2 && selectedCarrier && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-2">
                      <h4 className="text-sm font-bold text-blue-900 mb-2 flex items-center gap-2">
                        <Truck size={14} /> Shipment Summary
                      </h4>
                      <div className="flex justify-between items-center text-sm mb-1">
                        <span className="text-gray-600">Orders Selected:</span>
                        <span className="font-medium text-gray-900">{selectedOrders.size}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm mb-1">
                        <span className="text-gray-600">Carrier Service:</span>
                        <span className="font-medium text-gray-900">{selectedCarrier.name}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm mb-1">
                        <span className="text-gray-600">Rate per Order:</span>
                        <span className="font-medium text-gray-900">${selectedCarrier.price.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-blue-200 my-2 pt-2 flex justify-between items-center text-base font-bold text-blue-900">
                        <span>Total Cost:</span>
                        <span>${(selectedOrders.size * selectedCarrier.price).toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <PaymentForm 
                      amount={selectedOrders.size * selectedCarrier.price}
                      onSuccess={handleBulkSuccess}
                      onCancel={() => setBulkStep(1)}
                      isModal
                    />
                  </div>
                )}
             </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Orders</h2>
           <p className="text-sm text-gray-500">Manage customer orders before they are shipped.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           {selectedOrders.size > 0 && (
             <Button onClick={openBulkModal} className="flex-1 sm:flex-none">
               <Truck size={16} className="mr-2" /> Ship ({selectedOrders.size})
             </Button>
           )}
           <Button onClick={() => navigate('/orders/new')} className="flex-1 sm:flex-none">
             <Plus size={16} className="mr-2" /> Create Order
           </Button>
        </div>
      </div>

      {/* Changed Breakpoint to XL to prevent squished table on Tablet */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
         <Card className="xl:col-span-2 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[600px] xl:min-w-0">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/50">
                    <th className="p-3 w-10">
                       <input 
                         type="checkbox"
                         onChange={(e) => {
                           if (e.target.checked) setSelectedOrders(new Set(orders.map(o => o.id)));
                           else setSelectedOrders(new Set());
                         }}
                         checked={selectedOrders.size === orders.length && orders.length > 0}
                         className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                       />
                    </th>
                    <th className="p-3 font-medium">Order ID</th>
                    <th className="p-3 font-medium">Customer</th>
                    <th className="p-3 font-medium">Value</th>
                    <th className="p-3 font-medium">Status</th>
                    <th className="p-3 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map(o => (
                    <tr key={o.id} className={`hover:bg-gray-50 transition-colors ${selectedOrders.has(o.id) ? 'bg-blue-50/30' : ''}`}>
                      <td className="p-3">
                        <input 
                          type="checkbox"
                          checked={selectedOrders.has(o.id)}
                          onChange={() => toggleSelection(o.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="p-3 font-medium whitespace-nowrap">{o.id}</td>
                      <td className="p-3 text-gray-700">{o.customer}</td>
                      <td className="p-3 whitespace-nowrap">${o.value.toFixed(2)}</td>
                      <td className="p-3">
                        <Badge variant={
                          o.status === OrderStatus.NEW ? 'warning' :
                          o.status === OrderStatus.READY_TO_SHIP ? 'success' : 'neutral'
                        }>
                          {o.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-right whitespace-nowrap">
                         {o.status === OrderStatus.READY_TO_SHIP ? (
                           <Button size="sm" onClick={() => handleShipOrder(o)}>Ship Now</Button>
                         ) : (
                           <Button size="sm" variant="ghost">Details</Button>
                         )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </Card>
         
         <div className="space-y-6">
           <Card title="Order Stats">
             <div className="space-y-4">
               <div className="flex justify-between items-center">
                 <span className="text-gray-600">Unfulfilled</span>
                 <span className="font-bold text-lg">12</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-gray-600">Pending Payment</span>
                 <span className="font-bold text-lg">2</span>
               </div>
               <div className="space-y-1">
                 <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                 </div>
                 <p className="text-xs text-gray-400 text-center">70% fulfillment rate today</p>
               </div>
             </div>
           </Card>

           <Card title="Recent Activity" className="hidden xl:block">
             <div className="space-y-3">
                {[1,2,3].map(i => (
                    <div key={i} className="flex gap-3 items-start text-sm">
                        <div className="w-2 h-2 rounded-full bg-gray-300 mt-1.5 shrink-0" />
                        <div>
                            <p className="text-gray-700">Order #ORD-00{i} was shipped via UPS Ground.</p>
                            <p className="text-xs text-gray-400">2 hours ago</p>
                        </div>
                    </div>
                ))}
             </div>
           </Card>
         </div>
      </div>
    </div>
  );
};