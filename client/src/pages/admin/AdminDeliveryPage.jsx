import React, { useState, useEffect, useMemo } from 'react';
import { 
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ArrowUpTrayIcon,
  EyeIcon,
  PhoneIcon,
  XMarkIcon,
  CheckCircleIcon,
  MapPinIcon,
  ClockIcon,
  CalendarIcon,
  ShoppingBagIcon,
  UserIcon,
  SparklesIcon,
  PlusIcon,
  TruckIcon,
  PhoneXMarkIcon,
  SpeakerWaveIcon,
  MicrophoneIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// ─── Preset Project Avatars ───────────────────────────────────────────────────
const USER_AVATARS = {
  alex: '/images/Reviews/user_1.png',
  emma: '/images/Reviews/user_2.png',
  michael: '/images/Reviews/user_3.png',
  sophia: '/images/Reviews/user_4.png',
  daniel: '/images/Reviews/user_5.png',
  rahul: '/images/Reviews/user_6.png',
  amit: '/images/Reviews/user_7.png',
  vikram: '/images/Reviews/user_8.png',
  suresh: '/images/Reviews/user_9.png',
  rohit: '/images/Reviews/user_10.png'
};

// ─── Default Deliveries Database Matching Screenshot Line-by-Line ─────────────
const INITIAL_DELIVERIES = [
  {
    orderId: 'ORD00156',
    customer: 'Alex Johnson',
    customerAvatar: USER_AVATARS.alex,
    partner: 'Rahul Kumar',
    partnerAvatar: USER_AVATARS.rahul,
    phone: '+1 987 654 3210',
    status: 'Out for Delivery',
    estTime: '25 mins',
    actTime: '-',
    location: 'Downtown, New York',
    address: '42, Baker Street, Downtown, New York, NY 10001',
    favoritePartner: true,
    createdTime: '10:45 AM',
    items: [
      { name: 'Margherita Pizza', size: 'Medium', qty: 1, price: 399 },
      { name: 'Garlic Bread', size: 'Regular', qty: 1, price: 129 }
    ]
  },
  {
    orderId: 'ORD00155',
    customer: 'Emma Watson',
    customerAvatar: USER_AVATARS.emma,
    partner: 'Amit Sharma',
    partnerAvatar: USER_AVATARS.amit,
    phone: '+1 876 543 2109',
    status: 'In Transit',
    estTime: '30 mins',
    actTime: '15 mins',
    location: 'Brooklyn, New York',
    address: 'Room 501, West End Apartments, Brooklyn, New York, NY 11201',
    favoritePartner: false,
    createdTime: '10:20 AM',
    items: [
      { name: 'Pepperoni Pizza', size: 'Large', qty: 2, price: 599 },
      { name: 'Coke (500ml)', size: 'Regular', qty: 2, price: 60 }
    ]
  },
  {
    orderId: 'ORD00154',
    customer: 'Michael Brown',
    customerAvatar: USER_AVATARS.michael,
    partner: 'Vikram Singh',
    partnerAvatar: USER_AVATARS.vikram,
    phone: '+1 765 432 1098',
    status: 'Delivered',
    estTime: '20 mins',
    actTime: '18 mins',
    location: 'Manhattan, New York',
    address: '90, Sunset Blvd, Manhattan, New York, NY 10028',
    favoritePartner: true,
    createdTime: '09:50 AM',
    items: [
      { name: 'Cheese Burst Pizza', size: 'Medium', qty: 1, price: 499 }
    ]
  },
  {
    orderId: 'ORD00153',
    customer: 'Sophia Davis',
    customerAvatar: USER_AVATARS.sophia,
    partner: 'Suresh Yadav',
    partnerAvatar: USER_AVATARS.suresh,
    phone: '+1 654 321 0987',
    status: 'Pending',
    estTime: '35 mins',
    actTime: '-',
    location: 'Queens, New York',
    address: '101, Central Park Avenue, Queens, New York, NY 11101',
    favoritePartner: false,
    createdTime: '09:15 AM',
    items: [
      { name: 'Margherita Pizza', size: 'Small', qty: 1, price: 249 },
      { name: 'Coke (500ml)', size: 'Regular', qty: 1, price: 60 }
    ]
  },
  {
    orderId: 'ORD00152',
    customer: 'Daniel Taylor',
    customerAvatar: USER_AVATARS.daniel,
    partner: 'Rohit Verma',
    partnerAvatar: USER_AVATARS.rohit,
    phone: '+1 543 210 9876',
    status: 'Cancelled',
    estTime: '-',
    actTime: '-',
    location: 'Bronx, New York',
    address: 'Block C, Concourse Village, Bronx, New York, NY 10451',
    favoritePartner: false,
    createdTime: '08:30 AM',
    items: [
      { name: 'Pepperoni Pizza', size: 'Small', qty: 1, price: 299 }
    ]
  },
  {
    orderId: 'ORD00151',
    customer: 'David Lee',
    customerAvatar: USER_AVATARS.alex,
    partner: 'Rahul Kumar',
    partnerAvatar: USER_AVATARS.rahul,
    phone: '+1 987 654 3210',
    status: 'Delivered',
    estTime: '25 mins',
    actTime: '22 mins',
    location: 'Staten Island, NY',
    address: '14 Bay Street, Staten Island, New York, NY 10301',
    favoritePartner: true,
    createdTime: 'Yesterday',
    items: [
      { name: 'Farmhouse Supreme', size: 'Medium', qty: 1, price: 419 }
    ]
  },
  {
    orderId: 'ORD00150',
    customer: 'Sarah Wilson',
    customerAvatar: USER_AVATARS.emma,
    partner: 'Amit Sharma',
    partnerAvatar: USER_AVATARS.amit,
    phone: '+1 876 543 2109',
    status: 'Delivered',
    estTime: '20 mins',
    actTime: '19 mins',
    location: 'Downtown, New York',
    address: '77 Wall St, Financial District, New York, NY 10005',
    favoritePartner: false,
    createdTime: 'Yesterday',
    items: [
      { name: 'Chicken Wings', size: 'Regular', qty: 2, price: 189 },
      { name: 'Choco Lava Cake', size: 'Regular', qty: 1, price: 109 }
    ]
  }
];

// Helper to format currency in Indian Rupees
const formatCurrency = (val) => {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
};

const AdminDeliveryPage = () => {
  // DB state persisting in LocalStorage with version check
  const [deliveries, setDeliveries] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_deliveries_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed reading deliveries from localStorage', e);
    }
    return INITIAL_DELIVERIES;
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [timeframeFilter, setTimeframeFilter] = useState('Today');

  // Limit & Pagination States
  const [limit, setLimit] = useState(5);
  const [showAll, setShowAll] = useState(false);

  // Modal Control States
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isCallingModalOpen, setIsCallingModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Selected delivery details
  const [selectedDelivery, setSelectedDelivery] = useState(null);

  // Calling simulator sub-states
  const [callState, setCallState] = useState('dialing'); // dialing, connected, ended
  const [callTimer, setCallTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);

  // Toast notifications State
  const [toast, setToast] = useState(null);

  // New Assign Delivery Form Data
  const [assignFormData, setAssignFormData] = useState({
    orderId: '',
    customer: '',
    partner: 'Rahul Kumar',
    phone: '+1 987 654 3210',
    status: 'Out for Delivery',
    estTime: '25 mins',
    location: 'Downtown, New York',
    address: ''
  });

  // Persist DB
  useEffect(() => {
    try {
      localStorage.setItem('slicesprint_deliveries_v3', JSON.stringify(deliveries));
    } catch (e) {
      console.error('Failed saving deliveries to localStorage', e);
    }
  }, [deliveries]);

  // Toast Auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Call simulation timer
  useEffect(() => {
    let interval = null;
    if (isCallingModalOpen && callState === 'connected') {
      interval = setInterval(() => {
        setCallTimer(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isCallingModalOpen, callState]);

  // Format call duration MM:SS
  const formatCallDuration = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Search and Filter Logic
  const filteredDeliveries = useMemo(() => {
    return deliveries.filter(del => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        (del.customer || '').toLowerCase().includes(query) || 
        (del.partner || '').toLowerCase().includes(query) || 
        (del.orderId || '').toLowerCase().includes(query) || 
        (del.location || '').toLowerCase().includes(query) ||
        (del.phone || '').toLowerCase().includes(query);

      const matchesStatus = 
        statusFilter === 'All Status' || 
        del.status === statusFilter;

      const matchesTimeframe = 
        timeframeFilter === 'All Time' ||
        (timeframeFilter === 'Today' && del.createdTime !== 'Yesterday') ||
        (timeframeFilter === 'Yesterday' && del.createdTime === 'Yesterday') ||
        timeframeFilter === 'This Week';

      return matchesSearch && matchesStatus && matchesTimeframe;
    });
  }, [deliveries, searchQuery, statusFilter, timeframeFilter]);

  // Slice based on Setted Limit
  const displayedDeliveries = useMemo(() => {
    if (showAll) return filteredDeliveries;
    return filteredDeliveries.slice(0, limit);
  }, [filteredDeliveries, showAll, limit]);

  // Trigger calling simulator
  const handleOpenCall = (delivery, e) => {
    if (e) e.stopPropagation();
    setSelectedDelivery(delivery);
    setCallState('dialing');
    setCallTimer(0);
    setIsMuted(false);
    setIsSpeaker(false);
    setIsCallingModalOpen(true);

    // Simulate connection after 1.8 seconds
    const timeout = setTimeout(() => {
      setCallState('connected');
    }, 1800);
    return () => clearTimeout(timeout);
  };

  // End Call
  const handleEndCall = () => {
    setCallState('ended');
    setTimeout(() => {
      setIsCallingModalOpen(false);
      setToast({
        title: 'Call Disconnected',
        message: `Call with ${selectedDelivery?.partner || 'Driver'} logged.`
      });
    }, 600);
  };

  // View Details
  const handleOpenView = (delivery, e) => {
    if (e) e.stopPropagation();
    setSelectedDelivery(delivery);
    setIsViewModalOpen(true);
  };

  // Update Status from View Modal
  const handleUpdateStatus = (newStatus) => {
    if (!selectedDelivery) return;
    setDeliveries(prev => prev.map(d => {
      if (d.orderId === selectedDelivery.orderId) {
        return { 
          ...d, 
          status: newStatus,
          actTime: newStatus === 'Delivered' ? '22 mins' : d.actTime
        };
      }
      return d;
    }));
    setSelectedDelivery(prev => ({
      ...prev,
      status: newStatus,
      actTime: newStatus === 'Delivered' ? '22 mins' : prev.actTime
    }));
    setToast({
      title: 'Status Updated',
      message: `${selectedDelivery.orderId} marked as ${newStatus}.`
    });
  };

  // Real CSV Export
  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      try {
        const headers = ['Order ID', 'Customer', 'Delivery Partner', 'Phone', 'Status', 'Estimated Time', 'Actual Time', 'Location', 'Address'];
        const rows = filteredDeliveries.map(d => [
          `"${d.orderId}"`,
          `"${d.customer}"`,
          `"${d.partner}"`,
          `"${d.phone}"`,
          `"${d.status}"`,
          `"${d.estTime}"`,
          `"${d.actTime}"`,
          `"${d.location}"`,
          `"${d.address}"`
        ]);
        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `delivery_manifest_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setToast({
          title: 'Export Complete',
          message: `Delivery manifest (${filteredDeliveries.length} orders) downloaded as CSV.`
        });
      } catch (err) {
        console.error('Export failed', err);
      } finally {
        setIsExporting(false);
      }
    }, 600);
  };

  // Handle Assign Form Submit
  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (!assignFormData.orderId.trim() || !assignFormData.customer.trim()) {
      alert('Please fill in Order ID and Customer Name.');
      return;
    }

    const newDelivery = {
      orderId: assignFormData.orderId.toUpperCase().trim(),
      customer: assignFormData.customer.trim(),
      customerAvatar: USER_AVATARS.alex,
      partner: assignFormData.partner,
      partnerAvatar: assignFormData.partner === 'Rahul Kumar' ? USER_AVATARS.rahul :
                     assignFormData.partner === 'Amit Sharma' ? USER_AVATARS.amit :
                     assignFormData.partner === 'Vikram Singh' ? USER_AVATARS.vikram :
                     assignFormData.partner === 'Suresh Yadav' ? USER_AVATARS.suresh : USER_AVATARS.rohit,
      phone: assignFormData.phone,
      status: assignFormData.status,
      estTime: assignFormData.estTime || '25 mins',
      actTime: '-',
      location: assignFormData.location || 'Downtown, New York',
      address: assignFormData.address || 'Standard Delivery Zone',
      favoritePartner: false,
      createdTime: 'Just now',
      items: [
        { name: 'Custom Order Item', size: 'Regular', qty: 1, price: 349 }
      ]
    };

    setDeliveries(prev => [newDelivery, ...prev]);
    setIsAssignModalOpen(false);

    setToast({
      title: 'Delivery Assigned',
      message: `${newDelivery.orderId} assigned to partner ${newDelivery.partner}.`
    });
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-16 font-sans text-left">
      
      {/* ── Toast Notification Banner ── */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.08)] px-5 py-4 rounded-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0 text-[#FF4C00]">
            <CheckCircleIcon className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900 leading-tight">{toast.title}</h4>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">{toast.message}</p>
          </div>
          <button 
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 ml-2 p-1 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <XMarkIcon className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* ── Top Header Section (Matches Screenshot) ── */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          
          {/* Brand Headline & Subtitle */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF5F0] border border-orange-100/80 flex items-center justify-center shadow-xs flex-shrink-0">
              <span className="text-2xl select-none leading-none">🛵</span>
            </div>
            <div>
              <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                Delivery Management
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-0.5">
                Manage delivery partners and track deliveries
              </p>
            </div>
          </div>

          {/* Search Bar, Filters, and Export controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-wrap">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60 min-w-[200px]">
              <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                <MagnifyingGlassIcon className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Search deliveries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] focus:ring-4 focus:ring-[#FF4C00]/5 transition-all shadow-xs font-semibold placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Status Dropdown */}
            <div className="relative min-w-[130px] flex-shrink-0">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Status">All Status</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            {/* Timeframe Dropdown (Today / Yesterday / This Week / All Time) */}
            <div className="relative min-w-[105px] flex-shrink-0">
              <select
                value={timeframeFilter}
                onChange={(e) => setTimeframeFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="Today">Today</option>
                <option value="Yesterday">Yesterday</option>
                <option value="This Week">This Week</option>
                <option value="All Time">All Time</option>
              </select>
            </div>

            {/* Export Button */}
            <button 
              onClick={handleExport}
              disabled={isExporting}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 font-black text-xs sm:text-sm px-5 py-2.5 rounded-2xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
              title="Download CSV delivery manifest"
            >
              {isExporting ? (
                <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <ArrowUpTrayIcon className="w-4 h-4 stroke-[2.5]" />
              )}
              <span>Export</span>
            </button>

            {/* + Assign Driver Button */}
            <button
              onClick={() => setIsAssignModalOpen(true)}
              className="bg-[#FF4C00] hover:bg-[#e64400] text-white font-black text-xs sm:text-sm px-5 py-2.5 rounded-2xl shadow-md shadow-orange-500/15 transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <PlusIcon className="w-4 h-4 stroke-[2.5]" />
              <span>Assign Delivery</span>
            </button>

          </div>
        </div>

        {/* ── Main Deliveries Data Table Card (Matches Screenshot Line-by-Line) ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">ORDER ID</th>
                  <th className="py-4 px-3 font-black">CUSTOMER</th>
                  <th className="py-4 px-3 font-black">DELIVERY PARTNER</th>
                  <th className="py-4 px-3 font-black">PHONE</th>
                  <th className="py-4 px-3 font-black">STATUS</th>
                  <th className="py-4 px-3 font-black">ESTIMATED TIME</th>
                  <th className="py-4 px-3 font-black">ACTUAL TIME</th>
                  <th className="py-4 px-3 font-black">LOCATION</th>
                  <th className="py-4 px-3 font-black text-center">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedDeliveries.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No deliveries found matching your search criteria.
                    </td>
                  </tr>
                ) : (
                  displayedDeliveries.map((del) => {
                    const cusParts = (del.customer || '').trim().split(' ');
                    const partnerParts = (del.partner || '').trim().split(' ');
                    const phoneParts = (del.phone || '').trim().split(' ');
                    const locationParts = (del.location || '').trim().split(', ');

                    return (
                      <tr 
                        key={del.orderId}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* ORDER ID */}
                        <td className="py-4 px-3 text-xs font-black text-slate-900 whitespace-nowrap">
                          {del.orderId}
                        </td>

                        {/* CUSTOMER (Round Avatar + Two-line Name matching screenshot) */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 min-w-10 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform select-none">
                              <img
                                src={del.customerAvatar || USER_AVATARS.alex}
                                alt={del.customer}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = USER_AVATARS.alex;
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <span className="text-[13px] font-black text-slate-900 block">
                                {cusParts[0] || ''}
                              </span>
                              {cusParts.length > 1 && (
                                <span className="text-[13px] font-black text-slate-900 block">
                                  {cusParts.slice(1).join(' ')}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* DELIVERY PARTNER (Round Avatar + Two-line Name) */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 min-w-10 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform select-none">
                              <img
                                src={del.partnerAvatar || USER_AVATARS.rahul}
                                alt={del.partner}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = USER_AVATARS.rahul;
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <span className="text-[13px] font-black text-slate-900 block">
                                {partnerParts[0] || ''}
                              </span>
                              {partnerParts.length > 1 && (
                                <span className="text-[13px] font-black text-slate-900 block">
                                  {partnerParts.slice(1).join(' ')}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* PHONE (Multi-line Presentation matching screenshot) */}
                        <td className="py-4 px-3 text-[12px] font-black text-slate-700 leading-tight whitespace-nowrap">
                          {phoneParts.length >= 3 ? (
                            <div>
                              <span>{phoneParts.slice(0, 3).join(' ')}</span>
                              {phoneParts[3] && <span className="block">{phoneParts[3]}</span>}
                            </div>
                          ) : (
                            <span>{del.phone}</span>
                          )}
                        </td>

                        {/* STATUS BADGE */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-black tracking-wide ${
                            del.status === 'Out for Delivery' ? 'bg-[#EBF8FF] text-[#0284C7]' :
                            del.status === 'In Transit' ? 'bg-[#FFF7ED] text-[#EA580C]' :
                            del.status === 'Delivered' ? 'bg-[#EBFDF2] text-[#16A34A]' :
                            del.status === 'Pending' ? 'bg-[#F5F3FF] text-[#9333EA]' :
                            'bg-[#FEF2F2] text-[#DC2626]'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              del.status === 'Out for Delivery' ? 'bg-[#0284C7]' :
                              del.status === 'In Transit' ? 'bg-[#EA580C]' :
                              del.status === 'Delivered' ? 'bg-[#16A34A]' :
                              del.status === 'Pending' ? 'bg-[#9333EA]' :
                              'bg-[#DC2626]'
                            }`} />
                            <span>{del.status}</span>
                          </span>
                        </td>

                        {/* ESTIMATED TIME */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 whitespace-nowrap">
                          {del.estTime}
                        </td>

                        {/* ACTUAL TIME */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 whitespace-nowrap">
                          {del.actTime}
                        </td>

                        {/* LOCATION (Two-line format matching screenshot) */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 leading-tight whitespace-nowrap">
                          {locationParts.length > 1 ? (
                            <div>
                              <span>{locationParts[0]},</span>
                              <span className="block">{locationParts.slice(1).join(', ')}</span>
                            </div>
                          ) : (
                            <span>{del.location}</span>
                          )}
                        </td>

                        {/* ACTION (Eye for View Details, Phone for Contact Driver) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Button */}
                            <button
                              onClick={(e) => handleOpenView(del, e)}
                              title="View Delivery Route & Order Details"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <EyeIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Phone Call Simulator Button */}
                            <button
                              onClick={(e) => handleOpenCall(del, e)}
                              title="Call Delivery Partner"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 border border-slate-200 hover:border-emerald-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <PhoneIcon className="w-4 h-4 stroke-[2]" />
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

          {/* ── Setted Limit & "View All" Pagination Controls ── */}
          <div className="border-t border-slate-100 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400">
                Showing <strong className="text-slate-800">{displayedDeliveries.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredDeliveries.length}</strong> active deliveries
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

            {/* Toggle View All Button (Matching Inventory Page Style) */}
            {filteredDeliveries.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 5 Deliveries <' : 'View All Deliveries >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: Delivery Details & Live Tracking ── */}
      {isViewModalOpen && selectedDelivery && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsViewModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <TruckIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Live Delivery Manifest: {selectedDelivery.orderId}</span>
            </div>

            {/* Status Pill & Live Timeline */}
            <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 mb-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wide">Delivery Status</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                  selectedDelivery.status === 'Out for Delivery' ? 'bg-[#EBF8FF] text-[#0284C7]' :
                  selectedDelivery.status === 'In Transit' ? 'bg-[#FFF7ED] text-[#EA580C]' :
                  selectedDelivery.status === 'Delivered' ? 'bg-[#EBFDF2] text-[#16A34A]' :
                  selectedDelivery.status === 'Pending' ? 'bg-[#F5F3FF] text-[#9333EA]' :
                  'bg-[#FEF2F2] text-[#DC2626]'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    selectedDelivery.status === 'Out for Delivery' ? 'bg-[#0284C7]' :
                    selectedDelivery.status === 'In Transit' ? 'bg-[#EA580C]' :
                    selectedDelivery.status === 'Delivered' ? 'bg-[#16A34A]' :
                    selectedDelivery.status === 'Pending' ? 'bg-[#9333EA]' :
                    'bg-[#DC2626]'
                  }`} />
                  <span>{selectedDelivery.status}</span>
                </span>
              </div>

              {/* Quick Status Advancement Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-200/60">
                <span className="text-[10px] font-black uppercase text-slate-400 mr-1">Update:</span>
                {['Pending', 'In Transit', 'Out for Delivery', 'Delivered', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleUpdateStatus(st)}
                    className={`text-[10.5px] font-bold px-2 py-0.5 rounded-lg border transition-all cursor-pointer ${
                      selectedDelivery.status === st
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Participants Card (Customer & Driver) */}
            <div className="grid grid-cols-2 gap-3.5 mb-5">
              
              {/* Customer */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">Recipient Customer</span>
                <div className="flex items-center gap-2.5">
                  <img
                    src={selectedDelivery.customerAvatar}
                    alt={selectedDelivery.customer}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div className="leading-tight min-w-0">
                    <span className="text-xs font-black text-slate-800 block truncate">{selectedDelivery.customer}</span>
                    <span className="text-[10px] text-slate-400 font-bold block">{selectedDelivery.location}</span>
                  </div>
                </div>
              </div>

              {/* Delivery Driver */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">Delivery Partner</span>
                <div className="flex items-center gap-2.5">
                  <img
                    src={selectedDelivery.partnerAvatar}
                    alt={selectedDelivery.partner}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div className="leading-tight min-w-0">
                    <span className="text-xs font-black text-slate-800 block truncate">{selectedDelivery.partner}</span>
                    <span className="text-[10px] text-slate-400 font-bold block">{selectedDelivery.phone}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Time Estimates */}
            <div className="grid grid-cols-2 gap-3.5 mb-5">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-3 text-center">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Estimated Time</span>
                <span className="text-base font-black text-slate-900">{selectedDelivery.estTime}</span>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-3 text-center">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Actual Time</span>
                <span className="text-base font-black text-emerald-600">{selectedDelivery.actTime}</span>
              </div>
            </div>

            {/* Delivery Destination Address */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 mb-5">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">Destination Address</span>
              <div className="flex items-start gap-2 text-xs font-bold text-slate-700">
                <MapPinIcon className="w-4 h-4 text-[#FF4C00] flex-shrink-0 mt-0.5" />
                <p>{selectedDelivery.address}</p>
              </div>
            </div>

            {/* Order Items */}
            {selectedDelivery.items && (
              <div className="border border-slate-100 rounded-2xl p-3.5 bg-white mb-5">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">Order Items</span>
                <div className="space-y-1.5">
                  {selectedDelivery.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-slate-800">{item.name}</span>
                        <span className="ml-1.5 text-[9px] uppercase font-black bg-orange-50 text-[#FF4C00] px-1.5 py-0.5 rounded">{item.size}</span>
                      </div>
                      <span className="font-black text-slate-900">
                        {item.qty} × {formatCurrency(item.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400">Recorded {selectedDelivery.createdTime}</span>
              <button
                type="button"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleOpenCall(selectedDelivery);
                }}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                <PhoneIcon className="w-3.5 h-3.5" />
                <span>Call Driver</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL: Simulated Driver Calling Screen ── */}
      {isCallingModalOpen && selectedDelivery && (
        <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white rounded-3xl p-7 max-w-sm w-full text-center relative border border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Top Bar */}
            <div className="flex items-center justify-between text-xs text-slate-400 mb-6">
              <span className="flex items-center gap-1.5">
                <TruckIcon className="w-4 h-4 text-[#FF4C00]" />
                <span>Pizza Sprint Dispatch</span>
              </span>
              <span className="font-mono">{selectedDelivery.orderId}</span>
            </div>

            {/* Partner Avatar with Pulse Ring */}
            <div className="relative w-24 h-24 mx-auto mb-4">
              <div className={`absolute inset-0 rounded-full ${callState === 'connected' ? 'bg-emerald-500/20 animate-ping' : 'bg-orange-500/20 animate-pulse'}`} />
              <img
                src={selectedDelivery.partnerAvatar}
                alt={selectedDelivery.partner}
                className="relative w-full h-full rounded-full object-cover border-2 border-slate-700 shadow-xl"
              />
            </div>

            {/* Driver Name & State */}
            <h3 className="text-xl font-black text-white">{selectedDelivery.partner}</h3>
            <p className="text-xs font-semibold text-slate-400 mt-1">{selectedDelivery.phone}</p>
            
            {/* Status Indicator */}
            <div className="mt-4 mb-6">
              {callState === 'dialing' && (
                <span className="text-xs font-bold text-orange-400 animate-pulse">
                  Dialing partner mobile...
                </span>
              )}
              {callState === 'connected' && (
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-black text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{formatCallDuration(callTimer)}</span>
                </div>
              )}
              {callState === 'ended' && (
                <span className="text-xs font-bold text-red-400">
                  Call ended
                </span>
              )}
            </div>

            {/* Quick Actions (Mute / Speaker) */}
            <div className="flex items-center justify-center gap-4 mb-7">
              <button
                type="button"
                onClick={() => setIsMuted(prev => !prev)}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-all cursor-pointer ${
                  isMuted 
                    ? 'bg-red-500/20 text-red-400 border-red-500/30' 
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
                title="Toggle Mute"
              >
                <MicrophoneIcon className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsSpeaker(prev => !prev)}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-all cursor-pointer ${
                  isSpeaker 
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
                title="Toggle Speaker"
              >
                <SpeakerWaveIcon className="w-5 h-5" />
              </button>
            </div>

            {/* End Call Button */}
            <button
              type="button"
              onClick={handleEndCall}
              className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <PhoneXMarkIcon className="w-5 h-5" />
              <span>End Call</span>
            </button>

          </div>
        </div>
      )}

      {/* ── MODAL: Assign / Add Delivery ── */}
      {isAssignModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsAssignModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PlusIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Assign New Delivery</span>
            </div>

            <form onSubmit={handleAssignSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Order ID */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Order ID *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ORD00157"
                    value={assignFormData.orderId}
                    onChange={(e) => setAssignFormData({ ...assignFormData, orderId: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Customer Name */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Johnson"
                    value={assignFormData.customer}
                    onChange={(e) => setAssignFormData({ ...assignFormData, customer: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Delivery Partner */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Delivery Partner
                  </label>
                  <select
                    value={assignFormData.partner}
                    onChange={(e) => setAssignFormData({ ...assignFormData, partner: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Rahul Kumar">Rahul Kumar</option>
                    <option value="Amit Sharma">Amit Sharma</option>
                    <option value="Vikram Singh">Vikram Singh</option>
                    <option value="Suresh Yadav">Suresh Yadav</option>
                    <option value="Rohit Verma">Rohit Verma</option>
                  </select>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="+1 987 654 3210"
                    value={assignFormData.phone}
                    onChange={(e) => setAssignFormData({ ...assignFormData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Initial Status
                  </label>
                  <select
                    value={assignFormData.status}
                    onChange={(e) => setAssignFormData({ ...assignFormData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>

                {/* Estimated Time */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Estimated Time
                  </label>
                  <input
                    type="text"
                    placeholder="25 mins"
                    value={assignFormData.estTime}
                    onChange={(e) => setAssignFormData({ ...assignFormData, estTime: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Location */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Location Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Downtown, New York"
                    value={assignFormData.location}
                    onChange={(e) => setAssignFormData({ ...assignFormData, location: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Address */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Street Address Destination
                  </label>
                  <textarea
                    rows="2"
                    placeholder="e.g. 42 Baker Street, Apt 4B, New York, NY 10001"
                    value={assignFormData.address}
                    onChange={(e) => setAssignFormData({ ...assignFormData, address: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                  />
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#FF4C00] hover:bg-[#e64400] text-white text-xs font-black shadow-md shadow-orange-500/15 transition-all cursor-pointer"
                >
                  Confirm & Assign
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDeliveryPage;
