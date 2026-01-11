import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { User, Plus, Trash2, Save, ShoppingCart, Search, X } from 'lucide-react';

// Mock Inventory Data (duplicated for simulation context)
const MOCK_INVENTORY = [
  { sku: 'BX-001', name: 'Shipping Box (Small)', price: 0.50 },
  { sku: 'BX-002', name: 'Shipping Box (Medium)', price: 0.85 },
  { sku: 'TP-001', name: 'Packing Tape', price: 2.99 },
  { sku: 'BL-001', name: 'Bubble Wrap (Roll)', price: 12.50 },
  { sku: 'EL-001', name: 'USB-C Cable', price: 9.99 },
  { sku: 'EL-002', name: 'Power Adapter', price: 19.99 },
];

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  sku?: string;
}

export const CreateOrder: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [showInventoryModal, setShowInventoryModal] = useState(false);

  // Form State
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const [items, setItems] = useState<OrderItem[]>([]);

  // Load items passed from Inventory page
  useEffect(() => {
    if (location.state?.initialItems) {
      const initial: OrderItem[] = location.state.initialItems.map((item: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: item.name,
        quantity: 1,
        unitPrice: item.price,
        sku: item.sku
      }));
      setItems(initial);
    }
  }, [location.state]);

  const handleCustomerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const addItem = (item: Partial<OrderItem>) => {
    const newItem: OrderItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: item.name || 'New Item',
      quantity: item.quantity || 1,
      unitPrice: item.unitPrice || 0,
      sku: item.sku
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const updateItem = (id: string, field: keyof OrderItem, value: any) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  };

  const handleSave = () => {
    setLoading(true);
    // Simulate API save
    setTimeout(() => {
      setLoading(false);
      navigate('/orders');
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 relative">
      {/* Inventory Modal */}
      {showInventoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-bold text-lg">Select Inventory Item</h3>
              <button onClick={() => setShowInventoryModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto space-y-2">
              {MOCK_INVENTORY.map(inv => (
                <div key={inv.sku} className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50">
                  <div>
                    <div className="font-medium text-gray-900">{inv.name}</div>
                    <div className="text-xs text-gray-500">SKU: {inv.sku} • ${inv.price.toFixed(2)}</div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => {
                    addItem({ name: inv.name, unitPrice: inv.price, sku: inv.sku });
                    setShowInventoryModal(false);
                  }}>Add</Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Create New Order</h2>
          <p className="text-gray-500">Draft an order for fulfillment. Payment is collected during shipment.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => navigate('/orders')}>Cancel</Button>
          <Button onClick={handleSave} isLoading={loading} disabled={items.length === 0}>
            <Save size={18} className="mr-2" /> Save Order
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Customer Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card title="Customer Details">
            <div className="space-y-4">
              <Input 
                label="Full Name" 
                name="name" 
                value={customer.name} 
                onChange={handleCustomerChange} 
                icon={<User size={16}/>} 
                placeholder="Customer Name"
              />
              <Input 
                label="Email" 
                name="email" 
                value={customer.email} 
                onChange={handleCustomerChange} 
                placeholder="email@example.com"
              />
              <Input 
                label="Phone" 
                name="phone" 
                value={customer.phone} 
                onChange={handleCustomerChange} 
                placeholder="(555) 000-0000"
              />
              <Input 
                label="Shipping Address" 
                name="address" 
                value={customer.address} 
                onChange={handleCustomerChange} 
                placeholder="123 Main St, City, State"
              />
            </div>
          </Card>
        </div>

        {/* Right Col: Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <Card 
            title="Order Items" 
            actions={
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setShowInventoryModal(true)}>
                  <Search size={14} className="mr-1"/> From Inventory
                </Button>
                <Button size="sm" variant="secondary" onClick={() => addItem({})}>
                  <Plus size={14} className="mr-1"/> Custom Item
                </Button>
              </div>
            }
          >
            {items.length === 0 ? (
              <div className="text-center py-12 text-gray-400 border-2 border-dashed border-gray-100 rounded-lg">
                <ShoppingCart size={48} className="mx-auto mb-3 opacity-20" />
                <p>No items added yet.</p>
                <p className="text-sm">Add items manually or from inventory.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="hidden sm:grid grid-cols-12 gap-4 text-sm font-medium text-gray-500 border-b pb-2">
                  <div className="col-span-6">Item Details</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>
                
                {items.map((item) => (
                  <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border-b border-gray-50 last:border-0 pb-4 last:pb-0">
                    <div className="col-span-6">
                       <input 
                         className="w-full font-medium text-gray-900 border-none p-0 focus:ring-0 placeholder-gray-400"
                         placeholder="Item Name"
                         value={item.name}
                         onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                       />
                       {item.sku && <span className="text-xs text-gray-400 block">SKU: {item.sku}</span>}
                    </div>
                    <div className="col-span-2 text-right">
                       <input 
                         type="number"
                         className="w-20 text-right border rounded px-2 py-1 text-sm"
                         value={item.unitPrice}
                         onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value))}
                       />
                    </div>
                    <div className="col-span-2 flex justify-center">
                       <input 
                         type="number"
                         className="w-16 text-center border rounded px-2 py-1 text-sm"
                         value={item.quantity}
                         onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value))}
                       />
                    </div>
                    <div className="col-span-2 text-right flex items-center justify-end gap-3">
                       <span className="font-bold">${(item.quantity * item.unitPrice).toFixed(2)}</span>
                       <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600">
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-end pt-4">
                  <div className="w-full sm:w-1/3 space-y-2">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Tax (0%)</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                      <span>Total</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};