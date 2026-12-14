import React, { useState, useEffect, useMemo } from 'react';
import { 
  MagnifyingGlassIcon,
  ChevronDownIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  CheckCircleIcon,
  CalendarIcon,
  ShoppingBagIcon,
  SparklesIcon,
  PlusIcon,
  ArrowUturnLeftIcon,
  ClockIcon,
  UserIcon,
  ChatBubbleLeftEllipsisIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// ─── Preset Pizza Items for Tickets ───────────────────────────────────────────
const PIZZA_PRESETS = [
  { name: 'Pepperoni Pizza', image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg' },
  { name: 'Cheese Burst Pizza', image: '/images/Crust/chesse_Burst.jpg' },
  { name: 'Veggie Delight', image: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg' },
  { name: 'Farmhouse Pizza', image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg' },
  { name: 'Garlic Bread', image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg' },
  { name: 'Coke (500ml)', image: '/images/Beverages/Coco_cola.jpg' }
];

// ─── Default Tickets Database Matching Screenshot Line-by-Line ───────────────
const INITIAL_TICKETS = [
  {
    id: 'TKT-000125',
    customer: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    customerAvatar: '/images/Reviews/user_1.png',
    subject: 'Order not delivered',
    description: "I haven't received my order yet. It has been over an hour and the status is still showing out for delivery.",
    priority: 'HIGH',
    status: 'Open',
    date: '12 May 2025',
    time: '10:45 AM',
    product: 'Pepperoni Pizza',
    productImage: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    size: 'LARGE',
    reply: ''
  },
  {
    id: 'TKT-000124',
    customer: 'Emma Watson',
    email: 'emma.watson@email.com',
    customerAvatar: '/images/Reviews/user_2.png',
    subject: 'Refund not received',
    description: "I requested a refund for my cancelled order on 10th May, but I haven't received it in my bank account yet.",
    priority: 'MEDIUM',
    status: 'In Progress',
    date: '12 May 2025',
    time: '09:30 AM',
    product: 'Cheese Burst Pizza',
    productImage: '/images/Crust/chesse_Burst.jpg',
    size: 'MEDIUM',
    reply: 'Hello Emma, we have initiated the refund through our payment gateway on 11th May. It typically takes 2-3 business days to reflect in your bank account.'
  },
  {
    id: 'TKT-000123',
    customer: 'Michael Brown',
    email: 'michael.brown@email.com',
    customerAvatar: '/images/Reviews/user_3.png',
    subject: 'Wrong item delivered',
    description: 'I ordered a Veggie Delight pizza but received a chicken pepperoni instead. I am vegetarian and cannot consume this.',
    priority: 'HIGH',
    status: 'Open',
    date: '11 May 2025',
    time: '08:20 PM',
    product: 'Veggie Delight',
    productImage: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg',
    size: 'LARGE',
    reply: ''
  },
  {
    id: 'TKT-000122',
    customer: 'Sophia Davis',
    email: 'sophia.davis@email.com',
    customerAvatar: '/images/Reviews/user_4.png',
    subject: 'Payment failed',
    description: 'My payment was deducted twice during checkout, but the order failed. Please refund the duplicate transaction.',
    priority: 'MEDIUM',
    status: 'Resolved',
    date: '11 May 2025',
    time: '06:40 PM',
    product: 'Farmhouse Pizza',
    productImage: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    size: 'MEDIUM',
    reply: 'Hi Sophia, our accounts team verified the duplicate charge (Ref: TXN_100241) and reversed it. The funds have been refunded to your source payment method.'
  },
  {
    id: 'TKT-000121',
    customer: 'Daniel Taylor',
    email: 'daniel.taylor@email.com',
    customerAvatar: '/images/Reviews/user_5.png',
    subject: 'Cold food delivered',
    description: 'The garlic breadsticks arrived lukewarm and soggy. Requesting a credit or replacement on next order.',
    priority: 'LOW',
    status: 'Resolved',
    date: '10 May 2025',
    time: '05:15 PM',
    product: 'Garlic Bread',
    productImage: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
    size: 'REGULAR',
    reply: 'Hi Daniel, we deeply apologize. We have credited 100 SliceSprint points to your wallet for a free garlic bread on your next order!'
  },
  {
    id: 'TKT-000120',
    customer: 'Rahul Kumar',
    email: 'rahul.kumar@email.com',
    customerAvatar: '/images/Reviews/user_6.png',
    subject: 'Delivery address update',
    description: 'Need to update the flat number from 402 to 502 for today evening order.',
    priority: 'LOW',
    status: 'Closed',
    date: '10 May 2025',
    time: '03:10 PM',
    product: 'Coke (500ml)',
    productImage: '/images/Beverages/Coco_cola.jpg',
    size: 'REGULAR',
    reply: 'Address updated with delivery driver Rahul.'
  }
];

const AdminTicketsPage = () => {
  // DB state persisting in LocalStorage with version check
  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_tickets_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed reading tickets from localStorage', e);
    }
    return INITIAL_TICKETS;
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [priorityFilter, setPriorityFilter] = useState('All Priority');

  // Limit & Pagination States
  const [limit, setLimit] = useState(4);
  const [showAll, setShowAll] = useState(false);

  // Modal Control States
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  // Selected ticket for actions
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Quick reply input inside view drawer
  const [replyText, setReplyText] = useState('');

  // Edit ticket form state
  const [editFormData, setEditFormData] = useState({
    subject: '',
    description: '',
    priority: 'HIGH',
    status: 'Open',
    product: 'Pepperoni Pizza',
    productImage: '',
    size: 'LARGE',
    reply: ''
  });

  // Create ticket form state
  const [createFormData, setCreateFormData] = useState({
    customer: '',
    email: '',
    subject: '',
    description: '',
    priority: 'HIGH',
    status: 'Open',
    product: 'Pepperoni Pizza',
    productImage: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    size: 'LARGE'
  });

  // Toast notifications State
  const [toast, setToast] = useState(null);

  // Persist DB
  useEffect(() => {
    try {
      localStorage.setItem('slicesprint_tickets_v3', JSON.stringify(tickets));
    } catch (e) {
      console.error('Failed saving tickets to localStorage', e);
    }
  }, [tickets]);

  // Toast Auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Search and Filter Logic
  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        (t.id || '').toLowerCase().includes(query) || 
        (t.customer || '').toLowerCase().includes(query) || 
        (t.email || '').toLowerCase().includes(query) || 
        (t.subject || '').toLowerCase().includes(query) || 
        (t.description || '').toLowerCase().includes(query) ||
        (t.product || '').toLowerCase().includes(query);

      const matchesStatus = 
        statusFilter === 'All Status' || 
        t.status.toLowerCase() === statusFilter.toLowerCase();

      const matchesPriority = 
        priorityFilter === 'All Priority' || 
        t.priority.toUpperCase() === priorityFilter.toUpperCase();

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, searchQuery, statusFilter, priorityFilter]);

  // Limit Slice
  const displayedTickets = useMemo(() => {
    if (showAll) return filteredTickets;
    return filteredTickets.slice(0, limit);
  }, [filteredTickets, showAll, limit]);

  // Toggle ticket status directly from table
  const handleToggleStatus = (id, e) => {
    if (e) e.stopPropagation();
    const ticket = tickets.find(t => t.id === id);
    if (!ticket) return;
    
    // Cycle Open -> In Progress -> Resolved
    const nextStatus = ticket.status === 'Open' ? 'In Progress' :
                       ticket.status === 'In Progress' ? 'Resolved' : 'Open';

    setTickets(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, status: nextStatus };
      }
      return t;
    }));

    setToast({
      title: 'Ticket Status Updated',
      message: `${ticket.id} is now marked as ${nextStatus}.`
    });
  };

  // Open View Details
  const handleOpenView = (ticket, e) => {
    if (e) e.stopPropagation();
    setSelectedTicket(ticket);
    setReplyText(ticket.reply || '');
    setIsViewModalOpen(true);
  };

  // Submit Reply from View Modal
  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    setTickets(prev => prev.map(t => {
      if (t.id === selectedTicket.id) {
        return {
          ...t,
          reply: replyText.trim(),
          status: 'In Progress'
        };
      }
      return t;
    }));

    setSelectedTicket(prev => ({
      ...prev,
      reply: replyText.trim(),
      status: 'In Progress'
    }));

    setToast({
      title: 'Support Response Sent',
      message: `Message sent to ${selectedTicket.customer}. Ticket set to In Progress.`
    });
  };

  // Update Status inside View Modal
  const handleUpdateStatusInModal = (newStatus) => {
    if (!selectedTicket) return;
    setTickets(prev => prev.map(t => {
      if (t.id === selectedTicket.id) {
        return { ...t, status: newStatus };
      }
      return t;
    }));
    setSelectedTicket(prev => ({ ...prev, status: newStatus }));
    setToast({
      title: 'Status Updated',
      message: `Ticket ${selectedTicket.id} marked as ${newStatus}.`
    });
  };

  // Open Edit Modal
  const handleOpenEdit = (ticket, e) => {
    if (e) e.stopPropagation();
    setSelectedTicket(ticket);
    setEditFormData({
      subject: ticket.subject,
      description: ticket.description,
      priority: ticket.priority,
      status: ticket.status,
      product: ticket.product,
      productImage: ticket.productImage,
      size: ticket.size,
      reply: ticket.reply || ''
    });
    setIsEditModalOpen(true);
  };

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editFormData.subject.trim() || !editFormData.description.trim()) {
      alert('Please fill out Subject and Description.');
      return;
    }

    setTickets(prev => prev.map(t => {
      if (t.id === selectedTicket.id) {
        return {
          ...t,
          subject: editFormData.subject.trim(),
          description: editFormData.description.trim(),
          priority: editFormData.priority,
          status: editFormData.status,
          product: editFormData.product,
          productImage: editFormData.productImage || t.productImage,
          size: editFormData.size,
          reply: editFormData.reply.trim()
        };
      }
      return t;
    }));

    setIsEditModalOpen(false);

    setToast({
      title: 'Ticket Updated',
      message: `Changes saved for ${selectedTicket.id}.`
    });
  };

  // Open Create Modal
  const handleOpenCreate = () => {
    setCreateFormData({
      customer: '',
      email: '',
      subject: '',
      description: '',
      priority: 'HIGH',
      status: 'Open',
      product: 'Pepperoni Pizza',
      productImage: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
      size: 'LARGE'
    });
    setIsCreateModalOpen(true);
  };

  // Handle Create Submit
  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!createFormData.customer.trim() || !createFormData.subject.trim() || !createFormData.description.trim()) {
      alert('Please fill in Customer, Subject, and Description.');
      return;
    }

    const nextIdNum = tickets.length > 0 
      ? Math.max(...tickets.map(t => parseInt((t.id || '').replace(/\D/g, '') || '100', 10))) + 1
      : 126;
    const newId = `TKT-${String(nextIdNum).padStart(6, '0')}`;

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')} ${now.toLocaleString('en-US', { month: 'short' })} ${now.getFullYear()}`;
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newTicket = {
      id: newId,
      customer: createFormData.customer.trim(),
      email: createFormData.email.trim() || `${createFormData.customer.toLowerCase().replace(/\s+/g, '.')}@email.com`,
      customerAvatar: '/images/Reviews/user_1.png',
      subject: createFormData.subject.trim(),
      description: createFormData.description.trim(),
      priority: createFormData.priority,
      status: createFormData.status,
      date: dateStr,
      time: timeStr,
      product: createFormData.product,
      productImage: createFormData.productImage,
      size: createFormData.size,
      reply: ''
    };

    setTickets(prev => [newTicket, ...prev]);
    setIsCreateModalOpen(false);

    setToast({
      title: 'Support Ticket Created',
      message: `${newTicket.id} logged for ${newTicket.customer}.`
    });
  };

  // Open Delete Confirmation
  const handleOpenDelete = (ticket, e) => {
    if (e) e.stopPropagation();
    setSelectedTicket(ticket);
    setIsDeleteConfirmOpen(true);
  };

  // Execute Deletion
  const handleDeleteExecute = () => {
    if (!selectedTicket) return;
    setTickets(prev => prev.filter(t => t.id !== selectedTicket.id));
    setIsDeleteConfirmOpen(false);

    setToast({
      title: 'Ticket Deleted',
      message: `${selectedTicket.id} has been permanently deleted.`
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
              <span className="text-2xl select-none leading-none">🎧</span>
            </div>
            <div>
              <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                Support Tickets
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-0.5">
                View and manage customer support tickets
              </p>
            </div>
          </div>

          {/* Search Bar, Filters, and New Ticket Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-wrap">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60 min-w-[200px]">
              <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                <MagnifyingGlassIcon className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] focus:ring-4 focus:ring-[#FF4C00]/5 transition-all shadow-xs font-semibold placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Status Dropdown Filter */}
            <div className="relative min-w-[125px] flex-shrink-0">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Status">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {/* Priority Dropdown Filter */}
            <div className="relative min-w-[125px] flex-shrink-0">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Priority">All Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            {/* + New Ticket Button */}
            <button 
              onClick={handleOpenCreate}
              className="bg-[#FF4C00] hover:bg-[#e64400] text-white font-black text-xs sm:text-sm px-5 py-2.5 rounded-2xl shadow-md shadow-orange-500/15 transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <PlusIcon className="h-4.5 w-4.5 stroke-[2.5]" />
              <span>New Ticket</span>
            </button>

          </div>
        </div>

        {/* ── Main Tickets Data Table Card (Matches Screenshot Line-by-Line) ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">TICKET ID</th>
                  <th className="py-4 px-3 font-black">CUSTOMER</th>
                  <th className="py-4 px-3 font-black">SUBJECT</th>
                  <th className="py-4 px-3 font-black">PIZZA ITEM</th>
                  <th className="py-4 px-3 font-black text-center">PRIORITY</th>
                  <th className="py-4 px-3 font-black text-center">STATUS</th>
                  <th className="py-4 px-3 font-black">LAST UPDATE</th>
                  <th className="py-4 px-3 font-black text-center">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedTickets.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No support tickets found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  displayedTickets.map((ticket) => {
                    const idParts = (ticket.id || '').split('-');
                    const prodWords = (ticket.product || '').split(' ');

                    return (
                      <tr 
                        key={ticket.id}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* TICKET ID (Multi-line layout matching screenshot: TKT- \n 000125) */}
                        <td className="py-4 px-3 text-xs font-black text-slate-900 leading-tight whitespace-nowrap">
                          {idParts.length >= 2 ? (
                            <div>
                              <span>{idParts[0]}-</span>
                              <span className="block">{idParts[1]}</span>
                            </div>
                          ) : (
                            <span>{ticket.id}</span>
                          )}
                        </td>

                        {/* CUSTOMER (Avatar + Name + Email) */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 min-w-10 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform select-none">
                              <img
                                src={ticket.customerAvatar}
                                alt={ticket.customer}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = '/images/Reviews/user_1.png';
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <span className="text-[13px] font-black text-slate-900 block whitespace-nowrap">
                                {ticket.customer}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-400 block mt-0.5 whitespace-nowrap">
                                {ticket.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* SUBJECT & BRIEF DESCRIPTION */}
                        <td className="py-4 px-3 max-w-[280px]">
                          <div className="leading-snug">
                            <span className="text-[13.5px] font-black text-slate-900 block">
                              {ticket.subject}
                            </span>
                            <span className="text-xs font-semibold text-slate-400 block mt-0.5 truncate" title={ticket.description}>
                              {ticket.description}
                            </span>
                          </div>
                        </td>

                        {/* PIZZA ITEM (Horizontal Thumbnail + Multi-line Name + Size Badge) */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-18 h-12 rounded-xl overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 select-none">
                              <img
                                src={ticket.productImage}
                                alt={ticket.product}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <span className="text-xs font-black text-slate-800 block">
                                {prodWords.slice(0, 1).join(' ')}
                              </span>
                              {prodWords.length > 1 && (
                                <span className="text-xs font-black text-slate-800 block">
                                  {prodWords.slice(1).join(' ')}
                                </span>
                              )}
                              <span className="inline-block bg-orange-50 text-[#FF4C00] font-black text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider mt-1 border border-orange-100">
                                {ticket.size}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* PRIORITY BADGE */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-[10.5px] font-black uppercase tracking-wider select-none ${
                            ticket.priority === 'HIGH' ? 'bg-[#FEE2E2] text-[#DC2626]' :
                            ticket.priority === 'MEDIUM' ? 'bg-[#FEF3C7] text-[#D97706]' :
                            'bg-[#EBFDF2] text-[#16A34A]'
                          }`}>
                            {ticket.priority}
                          </span>
                        </td>

                        {/* STATUS (Clickable Toggle Pill) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <button
                            type="button"
                            onClick={(e) => handleToggleStatus(ticket.id, e)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-black tracking-wide transition-all cursor-pointer ${
                              ticket.status === 'Open' ? 'bg-[#E0F2FE] text-[#0284C7] hover:bg-sky-100' :
                              ticket.status === 'In Progress' ? 'bg-[#FFF7ED] text-[#EA580C] hover:bg-orange-100' :
                              ticket.status === 'Resolved' ? 'bg-[#EBFDF2] text-[#16A34A] hover:bg-emerald-100' :
                              'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                            title="Click to toggle ticket status"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              ticket.status === 'Open' ? 'bg-[#0284C7]' :
                              ticket.status === 'In Progress' ? 'bg-[#EA580C]' :
                              ticket.status === 'Resolved' ? 'bg-[#16A34A]' :
                              'bg-slate-400'
                            }`} />
                            <span>{ticket.status}</span>
                          </button>
                        </td>

                        {/* LAST UPDATE (Date & Time multi-line) */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 leading-tight whitespace-nowrap">
                          <div>
                            <span>{ticket.date}</span>
                            <span className="block text-slate-400 font-semibold">{ticket.time}</span>
                          </div>
                        </td>

                        {/* ACTION (Eye, Pencil, Trash buttons) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Button */}
                            <button
                              onClick={(e) => handleOpenView(ticket, e)}
                              title="View Ticket Investigation & Reply"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <EyeIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Edit Button */}
                            <button
                              onClick={(e) => handleOpenEdit(ticket, e)}
                              title="Edit Ticket Details"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 border border-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <PencilIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Delete Button */}
                            <button
                              onClick={(e) => handleOpenDelete(ticket, e)}
                              title="Delete Ticket"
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

          {/* ── Setted Limit & "View All" Pagination Controls ── */}
          <div className="border-t border-slate-100 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400">
                Showing <strong className="text-slate-800">{displayedTickets.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredTickets.length}</strong> customer support tickets
              </span>

              {/* Limit Pill Chooser */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">Limit:</span>
                {[4, 8, 12].map((num) => (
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

            {/* Toggle View All Button (Matching Inventory Pattern) */}
            {filteredTickets.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 4 Tickets <' : 'View All Support Tickets >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: View Ticket Details & Quick Reply ── */}
      {isViewModalOpen && selectedTicket && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8 text-left">
            <button
              onClick={() => setIsViewModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <ChatBubbleLeftEllipsisIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Support Ticket: {selectedTicket.id}</span>
            </div>

            {/* Customer & Status Bar */}
            <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 mb-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedTicket.customerAvatar}
                    alt={selectedTicket.customer}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-sm font-black text-slate-900 leading-tight">{selectedTicket.customer}</h3>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">{selectedTicket.email}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    selectedTicket.priority === 'HIGH' ? 'bg-[#FEE2E2] text-[#DC2626]' :
                    selectedTicket.priority === 'MEDIUM' ? 'bg-[#FEF3C7] text-[#D97706]' : 'bg-[#EBFDF2] text-[#16A34A]'
                  }`}>
                    {selectedTicket.priority}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                    selectedTicket.status === 'Open' ? 'bg-[#E0F2FE] text-[#0284C7]' :
                    selectedTicket.status === 'In Progress' ? 'bg-[#FFF7ED] text-[#EA580C]' :
                    selectedTicket.status === 'Resolved' ? 'bg-[#EBFDF2] text-[#16A34A]' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      selectedTicket.status === 'Open' ? 'bg-[#0284C7]' :
                      selectedTicket.status === 'In Progress' ? 'bg-[#EA580C]' :
                      selectedTicket.status === 'Resolved' ? 'bg-[#16A34A]' : 'bg-slate-400'
                    }`} />
                    <span>{selectedTicket.status}</span>
                  </span>
                </div>
              </div>

              {/* Pizza Item Associated */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-200/60">
                <img
                  src={selectedTicket.productImage}
                  alt={selectedTicket.product}
                  className="w-12 h-10 rounded-xl object-cover border border-slate-200"
                />
                <div className="flex-1 min-w-0 text-xs">
                  <span className="font-black text-slate-800 block truncate">{selectedTicket.product}</span>
                  <span className="text-[11px] font-bold text-slate-400">Size: {selectedTicket.size} • Logged: {selectedTicket.date} {selectedTicket.time}</span>
                </div>
              </div>
            </div>

            {/* Subject & Complaint Content */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-5">
              <span className="text-xs font-black uppercase text-slate-400 tracking-wider block mb-1">
                Subject
              </span>
              <h4 className="text-sm font-black text-slate-900 mb-2">
                {selectedTicket.subject}
              </h4>
              <p className="text-xs font-semibold text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                "{selectedTicket.description}"
              </p>
            </div>

            {/* Existing Reply if any */}
            {selectedTicket.reply && (
              <div className="bg-orange-50/30 border border-orange-100 rounded-2xl p-4 mb-5">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#FF4C00] block mb-1">
                  Sent Response
                </span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  "{selectedTicket.reply}"
                </p>
              </div>
            )}

            {/* Quick Reply Form */}
            <form onSubmit={handleSendReply} className="mb-5">
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                {selectedTicket.reply ? 'Send Follow-up Message' : 'Reply to Customer'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type official response to customer..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                />
                <button
                  type="submit"
                  className="bg-[#FF4C00] hover:bg-[#e64400] text-white text-xs font-black px-4 py-2.5 rounded-2xl shadow-xs cursor-pointer active:scale-95 transition-all"
                >
                  Send
                </button>
              </div>
            </form>

            {/* Quick Status Advancement Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400">Change Status:</span>
              <div className="flex items-center gap-1.5">
                {['Open', 'In Progress', 'Resolved'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleUpdateStatusInModal(st)}
                    className={`text-[11px] font-black px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                      selectedTicket.status === st
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL: Create New Ticket ── */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8 text-left">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PlusIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Create Support Ticket</span>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Customer Name */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Johnson"
                    value={createFormData.customer}
                    onChange={(e) => setCreateFormData({ ...createFormData, customer: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. alex@email.com"
                    value={createFormData.email}
                    onChange={(e) => setCreateFormData({ ...createFormData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Subject */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Order not delivered, Refund pending"
                    value={createFormData.subject}
                    onChange={(e) => setCreateFormData({ ...createFormData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Associated Pizza Item */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Associated Product
                  </label>
                  <select
                    value={createFormData.product}
                    onChange={(e) => {
                      const selected = PIZZA_PRESETS.find(p => p.name === e.target.value);
                      setCreateFormData({
                        ...createFormData,
                        product: e.target.value,
                        productImage: selected ? selected.image : createFormData.productImage
                      });
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    {PIZZA_PRESETS.map((p) => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Size
                  </label>
                  <select
                    value={createFormData.size}
                    onChange={(e) => setCreateFormData({ ...createFormData, size: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="REGULAR">Regular</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LARGE">Large</option>
                  </select>
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Priority
                  </label>
                  <select
                    value={createFormData.priority}
                    onChange={(e) => setCreateFormData({ ...createFormData, priority: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <select
                    value={createFormData.status}
                    onChange={(e) => setCreateFormData({ ...createFormData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Customer Complaint Description *
                  </label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Describe customer issue, order delay, or refund claim..."
                    value={createFormData.description}
                    onChange={(e) => setCreateFormData({ ...createFormData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                  />
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#FF4C00] hover:bg-[#e64400] text-white text-xs font-black shadow-md shadow-orange-500/15 transition-all cursor-pointer"
                >
                  Confirm & Create
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ── MODAL: Edit Ticket ── */}
      {isEditModalOpen && selectedTicket && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8 text-left">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PencilIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Edit Ticket: {selectedTicket.id}</span>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Subject */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.subject}
                    onChange={(e) => setEditFormData({ ...editFormData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Priority
                  </label>
                  <select
                    value={editFormData.priority}
                    onChange={(e) => setEditFormData({ ...editFormData, priority: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <select
                    value={editFormData.status}
                    onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Customer Description
                  </label>
                  <textarea
                    rows="3"
                    value={editFormData.description}
                    onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                  />
                </div>

                {/* Official Response */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Official Kitchen Response
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Add or update response message..."
                    value={editFormData.reply}
                    onChange={(e) => setEditFormData({ ...editFormData, reply: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                  />
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#FF4C00] hover:bg-[#e64400] text-white text-xs font-black shadow-md shadow-orange-500/15 transition-all cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ── MODAL: Delete Confirmation ── */}
      {isDeleteConfirmOpen && selectedTicket && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-sm shadow-2xl relative border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500 mx-auto mb-4">
              <TrashIcon className="w-6 h-6 stroke-[2]" />
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-1">Delete Ticket?</h3>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed mb-6">
              Are you sure you want to delete <strong className="text-slate-800">{selectedTicket.id}</strong> submitted by <strong className="text-slate-800">{selectedTicket.customer}</strong>?
            </p>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsDeleteConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-2xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteExecute}
                className="flex-1 py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white text-xs font-black shadow-md shadow-red-500/20 transition-all cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminTicketsPage;
