import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Search, Plus, ShoppingCart } from 'lucide-react';

export const Inventory: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSkus, setSelectedSkus] = useState<Set<string>>(new Set());

  const inventory = [
    { sku: 'BX-001', name: 'Shipping Box (Small)', qty: 1200, loc: 'A1-02', price: 0.50 },
    { sku: 'BX-002', name: 'Shipping Box (Medium)', qty: 450, loc: 'A1-03', price: 0.85 },
    { sku: 'TP-001', name: 'Packing Tape', qty: 32, loc: 'B2-01', price: 2.99 },
    { sku: 'BL-001', name: 'Bubble Wrap (Roll)', qty: 15, loc: 'B2-02', price: 12.50 },
  ];

  const toggleSelection = (sku: string) => {
    const newSelection = new Set(selectedSkus);
    if (newSelection.has(sku)) {
      newSelection.delete(sku);
    } else {
      newSelection.add(sku);
    }
    setSelectedSkus(newSelection);
  };

  const handleCreateOrder = () => {
    const selectedItems = inventory.filter(i => selectedSkus.has(i.sku));
    navigate('/orders/new', { state: { initialItems: selectedItems } });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Inventory</h2>
           <p className="text-gray-500 text-sm">Manage stock and create orders directly.</p>
        </div>
        <div className="flex gap-2">
           {selectedSkus.size > 0 && (
             <Button onClick={handleCreateOrder}>
               <ShoppingCart size={16} className="mr-2" />
               Create Order ({selectedSkus.size})
             </Button>
           )}
           <Button variant="outline"><Plus size={16} className="mr-2"/> Add Item</Button>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
         <div className="flex-1 relative">
           <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
           <Input placeholder="Search SKU, name..." className="pl-10" />
         </div>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
             <tr>
               <th className="p-4 w-10">
                 <input 
                   type="checkbox" 
                   className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                   onChange={(e) => {
                     if (e.target.checked) setSelectedSkus(new Set(inventory.map(i => i.sku)));
                     else setSelectedSkus(new Set());
                   }}
                   checked={selectedSkus.size === inventory.length && inventory.length > 0}
                 />
               </th>
               <th className="p-4 font-medium text-gray-500">SKU</th>
               <th className="p-4 font-medium text-gray-500">Item Name</th>
               <th className="p-4 font-medium text-gray-500">Location</th>
               <th className="p-4 font-medium text-gray-500">Unit Cost</th>
               <th className="p-4 font-medium text-gray-500 text-right">Quantity</th>
             </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {inventory.map((item, i) => (
              <tr key={i} className={`hover:bg-gray-50 transition-colors ${selectedSkus.has(item.sku) ? 'bg-blue-50/30' : ''}`}>
                <td className="p-4">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    checked={selectedSkus.has(item.sku)}
                    onChange={() => toggleSelection(item.sku)}
                  />
                </td>
                <td className="p-4 font-mono text-gray-600">{item.sku}</td>
                <td className="p-4 font-medium text-gray-900">{item.name}</td>
                <td className="p-4 text-gray-500">{item.loc}</td>
                <td className="p-4 text-gray-500">${item.price.toFixed(2)}</td>
                <td className={`p-4 text-right font-bold ${item.qty < 50 ? 'text-red-600' : 'text-green-600'}`}>
                   {item.qty}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};