import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  MagnifyingGlassIcon,
  ChevronDownIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  CheckCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon,
  ShoppingBagIcon,
  CurrencyRupeeIcon,
  MapPinIcon,
  ArrowPathIcon,
  UserIcon,
  UserPlusIcon,
  FunnelIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { adminApi } from '../../api/adminApi';
import { orderApi } from '../../api/orderApi';

// ─── Default Seed Customers Matching the Screenshot ──────────────────────────
const INITIAL_CUSTOMERS = [
  { 
    id: 'CUS1001', 
    name: 'Alex Johnson', 
    email: 'alex.johnson@email.com', 
    phone: '+1 987 654 3210', 
    ordersCount: 18, 
    totalSpent: 4250, 
    status: 'Active', 
    joinedOn: '12 May 2025',
    avatar: '/images/Reviews/user_1.png',
    address: '42, Baker Street, Richmond, London, UK',
    notes: 'Prefers contactless delivery and extra oregano flakes.'
  },
  { 
    id: 'CUS1002', 
    name: 'Emma Watson', 
    email: 'emma.watson@email.com', 
    phone: '+1 876 543 2109', 
    ordersCount: 12, 
    totalSpent: 2890, 
    status: 'Active', 
    joinedOn: '10 May 2025',
    avatar: '/images/Reviews/user_2.png',
    address: 'Room 501, West End Apartments, Manhattan, NY, USA',
    notes: 'Regular Friday evening pizza orders.'
  },
  { 
    id: 'CUS1003', 
    name: 'Michael Brown', 
    email: 'michael.brown@email.com', 
    phone: '+1 765 432 1098', 
    ordersCount: 25, 
    totalSpent: 5760, 
    status: 'Active', 
    joinedOn: '09 May 2025',
    avatar: '/images/Reviews/user_3.png',
    address: '90, Sunset Blvd, West Hollywood, CA, USA',
    notes: 'VIP Customer. Always orders Cheese Burst crust.'
  },
  { 
    id: 'CUS1004', 
    name: 'Sophia Davis', 
    email: 'sophia.davis@email.com', 
    phone: '+1 654 321 0987', 
    ordersCount: 9, 
    totalSpent: 1980, 
    status: 'Inactive', 
    joinedOn: '05 May 2025',
    avatar: '/images/Reviews/user_4.png',
    address: '101, Central Park Avenue, Sydney, Australia',
    notes: 'Account marked inactive due to address relocation.'
  },
  { 
    id: 'CUS1005', 
    name: 'Daniel Taylor', 
    email: 'daniel.taylor@email.com', 
    phone: '+1 543 210 9876', 
    ordersCount: 16, 
    totalSpent: 3450, 
    status: 'Active', 
    joinedOn: '01 May 2025',
    avatar: '/images/Reviews/user_5.png',
    address: '12th Main Road, HSR Layout, Sector 4, Bengaluru, India',
    notes: 'Prefers Spicy Veggie Blast with Garlic Breadsticks.'
  },
  { 
    id: 'CUS1006', 
    name: 'Olivia Martinez', 
    email: 'olivia.m@email.com', 
    phone: '+91 98765 43210', 
    ordersCount: 14, 
    totalSpent: 3120, 
    status: 'Active', 
    joinedOn: '28 Apr 2025',
    avatar: '/images/Reviews/user_6.png',
    address: '17, Whitefield, Bengaluru - 560066',
    notes: 'Office group lunch orders on Wednesdays.'
  },
  { 
    id: 'CUS1007', 
    name: 'William Taylor', 
    email: 'william.t@email.com', 
    phone: '+91 98765 54321', 
    ordersCount: 21, 
    totalSpent: 4890, 
    status: 'Active', 
    joinedOn: '24 Apr 2025',
    avatar: '/images/Reviews/user_7.png',
    address: '11, Rajajinagar, Bengaluru - 560010',
    notes: 'Frequent non-veg pizzas lover.'
  },
  { 
    id: 'CUS1008', 
    name: 'Ananya Joshi', 
    email: 'ananya.joshi@email.com', 
    phone: '+91 98765 65432', 
    ordersCount: 7, 
    totalSpent: 1650, 
    status: 'Active', 
    joinedOn: '20 Apr 2025',
    avatar: '/images/Reviews/user_8.png',
    address: '5, Koramangala, Bengaluru - 560034',
    notes: 'Prefers thin crust and extra dips.'
  }
];

