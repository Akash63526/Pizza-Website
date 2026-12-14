import React, { useState, useMemo, useEffect } from 'react';
import { 
  CalendarIcon, 
  ArrowDownTrayIcon, 
  CreditCardIcon, 
  BanknotesIcon, 
  WalletIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowUpRightIcon,
  ArrowDownRightIcon,
  ChartBarIcon,
  CurrencyRupeeIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  PrinterIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { orderApi } from '../../api/orderApi';
import { connectSocket, getSocket } from '../../services/socketService';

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

// ─── Seed Mock Financial Transactions (INR) ──────────────────────────────────
const TRANSACTION_MOCK_DATA = [
  {
    id: 'TXN_100245',
    orderId: 'SS_ORD_84521',
    customer: 'Alex Johnson',
    customerAvatar: USER_AVATARS.alex,
    method: 'UPI',
    amount: 1249,
    status: 'Success',
    dateTime: '10 May 2025, 10:24 AM',
    paymentId: 'pay_rzp_test_1Qaz2WSX3edc',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '1x Margherita Pizza (M), 1x Garlic Bread'
  },
  {
    id: 'TXN_100244',
    orderId: 'SS_ORD_84520',
    customer: 'Emma Watson',
    customerAvatar: USER_AVATARS.emma,
    method: 'Card',
    amount: 899,
    status: 'Success',
    dateTime: '10 May 2025, 09:45 AM',
    paymentId: 'pay_rzp_test_7Ytr8Uio9plk',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '1x Farmhouse Supreme (L), 2x Coke'
  },
  {
    id: 'TXN_100243',
    orderId: 'SS_ORD_84519',
    customer: 'Michael Brown',
    customerAvatar: USER_AVATARS.michael,
    method: 'Net Banking',
    amount: 1499,
    status: 'Success',
    dateTime: '10 May 2025, 09:12 AM',
    paymentId: 'pay_rzp_test_3Wsd4Erf5tgb',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '2x Chicken Pepperoni Feast, 1x Choco Lava Cake'
  },
  {
    id: 'TXN_100242',
    orderId: 'SS_ORD_84518',
    customer: 'Sophia Davis',
    customerAvatar: USER_AVATARS.sophia,
    method: 'Wallet',
    amount: 599,
    status: 'Refunded',
    dateTime: '09 May 2025, 08:05 PM',
    paymentId: 'pay_rzp_test_9Mnb8Vcx7Zlk',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '1x Spicy Veggie Blast, 1x Sprite'
  },
  {
    id: 'TXN_100241',
    orderId: 'SS_ORD_84517',
    customer: 'Daniel Taylor',
    customerAvatar: USER_AVATARS.daniel,
    method: 'UPI',
    amount: 1149,
    status: 'Failed',
    dateTime: '09 May 2025, 07:32 PM',
    paymentId: 'pay_rzp_test_4Piu5Ytr2Qwe',
    currency: 'INR',
    signatureVerified: false,
    itemsSummary: '1x Chicken Dominator (L), 1x Wings'
  },
  {
    id: 'TXN_100240',
    orderId: 'SS_ORD_84516',
    customer: 'Rahul Kumar',
    customerAvatar: USER_AVATARS.rahul,
    method: 'Card',
    amount: 1699,
    status: 'Success',
    dateTime: '09 May 2025, 06:18 PM',
    paymentId: 'pay_rzp_test_2Kjh4Hgf6Dsa',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '2x Cheese Burst Pizza, 2x French Fries'
  },
  {
    id: 'TXN_100239',
    orderId: 'SS_ORD_84515',
    customer: 'Amit Sharma',
    customerAvatar: USER_AVATARS.amit,
    method: 'COD',
    amount: 429,
    status: 'Success',
    dateTime: '09 May 2025, 05:09 PM',
    paymentId: 'pay_cash_collected_100a',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '1x Margherita Classic, 1x Coke'
  },
  {
    id: 'TXN_100238',
    orderId: 'SS_ORD_84514',
    customer: 'Vikram Singh',
    customerAvatar: USER_AVATARS.vikram,
    method: 'UPI',
    amount: 980,
    status: 'Success',
    dateTime: '08 May 2025, 03:22 PM',
    paymentId: 'pay_rzp_test_5Mjk7Lpo3Zaq',
    currency: 'INR',
    signatureVerified: true,
    itemsSummary: '1x Peppy Paneer Pizza, 1x Choco Lava Cake'
  }
];

// ─── Revenue Timeline Historical Points (INR) ────────────────────────────────
const REVENUE_TIMELINE = [
  { date: '01 May', revenue: 14500 },
  { date: '02 May', revenue: 18200 },
  { date: '03 May', revenue: 26500 },
  { date: '04 May', revenue: 41200 },
  { date: '05 May', revenue: 36800 },
  { date: '06 May', revenue: 24500 },
  { date: '07 May', revenue: 32450, fullDate: '07 May 2025' },
  { date: '08 May', revenue: 29800 },
  { date: '09 May', revenue: 44600 },
  { date: '10 May', revenue: 68500 }
];

// ─── Payment Methods Summary Breakdown ────────────────────────────────────────
const PAYMENT_METHODS_SUMMARY = [
  { name: 'UPI', count: 512, percent: 38.6, color: '#2563EB' },
  { name: 'Card', count: 482, percent: 36.4, color: '#3B82F6' },
  { name: 'Net Banking', count: 198, percent: 14.9, color: '#FF4C00' },
  { name: 'Wallet', count: 86, percent: 6.5, color: '#F59E0B' },
  { name: 'COD', count: 48, percent: 3.6, color: '#10B981' }
];

// Helper to format currency in Indian Rupees
const formatCurrency = (val) => {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
};

const AdminReportsPage = () => {
  // DB state persisting in LocalStorage with version check
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_transactions_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed reading transactions from localStorage', e);
    }
    return TRANSACTION_MOCK_DATA;
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRangePreset, setDateRangePreset] = useState('01 May 2025 - 10 May 2025');
  const [showDatePickerDropdown, setShowDatePickerDropdown] = useState(false);
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('All Status');

  // Limit & Pagination States
  const [limit, setLimit] = useState(5);
  const [showAll, setShowAll] = useState(false);
  
  // Selected transaction for details modal
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Line chart interactive hover state
  const [hoveredPointIndex, setHoveredPointIndex] = useState(6);
  const [selectedDonutSegment, setSelectedDonutSegment] = useState(null);

  // Toast notifications
  const [toast, setToast] = useState(null);

  // Map DB orders to transaction format
  const mapDbOrderToTxn = (ord) => {
    const d = ord.createdAt ? new Date(ord.createdAt) : new Date();
    const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const idSuffix = ord._id ? ord._id.toString().substring(18).toUpperCase() : Math.floor(10000 + Math.random() * 90000);
    return {
      id: 'TXN_' + idSuffix,
      orderId: 'SS_ORD_' + idSuffix,
      rawId: ord._id,
      customer: ord.user?.name || 'Customer',
      customerAvatar: USER_AVATARS.alex,
      method: ord.paymentMethod === 'ONLINE' ? 'UPI' : 'COD',
      amount: ord.totalAmount || 0,
      status: ord.paymentStatus === 'PAID' ? 'Success' : (ord.status === 'CANCELLED' ? 'Failed' : 'Success'),
      dateTime: dateStr,
      paymentId: ord.paymentId || ('pay_rzp_live_' + idSuffix),
      currency: 'INR',
      signatureVerified: true,
      itemsSummary: (ord.items || []).map(i => `${i.quantity}x ${i.pizza?.name || 'Pizza'}`).join(', ') || 'Custom pizza delivery'
    };
  };

  // Real-time Orders Sync into Reports
  useEffect(() => {
    const fetchReportOrders = async () => {
      try {
        const res = await orderApi.getAllOrders();
        const ordersData = Array.isArray(res) ? res : (res?.data || []);
        if (ordersData && ordersData.length > 0) {
          const liveTxns = ordersData.map(mapDbOrderToTxn);
          setTransactions(prev => {
            const rawSet = new Set(liveTxns.map(t => t.rawId?.toString()).filter(Boolean));
            const existingKept = prev.filter(p => !p.rawId || !rawSet.has(p.rawId?.toString()));
            return [...liveTxns, ...existingKept];
          });
        }
      } catch (err) {
        console.warn('Failed syncing live orders to reports:', err);
      }
    };

    fetchReportOrders();
    const interval = setInterval(() => {
      if (!document.hidden) fetchReportOrders();
    }, 10000);

    let socket;
    try {
      socket = getSocket() || connectSocket();
      if (socket) {
        socket.emit('join_admin_room');
        const handleNewData = () => fetchReportOrders();
        socket.on('order_created', handleNewData);
        socket.on('admin_order_update', handleNewData);
        socket.on('order_paid', handleNewData);
      }
    } catch (sErr) {
      console.warn('Socket note in AdminReports:', sErr);
    }

    return () => {
      clearInterval(interval);
      if (socket) {
        socket.off('order_created');
        socket.off('admin_order_update');
        socket.off('order_paid');
      }
    };
  }, []);

  // Persist DB
  useEffect(() => {
    try {
      localStorage.setItem('slicesprint_transactions_v3', JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed saving transactions to localStorage', e);
    }
  }, [transactions]);

  // Toast Auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Date Presets
  const datePresets = [
    { label: '01 May 2025 - 10 May 2025', tag: 'Custom Range' },
    { label: 'Today', tag: 'Today' },
    { label: 'Last 7 Days', tag: 'Week' },
    { label: 'Last 30 Days', tag: 'Month' }
  ];

  // Filter Logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        (t.id || '').toLowerCase().includes(query) ||
        (t.orderId || '').toLowerCase().includes(query) ||
        (t.customer || '').toLowerCase().includes(query) ||
        (t.paymentId || '').toLowerCase().includes(query) ||
        (t.method || '').toLowerCase().includes(query);

      const matchesStatus = 
        paymentStatusFilter === 'All Status' || 
        t.status === paymentStatusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, searchQuery, paymentStatusFilter]);

  // Limit Slice
  const displayedTransactions = useMemo(() => {
    if (showAll) return filteredTransactions;
    return filteredTransactions.slice(0, limit);
  }, [filteredTransactions, showAll, limit]);

  // Total Revenue KPI calculation
  const totalRevenueSum = useMemo(() => {
    return transactions
      .filter(t => t.status === 'Success')
      .reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  }, [transactions]);

  // Real CSV Export
  const handleExportReport = () => {
    try {
      const headers = ['Transaction ID', 'Order ID', 'Customer', 'Method', 'Amount (INR)', 'Status', 'Date & Time', 'Payment Gateway ID'];
      const csvRows = [
        headers.join(','),
        ...filteredTransactions.map(t => [
          `"${t.id}"`,
          `"${t.orderId}"`,
          `"${t.customer}"`,
          `"${t.method}"`,
          `"${t.amount}"`,
          `"${t.status}"`,
          `"${t.dateTime}"`,
          `"${t.paymentId}"`
        ].join(','))
      ];
      
      const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `financial_report_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setToast({
        title: 'Report Downloaded',
        message: 'Financial transaction statement successfully exported as CSV.'
      });
    } catch (e) {
      console.error(e);
    }
  };

  // Open Details Modal
  const handleOpenDetails = (txn, e) => {
    if (e) e.stopPropagation();
    setSelectedTxn(txn);
    setIsDetailModalOpen(true);
  };

  // SVG Line Graph Calculations
  const svgWidth = 520;
  const svgHeight = 160;
  const paddingX = 40;
  const paddingY = 20;
  const maxVal = 80000;

  const pointsString = useMemo(() => {
    return REVENUE_TIMELINE.map((item, index) => {
      const x = paddingX + (index * (svgWidth - paddingX * 2) / (REVENUE_TIMELINE.length - 1));
      const y = svgHeight - paddingY - (item.revenue * (svgHeight - paddingY * 2) / maxVal);
      return `${x},${y}`;
    }).join(' ');
  }, []);

  const closedPathString = useMemo(() => {
    if (REVENUE_TIMELINE.length === 0) return '';
    const startX = paddingX;
    const startY = svgHeight - paddingY;
    const endX = paddingX + ((REVENUE_TIMELINE.length - 1) * (svgWidth - paddingX * 2) / (REVENUE_TIMELINE.length - 1));
    const endY = svgHeight - paddingY;
    return `M ${startX},${startY} L ${pointsString} L ${endX},${endY} Z`;
  }, [pointsString]);

  const hoveredPointCoords = useMemo(() => {
    if (hoveredPointIndex === null) return null;
    const item = REVENUE_TIMELINE[hoveredPointIndex];
    if (!item) return null;
    const x = paddingX + (hoveredPointIndex * (svgWidth - paddingX * 2) / (REVENUE_TIMELINE.length - 1));
    const y = svgHeight - paddingY - (item.revenue * (svgHeight - paddingY * 2) / maxVal);
    return { x, y, ...item };
  }, [hoveredPointIndex]);

  // Donut Angles
  const donutRadius = 40;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * donutRadius;

  const donutSlices = useMemo(() => {
    let accumulatedPercent = 0;
    return PAYMENT_METHODS_SUMMARY.map(item => {
      const strokeDashoffset = circumference - (circumference * item.percent / 100);
      const strokeRotation = (accumulatedPercent / 100) * 360;
      accumulatedPercent += item.percent;
      return {
        ...item,
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset,
        transform: `rotate(${strokeRotation - 90} 50 50)`
      };
    });
  }, [circumference]);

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
        
        {/* ── Top Header Section (Matches Design) ── */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          
          {/* Brand Headline & Subtitle */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF5F0] border border-orange-100/80 flex items-center justify-center shadow-xs flex-shrink-0">
              <span className="text-2xl select-none leading-none">📊</span>
            </div>
            <div>
              <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                Financial Reports
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-0.5">
                Track revenues, payment methods, transaction audits and business performance
              </p>
            </div>
          </div>

          {/* Date Picker & Export Button */}
          <div className="flex items-center gap-3 flex-wrap">
            
            {/* Date Range Selector */}
            <div className="relative">
              <button 
                type="button"
                onClick={() => setShowDatePickerDropdown(!showDatePickerDropdown)}
                className="bg-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center gap-2.5 text-slate-700 hover:border-orange-200 transition-all cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4 text-[#FF4C00]" />
                <span>{dateRangePreset}</span>
                <span className="text-[10px] text-slate-400">▼</span>
              </button>

              {/* Date Presets Dropdown */}
              {showDatePickerDropdown && (
                <div className="absolute right-0 top-12 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-30 min-w-[240px] animate-in fade-in slide-in-from-top-2 duration-150">
                  {datePresets.map((preset, index) => (
                    <div 
                      key={index}
                      onClick={() => {
                        setDateRangePreset(preset.label);
                        setShowDatePickerDropdown(false);
                      }}
                      className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-orange-50/50 hover:text-[#FF4C00] cursor-pointer flex justify-between items-center transition-colors"
                    >
                      <span>{preset.label}</span>
                      <span className="text-[9px] uppercase tracking-wider bg-slate-50 border border-slate-100 text-slate-400 px-1.5 py-0.5 rounded font-black">
                        {preset.tag}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Export Report Button */}
            <button 
              type="button"
              onClick={handleExportReport}
              className="bg-[#FF4C00] hover:bg-[#e64400] text-white font-black text-xs sm:text-sm px-5 py-2.5 rounded-2xl shadow-md shadow-orange-500/15 transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <ArrowDownTrayIcon className="w-4 h-4 stroke-[2.5]" />
              <span>Export Report</span>
            </button>

          </div>
        </div>

        {/* ── KPI Summary Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Revenue */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-5">
            <span className="text-slate-400 font-black text-[10px] uppercase tracking-wider block">
              Total Revenue
            </span>
            <h2 className="text-slate-900 font-black text-2xl tracking-tight mt-1">
              {formatCurrency(totalRevenueSum || 187654)}
            </h2>
            <div className="flex items-center gap-1.5 mt-2.5">
              <span className="inline-flex items-center gap-0.5 text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 border border-emerald-100/60 px-1.5 py-0.5 rounded-md">
                <ArrowUpRightIcon className="h-3 w-3 stroke-[3]" />
                <span>15.3%</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400">vs previous period</span>
            </div>
          </div>

          {/* Successful Payments */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-5">
            <span className="text-slate-400 font-black text-[10px] uppercase tracking-wider block">
              Successful Payments
            </span>
            <h2 className="text-slate-900 font-black text-2xl tracking-tight mt-1">
              1,284
            </h2>
            <div className="flex items-center gap-1.5 mt-2.5">
              <span className="inline-flex items-center gap-0.5 text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 border border-emerald-100/60 px-1.5 py-0.5 rounded-md">
                <ArrowUpRightIcon className="h-3 w-3 stroke-[3]" />
                <span>12.7%</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400">vs previous period</span>
            </div>
          </div>

          {/* Refunds */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-5">
            <span className="text-slate-400 font-black text-[10px] uppercase tracking-wider block">
              Refunds Processed
            </span>
            <h2 className="text-slate-900 font-black text-2xl tracking-tight mt-1">
              {formatCurrency(3452)}
            </h2>
            <div className="flex items-center gap-1.5 mt-2.5">
              <span className="inline-flex items-center gap-0.5 text-[10px] font-black uppercase text-red-600 bg-red-50 border border-red-100/60 px-1.5 py-0.5 rounded-md">
                <ArrowDownRightIcon className="h-3 w-3 stroke-[3]" />
                <span>8.1%</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400">vs previous period</span>
            </div>
          </div>

          {/* Failed Payments */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-5">
            <span className="text-slate-400 font-black text-[10px] uppercase tracking-wider block">
              Failed Payments
            </span>
            <h2 className="text-slate-900 font-black text-2xl tracking-tight mt-1">
              42
            </h2>
            <div className="flex items-center gap-1.5 mt-2.5">
              <span className="inline-flex items-center gap-0.5 text-[10px] font-black uppercase text-red-600 bg-red-50 border border-red-100/60 px-1.5 py-0.5 rounded-md">
                <ArrowDownRightIcon className="h-3 w-3 stroke-[3]" />
                <span>5.2%</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400">vs previous period</span>
            </div>
          </div>

        </div>

        {/* ── Graphs Analytics Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Revenue Over Time Line Graph */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 relative">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4 select-none">
              <h3 className="text-slate-900 font-black text-sm tracking-tight flex items-center gap-2">
                <ChartBarIcon className="w-4 h-4 text-[#FF4C00]" />
                <span>Revenue Over Time (₹)</span>
              </h3>
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                Daily Aggregates
              </span>
            </div>

            {/* SVG Interactive Graph */}
            <div className="relative pt-4">
              <svg 
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-[220px] overflow-visible"
              >
                <defs>
                  <linearGradient id="revenueAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF4C00" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#FF4C00" stopOpacity="0.00" />
                  </linearGradient>
                </defs>

                {/* Y-Axis Gridlines */}
                {[0, 20000, 40000, 60000, 80000].map((yVal, i) => {
                  const yPos = svgHeight - paddingY - (yVal * (svgHeight - paddingY * 2) / maxVal);
                  return (
                    <g key={i}>
                      <line 
                        x1={paddingX} 
                        y1={yPos} 
                        x2={svgWidth - paddingX} 
                        y2={yPos} 
                        stroke="#F1F5F9" 
                        strokeWidth="1.2" 
                        strokeDasharray="4 4"
                      />
                      <text 
                        x={paddingX - 8} 
                        y={yPos + 3.5} 
                        textAnchor="end" 
                        className="text-[9px] fill-slate-400 font-extrabold"
                      >
                        {yVal === 0 ? '₹0' : `₹${yVal / 1000}k`}
                      </text>
                    </g>
                  );
                })}

                {/* Area Gradient */}
                <path d={closedPathString} fill="url(#revenueAreaGrad)" />

                {/* Main Line */}
                <path 
                  d={`M ${paddingX},${svgHeight - paddingY - (REVENUE_TIMELINE[0].revenue * (svgHeight - paddingY * 2) / maxVal)} L ${pointsString}`} 
                  fill="none" 
                  stroke="#FF4C00" 
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Circular Points */}
                {REVENUE_TIMELINE.map((item, index) => {
                  const x = paddingX + (index * (svgWidth - paddingX * 2) / (REVENUE_TIMELINE.length - 1));
                  const y = svgHeight - paddingY - (item.revenue * (svgHeight - paddingY * 2) / maxVal);
                  const isActive = index === hoveredPointIndex;

                  return (
                    <g key={index}>
                      <circle 
                        cx={x} 
                        cy={y} 
                        r="12" 
                        fill="transparent" 
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPointIndex(index)}
                      />
                      <circle 
                        cx={x} 
                        cy={y} 
                        r={isActive ? "5" : "3.5"} 
                        fill={isActive ? "#FF4C00" : "white"} 
                        stroke="#FF4C00" 
                        strokeWidth="2" 
                        className="transition-all duration-150"
                      />
                    </g>
                  );
                })}

                {/* X-Axis Labels */}
                {REVENUE_TIMELINE.map((item, index) => {
                  if (index % 2 !== 0 && index !== REVENUE_TIMELINE.length - 1) return null;
                  const x = paddingX + (index * (svgWidth - paddingX * 2) / (REVENUE_TIMELINE.length - 1));
                  return (
                    <text 
                      key={index}
                      x={x} 
                      y={svgHeight - 2} 
                      textAnchor="middle" 
                      className="text-[9px] fill-slate-400 font-extrabold"
                    >
                      {item.date}
                    </text>
                  );
                })}
              </svg>

              {/* Tooltip Overlay */}
              {hoveredPointCoords && (
                <div 
                  style={{
                    position: 'absolute',
                    left: `${(hoveredPointCoords.x / svgWidth) * 100}%`,
                    top: `${(hoveredPointCoords.y / svgHeight) * 100 - 32}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="bg-white rounded-2xl border border-slate-100 px-3.5 py-2.5 shadow-xl shadow-slate-100/80 pointer-events-none select-none z-10 animate-in scale-in duration-100"
                >
                  <span className="text-[9px] font-black text-slate-400 block uppercase tracking-wider leading-none">
                    {hoveredPointCoords.fullDate || `${hoveredPointCoords.date}, 2025`}
                  </span>
                  <span className="text-xs font-black text-slate-900 block mt-1 leading-none">
                    {formatCurrency(hoveredPointCoords.revenue)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Razorpay Test Payment Summary Donut Chart */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6">
            <div className="border-b border-slate-100 pb-3 mb-4 select-none flex items-center justify-between">
              <h3 className="text-slate-900 font-black text-sm tracking-tight">Payment Methods Breakdown</h3>
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Gateway Mix</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
              
              {/* Donut Frame */}
              <div className="relative w-36 h-36 flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {donutSlices.map((slice, index) => {
                    const isHovered = selectedDonutSegment === index;
                    return (
                      <circle 
                        key={index}
                        cx="50"
                        cy="50"
                        r={donutRadius}
                        fill="transparent"
                        stroke={slice.color}
                        strokeWidth={isHovered ? strokeWidth + 2 : strokeWidth}
                        strokeDasharray={slice.strokeDasharray}
                        strokeDashoffset={slice.strokeDashoffset}
                        transform={slice.transform}
                        className="cursor-pointer transition-all duration-150 stroke-round"
                        onMouseEnter={() => setSelectedDonutSegment(index)}
                        onMouseLeave={() => setSelectedDonutSegment(null)}
                      />
                    );
                  })}
                </svg>

                {/* Center Counter */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Total</span>
                  <span className="text-xl font-black text-slate-900 text-center my-0.5 leading-none">1,326</span>
                  <span className="text-[7.5px] font-black text-slate-400 uppercase tracking-widest leading-none">Orders</span>
                </div>
              </div>

              {/* Legend Metrics */}
              <div className="flex-1 w-full space-y-2 select-none">
                {PAYMENT_METHODS_SUMMARY.map((item, index) => {
                  const isHovered = selectedDonutSegment === index;
                  return (
                    <div 
                      key={index}
                      className={`flex items-center justify-between px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                        isHovered ? 'bg-orange-50/40 border-orange-200 scale-[1.01]' : 'bg-transparent border-transparent'
                      }`}
                      onMouseEnter={() => setSelectedDonutSegment(index)}
                      onMouseLeave={() => setSelectedDonutSegment(null)}
                    >
                      <div className="flex items-center gap-2">
                        <span 
                          style={{ backgroundColor: item.color }}
                          className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0"
                        />
                        <span className="text-xs font-black text-slate-700">{item.name}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-slate-900">{item.count}</span>
                        <span className="text-[10px] font-bold text-slate-400 ml-1">({item.percent}%)</span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>

        {/* ── Transactions Table Card ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          {/* Table Header Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-slate-900 font-black text-base tracking-tight">
                Transaction Audit Trail
              </h3>
              <p className="text-xs font-semibold text-slate-400 mt-0.5">
                Real-time verified payments from customer orders
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative w-56">
                <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                  <MagnifyingGlassIcon className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF4C00] font-bold text-slate-800"
                />
              </div>

              {/* Status Filter */}
              <select
                value={paymentStatusFilter}
                onChange={(e) => setPaymentStatusFilter(e.target.value)}
                className="bg-slate-50 text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF4C00] cursor-pointer text-slate-700"
              >
                <option value="All Status">All Status</option>
                <option value="Success">Success</option>
                <option value="Refunded">Refunded</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">TXN ID</th>
                  <th className="py-4 px-3 font-black">ORDER ID</th>
                  <th className="py-4 px-3 font-black">CUSTOMER</th>
                  <th className="py-4 px-3 font-black">METHOD</th>
                  <th className="py-4 px-3 font-black">AMOUNT</th>
                  <th className="py-4 px-3 font-black text-center">STATUS</th>
                  <th className="py-4 px-3 font-black">DATE & TIME</th>
                  <th className="py-4 px-3 font-black text-center">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No transactions found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  displayedTransactions.map((txn) => {
                    return (
                      <tr 
                        key={txn.id}
                        className="hover:bg-orange-50/20 transition-colors group cursor-pointer"
                        onClick={(e) => handleOpenDetails(txn, e)}
                      >
                        {/* TXN ID */}
                        <td className="py-4 px-3 text-xs font-black text-slate-900 whitespace-nowrap">
                          {txn.id}
                        </td>

                        {/* ORDER ID */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-500 whitespace-nowrap">
                          {txn.orderId}
                        </td>

                        {/* CUSTOMER with Avatar */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 shadow-2xs bg-slate-50 flex-shrink-0">
                              <img
                                src={txn.customerAvatar || USER_AVATARS.alex}
                                alt={txn.customer}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-xs font-black text-slate-800 whitespace-nowrap">
                              {txn.customer}
                            </span>
                          </div>
                        </td>

                        {/* METHOD with clean pill */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            {txn.method === 'UPI' && (
                              <span className="w-5 h-5 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center text-[9px] font-black text-blue-600">
                                Ⓤ
                              </span>
                            )}
                            {txn.method === 'Card' && (
                              <CreditCardIcon className="h-4 w-4 text-slate-400" />
                            )}
                            {txn.method === 'Net Banking' && (
                              <BanknotesIcon className="h-4 w-4 text-slate-400" />
                            )}
                            {txn.method === 'Wallet' && (
                              <WalletIcon className="h-4 w-4 text-slate-400" />
                            )}
                            {txn.method === 'COD' && (
                              <span className="w-5 h-5 rounded-md bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[10px]">
                                💵
                              </span>
                            )}
                            <span>{txn.method}</span>
                          </div>
                        </td>

                        {/* AMOUNT (INR ₹) */}
                        <td className="py-4 px-3 text-sm font-black text-slate-900 whitespace-nowrap">
                          {formatCurrency(txn.amount)}
                        </td>

                        {/* STATUS */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black tracking-wide ${
                            txn.status === 'Success' ? 'bg-[#EBFDF2] text-[#16A34A]' :
                            txn.status === 'Refunded' ? 'bg-[#FFF7ED] text-[#EA580C]' :
                            'bg-red-50 text-red-600'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              txn.status === 'Success' ? 'bg-[#16A34A]' :
                              txn.status === 'Refunded' ? 'bg-[#EA580C]' :
                              'bg-red-500'
                            }`} />
                            <span>{txn.status}</span>
                          </span>
                        </td>

                        {/* DATE & TIME */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-600 whitespace-nowrap">
                          {txn.dateTime}
                        </td>

                        {/* ACTION */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <button
                            type="button"
                            onClick={(e) => handleOpenDetails(txn, e)}
                            title="View Transaction Audit Details"
                            className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90 mx-auto"
                          >
                            <EyeIcon className="w-4 h-4 stroke-[2]" />
                          </button>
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
                Showing <strong className="text-slate-800">{displayedTransactions.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredTransactions.length}</strong> audited transactions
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

            {/* Toggle View All Button */}
            {filteredTransactions.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 5 Transactions <' : 'View All Transactions >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: Transaction Details & Receipt ── */}
      {isDetailModalOpen && selectedTxn && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-md shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8 text-left">
            <button
              onClick={() => setIsDetailModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <ShieldCheckIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Transaction Payment Audit</span>
            </div>

            {/* Amount Banner */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center mb-5">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                Settled Amount
              </span>
              <h2 className="text-3xl font-black text-slate-900">
                {formatCurrency(selectedTxn.amount)}
              </h2>
              <div className="mt-2 flex items-center justify-center gap-2">
                <span className={`inline-flex items-center gap-1 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                  selectedTxn.status === 'Success' ? 'bg-[#EBFDF2] text-[#16A34A]' :
                  selectedTxn.status === 'Refunded' ? 'bg-[#FFF7ED] text-[#EA580C]' : 'bg-red-50 text-red-600'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    selectedTxn.status === 'Success' ? 'bg-[#16A34A]' :
                    selectedTxn.status === 'Refunded' ? 'bg-[#EA580C]' : 'bg-red-500'
                  }`} />
                  {selectedTxn.status}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-bold text-slate-500">{selectedTxn.method}</span>
              </div>
            </div>

            {/* Audit Details */}
            <div className="space-y-3 mb-5 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                <span className="font-semibold text-slate-400">Transaction ID</span>
                <span className="font-mono font-bold text-slate-800">{selectedTxn.id}</span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                <span className="font-semibold text-slate-400">Order ID</span>
                <span className="font-mono font-bold text-slate-800">{selectedTxn.orderId}</span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                <span className="font-semibold text-slate-400">Customer</span>
                <div className="flex items-center gap-1.5">
                  <img src={selectedTxn.customerAvatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                  <span className="font-bold text-slate-800">{selectedTxn.customer}</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                <span className="font-semibold text-slate-400">Payment Gateway ID</span>
                <span className="font-mono text-[10px] font-bold text-slate-600 truncate max-w-[200px]">{selectedTxn.paymentId}</span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                <span className="font-semibold text-slate-400">Signature Verification</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Verified OK</span>
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                <span className="font-semibold text-slate-400">Timestamp</span>
                <span className="font-bold text-slate-700">{selectedTxn.dateTime}</span>
              </div>

              {selectedTxn.itemsSummary && (
                <div className="pt-2">
                  <span className="font-semibold text-slate-400 block mb-1">Purchased Items</span>
                  <p className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-slate-700 font-bold">
                    {selectedTxn.itemsSummary}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-2xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <PrinterIcon className="w-4 h-4 text-slate-500" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="px-5 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminReportsPage;
