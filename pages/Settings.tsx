import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { User, UserRole } from '../types';
import { Users, CreditCard, ShieldCheck, Bell, Check, Code, Copy, Eye, EyeOff, X } from 'lucide-react';

interface SettingsProps {
  user: User;
  onUpgrade: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ user, onUpgrade }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [showTestKey, setShowTestKey] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Member');
  const [inviteSent, setInviteSent] = useState(false);
  
  const isBusiness = user.role === UserRole.BUSINESS;
  const apiKey = "sk_live_51M..."; 
  const testApiKey = "sk_test_99T...";

  const tabs = [
    { id: 'profile', label: 'Profile', icon: null },
    { id: 'billing', label: 'Billing & Plan', icon: <CreditCard size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    ...(isBusiness ? [
      { id: 'team', label: 'Team', icon: <Users size={18} /> },
      { id: 'api', label: 'API & Developers', icon: <Code size={18} /> },
      { id: 'verification', label: 'Verification', icon: <ShieldCheck size={18} /> }
    ] : [])
  ];

  const plans = [
    { name: 'Free', price: '$0', period: '/mo', features: ['5 Shipments/mo', 'Basic Tracking', 'Email Support'], current: !isBusiness },
    { name: 'Standard', price: '$29', period: '/mo', features: ['50 Shipments/mo', 'Teams (up to 3)', 'Priority Support', 'Rate Comparison'], current: isBusiness && user.companyName !== 'Premium Corp' }, // Mock logic
    { name: 'Premium', price: '$99', period: '/mo', features: ['Unlimited Shipments', 'Unlimited Teams', 'Dedicated Agent', 'Analytics & API'], current: false }
  ];

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteSent(true);
    setTimeout(() => {
      setInviteSent(false);
      setShowInviteModal(false);
      setInviteEmail('');
    }, 1500);
  };

  return (
    <div className="space-y-6 relative">
      {/* Invite Member Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
             <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-gray-900">Invite Team Member</h3>
                <button onClick={() => setShowInviteModal(false)}><X size={20} className="text-gray-500" /></button>
             </div>
             <div className="p-6">
                {inviteSent ? (
                   <div className="text-center py-4">
                     <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Check size={24} />
                     </div>
                     <p className="font-medium text-gray-900">Invitation Sent!</p>
                     <p className="text-sm text-gray-500">An email has been sent to {inviteEmail}</p>
                   </div>
                ) : (
                  <form onSubmit={handleInvite} className="space-y-4">
                    <Input 
                      label="Email Address" 
                      placeholder="colleague@company.com" 
                      type="email" 
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      required 
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                      <select 
                        className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        value={inviteRole}
                        onChange={(e) => setInviteRole(e.target.value)}
                      >
                        <option value="Admin">Admin (Full Access)</option>
                        <option value="Member">Member (Create Shipments)</option>
                        <option value="Viewer">Viewer (Read Only)</option>
                      </select>
                    </div>
                    <div className="pt-2 flex gap-3">
                      <Button type="button" variant="ghost" onClick={() => setShowInviteModal(false)} className="flex-1">Cancel</Button>
                      <Button type="submit" className="flex-1">Send Invite</Button>
                    </div>
                  </form>
                )}
             </div>
          </div>
        </div>
      )}

       <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
       
       <div className="flex flex-col lg:flex-row gap-6">
         {/* Sidebar Navigation for Settings - Responsive Switch */}
         {/* On Tablet (LG < 1024), this becomes a horizontal scrollable list. Updated padding for cleaner look. */}
         <div className="w-full lg:w-64 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 lg:gap-0 lg:space-y-1 pb-1 lg:pb-0 no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-2.5 lg:py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap lg:whitespace-normal flex-shrink-0 lg:flex-shrink border lg:border-transparent ${
                  activeTab === tab.id 
                    ? 'bg-white text-blue-600 shadow-sm border-gray-200 lg:bg-white lg:shadow-sm' 
                    : 'text-gray-600 hover:bg-white/50 border-transparent'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
         </div>

         {/* Content Area */}
         <div className="flex-1 min-w-0">
            {activeTab === 'profile' && (
              <Card title="Personal Information">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold shrink-0">
                       {user.firstName[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{user.firstName} {user.lastName}</h4>
                      <p className="text-gray-500 break-all">{user.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="First Name" defaultValue={user.firstName} />
                    <Input label="Last Name" defaultValue={user.lastName} />
                    <Input label="Email" defaultValue={user.email} disabled />
                    <Input label="Phone" defaultValue="+1 (555) 000-0000" />
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'team' && isBusiness && (
               <Card title="Team Management" actions={<Button size="sm" onClick={() => setShowInviteModal(true)}>Invite Member</Button>}>
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                         <div className="flex items-center gap-3">
                           <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">
                             {i === 1 ? 'JD' : 'AS'}
                           </div>
                           <div>
                             <p className="text-sm font-medium text-gray-900">{i === 1 ? 'John Doe' : 'Alice Smith'}</p>
                             <p className="text-xs text-gray-500">{i === 1 ? 'Owner' : 'Viewer'}</p>
                           </div>
                         </div>
                         <Badge variant={i === 1 ? 'default' : 'neutral'}>{i === 1 ? 'Admin' : 'Member'}</Badge>
                      </div>
                    ))}
                  </div>
               </Card>
            )}

            {activeTab === 'api' && isBusiness && (
               <Card title="API & Developer Tools">
                 <div className="space-y-6">
                   {/* Production Key */}
                   <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 gap-2">
                        <label className="text-sm font-medium text-gray-700">Production API Key</label>
                        <div className="flex gap-2 self-end sm:self-auto">
                          <button onClick={() => setShowKey(!showKey)} className="text-gray-500 hover:text-blue-600">
                             {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                          <button className="text-gray-500 hover:text-blue-600">
                             <Copy size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="font-mono text-sm bg-white border border-gray-200 p-2 rounded text-gray-600 break-all">
                        {showKey ? apiKey : 'sk_live_************************'}
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Keep this key secret. Use it to authenticate requests to the LogiSaaS API.
                      </p>
                   </div>

                   {/* Test Key */}
                   <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 gap-2">
                        <div className="flex items-center gap-2">
                          <label className="text-sm font-medium text-gray-700">Test API Key</label>
                          <Badge variant="warning">Sandbox</Badge>
                        </div>
                        <div className="flex gap-2 self-end sm:self-auto">
                          <button onClick={() => setShowTestKey(!showTestKey)} className="text-gray-500 hover:text-blue-600">
                             {showTestKey ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                          <button className="text-gray-500 hover:text-blue-600">
                             <Copy size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="font-mono text-sm bg-white border border-gray-200 p-2 rounded text-gray-600 break-all">
                        {showTestKey ? testApiKey : 'sk_test_************************'}
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Use this key for testing and development. Data created here will not affect production.
                      </p>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                        <h4 className="font-bold text-gray-900 flex items-center gap-2">
                          <Code size={16} className="text-blue-500" /> API Documentation
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">Read guides and references.</p>
                     </div>
                     <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                        <h4 className="font-bold text-gray-900 flex items-center gap-2">
                          <Check size={16} className="text-green-500" /> Webhooks
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">Manage event subscriptions.</p>
                     </div>
                   </div>
                 </div>
               </Card>
            )}

            {activeTab === 'verification' && isBusiness && (
               <Card title="Business Verification">
                  <div className="text-center py-8">
                     <ShieldCheck size={48} className="mx-auto text-green-500 mb-4" />
                     <h3 className="text-lg font-bold text-gray-900">Verified Business</h3>
                     <p className="text-gray-500 max-w-sm mx-auto mt-2">
                       Your business <strong>{user.companyName}</strong> has been verified. You have full access to all features.
                     </p>
                  </div>
               </Card>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-6">
                <Card title="Available Plans">
                   {/* Optimized grid for Tablet: 2 cols on SM/MD, 3 cols on XL */}
                   <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {plans.map((plan) => (
                        <div key={plan.name} className={`relative p-6 rounded-xl border flex flex-col ${plan.current ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50/50' : 'border-gray-200 bg-white'}`}>
                           {plan.current && (
                             <div className="absolute top-0 right-0 -mt-2 -mr-2 px-2 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                               Current
                             </div>
                           )}
                           <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                           <div className="my-3 flex items-baseline">
                              <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                              <span className="text-gray-500 ml-1">{plan.period}</span>
                           </div>
                           <ul className="space-y-2 mb-6 flex-1">
                             {plan.features.map(feat => (
                               <li key={feat} className="flex items-center text-sm text-gray-600">
                                 <Check size={14} className="text-green-500 mr-2 shrink-0" /> {feat}
                               </li>
                             ))}
                           </ul>
                           <Button 
                             className="w-full mt-auto" 
                             variant={plan.current ? "outline" : "primary"}
                             disabled={plan.current}
                             onClick={onUpgrade}
                           >
                             {plan.current ? 'Current Plan' : (plan.name === 'Free' ? 'Downgrade' : 'Upgrade')}
                           </Button>
                        </div>
                      ))}
                   </div>
                </Card>

                 <Card title="Payment Methods">
                   <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                      <div className="bg-gray-100 p-2 rounded"><CreditCard size={20} /></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Visa ending in 4242</p>
                        <p className="text-xs text-gray-500">Expires 12/25</p>
                      </div>
                      <Button variant="ghost" size="sm">Edit</Button>
                   </div>
                 </Card>
              </div>
            )}

            {activeTab === 'notifications' && (
               <Card title="Preferences">
                  <div className="space-y-4">
                     {['Shipment Updates', 'Order Confirmations', 'Marketing Emails'].map(item => (
                       <div key={item} className="flex items-center justify-between py-2">
                          <span className="text-sm text-gray-700">{item}</span>
                          <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-blue-600 checked:bg-blue-600 transition-all right-5 border-gray-300" defaultChecked />
                            <label className="toggle-label block overflow-hidden h-5 rounded-full bg-gray-300 cursor-pointer"></label>
                          </div>
                       </div>
                     ))}
                  </div>
               </Card>
            )}
         </div>
       </div>
    </div>
  );
};