const PRESET_AVATARS = [
  '/images/Reviews/user_1.png',
  '/images/Reviews/user_2.png',
  '/images/Reviews/user_3.png',
  '/images/Reviews/user_4.png',
  '/images/Reviews/user_5.png',
  '/images/Reviews/user_6.png',
  '/images/Reviews/user_7.png',
  '/images/Reviews/user_8.png',
  '/images/Reviews/user_9.png',
  '/images/Reviews/user_10.png'
];

const formatRupee = (val) => {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
};

const AdminCustomersPage = () => {
  // Customers List State with LocalStorage persistence fallback
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_customers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return INITIAL_CUSTOMERS;
  });

  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [limit, setLimit] = useState(5); // Default 5 items as in screenshot
  const [showAll, setShowAll] = useState(false);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Avatar picker state inside modal
  const [avatarTab, setAvatarTab] = useState('preset'); // 'preset', 'upload', 'url'

  // Toast
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    ordersCount: '0',
    totalSpent: '0',
    status: 'Active',
    joinedOn: '',
    avatar: '/images/Reviews/user_1.png',
    address: '',
    notes: ''
  });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ show: true, message, type });
    const timer = setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3500);
    return () => clearTimeout(timer);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('slicesprint_admin_customers', JSON.stringify(customers));
  }, [customers]);

  // Sync real users from MongoDB if available
  const syncLiveUsers = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await adminApi.getAllUsers();
      const usersData = res?.data || (Array.isArray(res) ? res : []);
      if (Array.isArray(usersData) && usersData.length > 0) {
        setCustomers(prev => {
          const existingEmails = new Set(prev.map(c => (c.email || '').toLowerCase()));
          const newFromDb = usersData
            .filter(u => u.email && !existingEmails.has(u.email.toLowerCase()))
            .map((u, idx) => ({
              id: `CUS${1010 + idx}`,
              name: u.name || 'Customer',
              email: u.email,
              phone: u.phone || '+91 98765 00000',
              ordersCount: 1,
              totalSpent: 450,
              status: 'Active',
              joinedOn: u.createdAt 
                ? new Date(u.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                : '15 May 2025',
              avatar: PRESET_AVATARS[idx % PRESET_AVATARS.length],
              address: u.address || 'Bengaluru, Karnataka',
              notes: 'Registered online platform user'
            }));
          if (newFromDb.length > 0) {
            return [...prev, ...newFromDb];
          }
          return prev;
        });
      }
    } catch (err) {
      // Keep using current state gracefully
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    syncLiveUsers(true);
  }, [syncLiveUsers]);

  // Filter logic
  const filteredCustomers = useMemo(() => {
    return customers.filter(cus => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !q ||
        cus.name.toLowerCase().includes(q) ||
        cus.email.toLowerCase().includes(q) ||
        cus.phone.toLowerCase().includes(q) ||
        cus.id.toLowerCase().includes(q);

      const matchesStatus = 
        statusFilter === 'All Status' || 
        cus.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, searchQuery, statusFilter]);

  // Sliced display list based on limit
  const displayedCustomers = useMemo(() => {
    if (showAll) return filteredCustomers;
    return filteredCustomers.slice(0, limit);
  }, [filteredCustomers, showAll, limit]);

  // Summary counts
  const stats = useMemo(() => {
    const total = customers.length;
    const active = customers.filter(c => c.status === 'Active').length;
    const inactive = customers.filter(c => c.status === 'Inactive').length;
    const totalSpentSum = customers.reduce((acc, c) => acc + (Number(c.totalSpent) || 0), 0);
    return { total, active, inactive, totalSpentSum };
  }, [customers]);

  // Handlers
  const handleOpenAdd = () => {
    setAvatarTab('preset');
    setFormData({
      name: '',
      email: '',
      phone: '',
      ordersCount: '0',
      totalSpent: '0',
      status: 'Active',
      joinedOn: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      avatar: PRESET_AVATARS[customers.length % PRESET_AVATARS.length],
      address: '',
      notes: ''
    });
    setIsAddModalOpen(true);
  };

  const handleExecuteAdd = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      showToast('Name and Email are required', 'error');
      return;
    }

    const nextIdNum = customers.reduce((max, c) => {
      const num = parseInt((c.id || '').replace('CUS', ''), 10);
      return !isNaN(num) && num > max ? num : max;
    }, 1005) + 1;

    const newCustomer = {
      id: `CUS${nextIdNum}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || '+91 98765 43210',
      ordersCount: parseInt(formData.ordersCount, 10) || 0,
      totalSpent: parseFloat(formData.totalSpent) || 0,
      status: formData.status,
      joinedOn: formData.joinedOn || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      avatar: formData.avatar || '/images/Reviews/user_1.png',
      address: formData.address || 'Address not specified',
      notes: formData.notes || ''
    };

    setCustomers(prev => [newCustomer, ...prev]);
    setIsAddModalOpen(false);
    showToast(`Added customer ${newCustomer.name} (${newCustomer.id})!`, 'success');
  };

  const handleOpenEdit = (cus, e) => {
    if (e) e.stopPropagation();
    setSelectedCustomer(cus);
    setAvatarTab('preset');
    setFormData({
      name: cus.name,
      email: cus.email,
      phone: cus.phone,
      ordersCount: cus.ordersCount.toString(),
      totalSpent: cus.totalSpent.toString(),
      status: cus.status,
      joinedOn: cus.joinedOn,
      avatar: cus.avatar || '/images/Reviews/user_1.png',
      address: cus.address || '',
      notes: cus.notes || ''
    });
    setIsEditModalOpen(true);
  };

  const handleExecuteEdit = (e) => {
    e.preventDefault();
    if (!selectedCustomer) return;

    setCustomers(prev => prev.map(c => {
      if (c.id === selectedCustomer.id) {
        return {
          ...c,
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          ordersCount: parseInt(formData.ordersCount, 10) || 0,
          totalSpent: parseFloat(formData.totalSpent) || 0,
          status: formData.status,
          avatar: formData.avatar,
          address: formData.address,
          notes: formData.notes
        };
      }
      return c;
    }));

    setIsEditModalOpen(false);
    showToast(`Updated customer details for ${formData.name}`, 'success');
  };

  const handleOpenView = (cus, e) => {
    if (e) e.stopPropagation();
    setSelectedCustomer(cus);
    setIsViewModalOpen(true);
  };

  const handleOpenDelete = (cus, e) => {
    if (e) e.stopPropagation();
    setSelectedCustomer(cus);
    setIsDeleteModalOpen(true);
  };

  const handleExecuteDelete = () => {
    if (!selectedCustomer) return;
    setCustomers(prev => prev.filter(c => c.id !== selectedCustomer.id));
    setIsDeleteModalOpen(false);
    showToast(`Customer ${selectedCustomer.name} removed`, 'success');
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image file must be under 5MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target && uploadEvent.target.result;
      setFormData(prev => ({ ...prev, avatar: dataUrl }));
      showToast('Profile image loaded!', 'success');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16 font-sans">
      
      {/* ── Toast Notification ── */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-semibold transition-all animate-in slide-in-from-bottom-2 duration-200 ${
          toast.type === 'success' 
            ? 'bg-white text-emerald-800 border-emerald-100 shadow-emerald-100' 
            : 'bg-red-50 text-red-800 border-red-100 shadow-red-100'
        }`}>
          {toast.type === 'success' ? (
            <CheckCircleIcon className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          ) : (
            <ExclamationTriangleIcon className="w-5 h-5 text-red-500 flex-shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-7">

        {/* ── Top Header Bar (Matching Reference Screenshot) ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-7">
          
          {/* Left: Brand Icon + Title & Subtitle */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF4C00] shadow-xs flex-shrink-0">
              <svg className="w-6 h-6 stroke-[2.2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-[26px] sm:text-[30px] font-black text-slate-900 tracking-tight leading-none">
                Customers
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1.5">
                Manage all registered customers and their details
              </p>
            </div>
          </div>

          {/* Right Controls: Search + Status Dropdown + Add Customer Button */}
          <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
            
            {/* Search Input */}
            <div className="relative flex-grow sm:w-64">
              <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 stroke-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search customers..."
                className="w-full bg-white border border-slate-200 rounded-2xl pl-10 pr-8 py-2.5 text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 shadow-xs transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <XMarkIcon className="w-3.5 h-3.5 stroke-2" />
                </button>
              )}
            </div>

            {/* Status Dropdown Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-white border border-slate-200 rounded-2xl pl-4 pr-9 py-2.5 text-xs font-black text-slate-700 focus:outline-none focus:border-orange-500 cursor-pointer shadow-xs"
              >
                <option value="All Status">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none stroke-[2.5]" />
            </div>

            {/* Add Customer Button */}
            <button
              onClick={handleOpenAdd}
              className="bg-gradient-to-r from-[#FF4C00] to-[#FF6B00] hover:from-[#e04300] hover:to-[#e66000] text-white font-black text-xs px-5 py-2.5 rounded-2xl shadow-md shadow-orange-500/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <PlusIcon className="w-4 h-4 stroke-[3]" />
              <span>+ Add Customer</span>
            </button>

          </div>
        </div>

        {/* ── Main Customer Table Card ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          {/* Table Viewport */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">Customer ID</th>
                  <th className="py-4 px-3 font-black">Name</th>
                  <th className="py-4 px-3 font-black">Email</th>
                  <th className="py-4 px-3 font-black">Phone</th>
                  <th className="py-4 px-3 font-black text-center">Total Orders</th>
                  <th className="py-4 px-3 font-black">Total Spent</th>
                  <th className="py-4 px-3 font-black">Status</th>
                  <th className="py-4 px-3 font-black">Joined On</th>
                  <th className="py-4 px-3 font-black text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No customers found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  displayedCustomers.map((cus) => {
                    const isActive = cus.status === 'Active';
                    const nameParts = (cus.name || '').trim().split(' ');
                    const firstName = nameParts[0] || '';
                    const lastName = nameParts.slice(1).join(' ') || '';

                    // Split phone number on whitespace for authentic 3-tier presentation
                    const phoneParts = (cus.phone || '').trim().split(' ');

                    return (
                      <tr 
                        key={cus.id}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* CUSTOMER ID */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-500 whitespace-nowrap">
                          {cus.id}
                        </td>

                        {/* NAME with Project Avatar */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                              <img
                                src={cus.avatar || '/images/Reviews/user_1.png'}
                                alt={cus.name}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = '/images/Reviews/user_1.png';
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <span className="text-[13.5px] font-black text-slate-900 block">
                                {firstName}
                              </span>
                              {lastName && (
                                <span className="text-[13.5px] font-black text-slate-900 block">
                                  {lastName}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* EMAIL */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-600 whitespace-nowrap">
                          {cus.email}
                        </td>

                        {/* PHONE (Multi-line formatted as shown in image) */}
                        <td className="py-4 px-3 text-[12px] font-black text-slate-700 leading-tight whitespace-nowrap">
                          {phoneParts.length >= 3 ? (
                            <div>
                              <span>{phoneParts.slice(0, 2).join(' ')}</span>
                              <span className="block">{phoneParts[2] || ''}</span>
                              {phoneParts[3] && <span className="block">{phoneParts[3]}</span>}
                            </div>
                          ) : (
                            <span>{cus.phone}</span>
                          )}
                        </td>

                        {/* TOTAL ORDERS */}
                        <td className="py-4 px-3 text-center">
                          <span className="text-sm font-black text-slate-900">
                            {cus.ordersCount}
                          </span>
                        </td>

                        {/* TOTAL SPENT */}
                        <td className="py-4 px-3">
                          <span className="text-sm font-black text-slate-900">
                            {formatRupee(cus.totalSpent)}
                          </span>
                        </td>

                        {/* STATUS */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 text-[11px] font-black px-3 py-1 rounded-full border ${
                            isActive
                              ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]/60'
                              : 'bg-red-50 text-red-600 border-red-200'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              isActive ? 'bg-[#10B981]' : 'bg-red-500'
                            }`} />
                            {cus.status}
                          </span>
                        </td>

                        {/* JOINED ON */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 leading-tight whitespace-nowrap">
                          {cus.joinedOn}
                        </td>

                        {/* ACTION (Eye, Pencil, Trash) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Button */}
                            <button
                              onClick={(e) => handleOpenView(cus, e)}
                              title="View Customer Details"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <EyeIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Edit Button */}
                            <button
                              onClick={(e) => handleOpenEdit(cus, e)}
                              title="Edit Customer Details"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 border border-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <PencilIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Delete Button */}
                            <button
                              onClick={(e) => handleOpenDelete(cus, e)}
                              title="Delete Customer"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-600 border border-slate-200 hover:border-red-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <TrashIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* ── Setted Limit & Pagination Controls ── */}
          <div className="border-t border-slate-100 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400">
                Showing <strong className="text-slate-800">{displayedCustomers.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredCustomers.length}</strong> registered customers
              </span>

              {/* Limit Pill Chooser */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">Limit:</span>
                {[5, 10, 20].map((num) => (
                  <button
                    key={num}
                    onClick={() => { setLimit(num); setShowAll(false); }}
                    className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                      !showAll && limit === num
                        ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button
                  onClick={() => setShowAll(true)}
                  className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                    showAll
                      ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All
                </button>
              </div>
            </div>

            {/* Toggle View Button */}
            {filteredCustomers.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 5 Customers <' : 'View All Customers >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: Add Customer ── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-xl shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <UserPlusIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Add New Customer</span>
            </div>

            <form onSubmit={handleExecuteAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Customer Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Johnson"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex.johnson@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+1 987 654 3210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Total Orders Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.ordersCount}
                    onChange={(e) => setFormData({ ...formData, ordersCount: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Total Spent (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.totalSpent}
                    onChange={(e) => setFormData({ ...formData, totalSpent: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    placeholder="Street, City, Pincode"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* ── Avatar Image Section with Project Library ── */}
                <div className="col-span-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="block text-xs font-black text-slate-800 uppercase tracking-wide">
                      Customer Profile Photo
                    </label>
                    <div className="flex gap-1 bg-slate-100 p-0.5 rounded-xl text-[10.5px] font-black">
                      <button
                        type="button"
                        onClick={() => setAvatarTab('preset')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'preset' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🧑 Pick Preset
                      </button>
                      <button
                        type="button"
                        onClick={() => setAvatarTab('upload')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'upload' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        📁 Upload
                      </button>
                      <button
                        type="button"
                        onClick={() => setAvatarTab('url')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          avatarTab === 'url' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🔗 URL
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    {/* Live Avatar Preview */}
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-400 bg-white shadow-xs flex-shrink-0">
                      <img
                        src={formData.avatar}
                        alt="Avatar preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = '/images/Reviews/user_1.png'; }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      {avatarTab === 'preset' && (
                        <div>
                          <p className="text-[11px] font-bold text-slate-500 mb-2">
                            Select an avatar from the pizza shop user library:
                          </p>
                          <div className="flex gap-2 overflow-x-auto pb-1">
                            {PRESET_AVATARS.map((av, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, avatar: av }))}
                                className={`w-10 h-10 rounded-full overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                                  formData.avatar === av ? 'border-[#FF4C00] ring-2 ring-orange-200 scale-95 shadow-xs' : 'border-slate-200'
                                }`}
                              >
                                <img src={av} alt={`User ${idx + 1}`} className="w-full h-full object-cover" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {avatarTab === 'upload' && (
                        <div>
                          <label className="flex items-center justify-center gap-2 bg-white hover:bg-orange-50/60 border-2 border-dashed border-slate-300 hover:border-[#FF4C00] text-slate-700 hover:text-[#FF4C00] py-2.5 px-3 rounded-xl text-xs font-black cursor-pointer transition-all shadow-xs">
                            <span>📷 Choose photo from computer</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleFileChange}
                            />
                          </label>
                        </div>
                      )}

                      {avatarTab === 'url' && (
                        <div>
                          <input
                            type="text"
                            placeholder="Paste avatar URL (e.g. /images/... or https://...)"
                            value={formData.avatar}
                            onChange={(e) => setFormData(prev => ({ ...prev, avatar: e.target.value }))}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-orange-500"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex gap-3 pt-5 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-xs py-3.5 rounded-2xl border border-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#FF4C00] hover:bg-[#e04300] text-white font-black text-xs py-3.5 rounded-2xl shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Confirm & Add Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Edit Customer ── */}
      {isEditModalOpen && selectedCustomer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-xl shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PencilIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Edit Customer: {selectedCustomer.name} ({selectedCustomer.id})</span>
            </div>

            <form onSubmit={handleExecuteEdit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Customer Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Total Orders Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.ordersCount}
                    onChange={(e) => setFormData({ ...formData, ordersCount: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Total Spent (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.totalSpent}
                    onChange={(e) => setFormData({ ...formData, totalSpent: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Avatar Choice */}
                <div className="col-span-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-400 bg-white shadow-xs flex-shrink-0">
                      <img
                        src={formData.avatar}
                        alt="Avatar preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = '/images/Reviews/user_1.png'; }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold text-slate-500 mb-2">
                        Change customer avatar:
                      </p>
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {PRESET_AVATARS.map((av, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, avatar: av }))}
                            className={`w-9 h-9 rounded-full overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                              formData.avatar === av ? 'border-[#FF4C00] ring-2 ring-orange-200 scale-95 shadow-xs' : 'border-slate-200'
                            }`}
                          >
                            <img src={av} alt={`User ${idx + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex gap-3 pt-5 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-xs py-3.5 rounded-2xl border border-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#FF4C00] hover:bg-[#e04300] text-white font-black text-xs py-3.5 rounded-2xl shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: View Customer Details Drawer / Modal ── */}
      {isViewModalOpen && selectedCustomer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsViewModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Profile Header */}
            <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#FF4C00] shadow-md flex-shrink-0">
                <img
                  src={selectedCustomer.avatar}
                  alt={selectedCustomer.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-slate-900 leading-none">
                    {selectedCustomer.name}
                  </h3>
                  <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
                    selectedCustomer.status === 'Active'
                      ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]/60'
                      : 'bg-red-50 text-red-600 border-red-200'
                  }`}>
                    ● {selectedCustomer.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-400 mt-1">
                  ID: <span className="text-slate-700 font-extrabold">{selectedCustomer.id}</span> · Joined on {selectedCustomer.joinedOn}
                </p>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 gap-3 my-5">
              <div className="bg-orange-50/60 border border-orange-100 rounded-2xl p-4 text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Total Orders
                </span>
                <span className="text-2xl font-black text-slate-900 block">
                  {selectedCustomer.ordersCount}
                </span>
              </div>
              <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Total Spent
                </span>
                <span className="text-2xl font-black text-[#059669] block">
                  {formatRupee(selectedCustomer.totalSpent)}
                </span>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs font-semibold text-slate-700 mb-5">
              <div className="flex items-center gap-3">
                <EnvelopeIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span className="font-bold text-slate-900">{selectedCustomer.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <PhoneIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span className="font-bold text-slate-900">{selectedCustomer.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPinIcon className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span className="font-medium text-slate-600 leading-relaxed">{selectedCustomer.address}</span>
              </div>
            </div>

            {selectedCustomer.notes && (
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3.5 text-xs text-amber-900 font-medium mb-5">
                📝 <strong>Customer Notes:</strong> {selectedCustomer.notes}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleOpenEdit(selectedCustomer);
                }}
                className="flex-1 bg-[#FF4C00] hover:bg-[#e04300] text-white font-black text-xs py-3.5 rounded-2xl shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5"
              >
                <PencilIcon className="w-4 h-4 stroke-[2.5]" />
                <span>Edit Profile</span>
              </button>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs py-3.5 rounded-2xl transition-all cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL: Delete Confirmation ── */}
      {isDeleteModalOpen && selectedCustomer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-sm shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <TrashIcon className="w-7 h-7 stroke-[2.2]" />
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-1">
              Delete Customer?
            </h3>
            <p className="text-xs font-semibold text-slate-500 mb-6 leading-relaxed">
              Are you sure you want to delete <strong>{selectedCustomer.name}</strong> ({selectedCustomer.id})? This will remove their record from the customers directory.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-xs py-3 rounded-2xl border border-slate-200 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExecuteDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-black text-xs py-3 rounded-2xl shadow-md shadow-red-500/20 transition-all cursor-pointer active:scale-95"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminCustomersPage;
