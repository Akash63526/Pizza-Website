import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  TicketIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  CheckCircleIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
  ShoppingBagIcon,
  SparklesIcon,
  PhotoIcon,
  ClipboardDocumentCheckIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// ─── Preset Library of Coupon & Food Photos ───────────────────────────────────
const COUPON_PRESETS = [
  { name: 'Welcome Offer', path: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg' },
  { name: 'Cheese Lover', path: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg' },
  { name: 'Pepperoni Feast', path: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg' },
  { name: 'Free Delivery', path: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg' },
  { name: 'Combo Offer', path: '/images/Coupons/Combo_offer.png' },
  { name: 'Weekend Sale', path: '/images/Coupons/Weekend_sale.png' },
  { name: 'Welcome Banner', path: '/images/Coupons/welcome_offer.png' },
  { name: 'Cheese Burst', path: '/images/Crust/chesse_Burst.jpg' },
  { name: 'Garlic Bread', path: '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg' },
  { name: 'Choco Lava Cake', path: '/images/Desserts/Choco_Lava_Cake.jpg' },
  { name: 'Coca Cola', path: '/images/Beverages/Coco_cola.jpg' }
];

// ─── Default Coupons Database Matching Screenshot Line-by-Line ───────────────
const INITIAL_COUPONS = [
  {
    code: 'WELCOME20',
    name: 'Welcome Offer - 20% OFF',
    description: 'Flat 20% off on your first order',
    type: 'Percentage',
    discount: '20% OFF',
    minOrder: 199,
    usage: '125 / 500',
    usageCount: 125,
    usageLimit: 500,
    validity: '10 May 2025 - 31 May 2025',
    status: 'Active',
    isNew: true,
    priority: true,
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg'
  },
  {
    code: 'PIZZA50',
    name: 'Flat ₹50 OFF',
    description: 'Flat ₹50 off on orders above ₹299',
    type: 'Fixed',
    discount: '₹50 OFF',
    minOrder: 299,
    usage: '230 / 1000',
    usageCount: 230,
    usageLimit: 1000,
    validity: '01 May 2025 - 31 May 2025',
    status: 'Active',
    isNew: false,
    priority: true,
    image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg'
  },
  {
    code: 'MEGA100',
    name: 'Mega Discount',
    description: 'Flat ₹100 off on orders above ₹699',
    type: 'Fixed',
    discount: '₹100 OFF',
    minOrder: 699,
    usage: '75 / 500',
    usageCount: 75,
    usageLimit: 500,
    validity: '05 May 2025 - 25 May 2025',
    status: 'Active',
    isNew: false,
    priority: false,
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg'
  },
  {
    code: 'FREESHIP',
    name: 'Free Delivery',
    description: 'Free delivery on all orders',
    type: 'Free Shipping',
    discount: 'Free Delivery',
    minOrder: 0,
    usage: '320 / ∞',
    usageCount: 320,
    usageLimit: '∞',
    validity: '01 May 2025 - 31 May 2025',
    status: 'Active',
    isNew: false,
    priority: false,
    image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg'
  },
  {
    code: 'WEEKEND30',
    name: 'Weekend Special',
    description: '30% off on all weekend pizza orders',
    type: 'Percentage',
    discount: '30% OFF',
    minOrder: 349,
    usage: '90 / 300',
    usageCount: 90,
    usageLimit: 300,
    validity: 'Every Sat - Sun',
    status: 'Active',
    isNew: false,
    priority: false,
    image: '/images/Coupons/Weekend_sale.png'
  },
  {
    code: 'PARTY500',
    name: 'Big Family Party Pack',
    description: 'Flat ₹500 discount on orders above ₹1,999',
    type: 'Fixed',
    discount: '₹500 OFF',
    minOrder: 1999,
    usage: '42 / 100',
    usageCount: 42,
    usageLimit: 100,
    validity: '15 May 2025 - 30 Jun 2025',
    status: 'Active',
    isNew: true,
    priority: true,
    image: '/images/Coupons/Combo_offer.png'
  }
];

// Helper to format currency in Indian Rupees
const formatCurrency = (val) => {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
};

const AdminOffersPage = () => {
  // DB state persisting in LocalStorage with version check
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_coupons_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed reading coupons from localStorage', e);
    }
    return INITIAL_COUPONS;
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');

  // Limit & Pagination States
  const [limit, setLimit] = useState(4);
  const [showAll, setShowAll] = useState(false);

  // Modal Control States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  // Selected coupon details
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  // Toast notifications state
  const [toast, setToast] = useState(null);

  // Add Coupon form state
  const [addFormData, setAddFormData] = useState({
    code: '',
    name: '',
    description: '',
    type: 'Percentage',
    discountValue: '20',
    minOrder: '199',
    usageLimit: '500',
    validityStart: '2025-05-10',
    validityEnd: '2025-05-31',
    status: 'Active',
    isNew: true,
    priority: false,
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    imageTab: 'library' // 'library' | 'upload' | 'url'
  });

  // Edit Coupon form state
  const [editFormData, setEditFormData] = useState({
    code: '',
    name: '',
    description: '',
    type: 'Percentage',
    discountValue: '',
    discount: '',
    minOrder: '',
    usageLimit: '',
    validity: '',
    status: 'Active',
    priority: false,
    image: '',
    imageTab: 'library'
  });

  const addFileInputRef = useRef(null);
  const editFileInputRef = useRef(null);

  // Persist DB
  useEffect(() => {
    try {
      localStorage.setItem('slicesprint_coupons_v3', JSON.stringify(coupons));
    } catch (e) {
      console.error('Failed saving coupons to localStorage', e);
    }
  }, [coupons]);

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
  const filteredCoupons = useMemo(() => {
    return coupons.filter(c => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        (c.code || '').toLowerCase().includes(query) || 
        (c.name || '').toLowerCase().includes(query) || 
        (c.description || '').toLowerCase().includes(query) ||
        (c.discount || '').toLowerCase().includes(query);

      const matchesType = 
        typeFilter === 'All Types' || 
        c.type.toLowerCase() === typeFilter.toLowerCase();

      return matchesSearch && matchesType;
    });
  }, [coupons, searchQuery, typeFilter]);

  // Sliced according to Setted Limit
  const displayedCoupons = useMemo(() => {
    if (showAll) return filteredCoupons;
    return filteredCoupons.slice(0, limit);
  }, [filteredCoupons, showAll, limit]);

  // Toggle Priority star (1-click toggler)
  const handleTogglePriority = (code, e) => {
    if (e) e.stopPropagation();
    const coupon = coupons.find(c => c.code === code);
    if (!coupon) return;
    const newPriority = !coupon.priority;

    setCoupons(prev => prev.map(c => {
      if (c.code === code) {
        return { ...c, priority: newPriority };
      }
      return c;
    }));

    setToast({
      title: newPriority ? 'Priority Offer Starred' : 'Priority Removed',
      message: `${coupon.code} is ${newPriority ? 'now featured at the top' : 'no longer starred'}.`
    });
  };

  // Toggle Status directly from table
  const handleToggleStatus = (code, e) => {
    if (e) e.stopPropagation();
    const coupon = coupons.find(c => c.code === code);
    if (!coupon) return;
    const newStatus = coupon.status === 'Active' ? 'Inactive' : 'Active';

    setCoupons(prev => prev.map(c => {
      if (c.code === code) {
        return { ...c, status: newStatus };
      }
      return c;
    }));

    setToast({
      title: 'Status Updated',
      message: `Coupon ${coupon.code} is now ${newStatus}.`
    });
  };

  // File Upload Handlers
  const handleAddImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAddFormData(prev => ({ ...prev, image: ev.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        setEditFormData(prev => ({ ...prev, image: ev.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setAddFormData({
      code: '',
      name: '',
      description: '',
      type: 'Percentage',
      discountValue: '20',
      minOrder: '199',
      usageLimit: '500',
      validityStart: '2025-05-10',
      validityEnd: '2025-05-31',
      status: 'Active',
      isNew: true,
      priority: false,
      image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
      imageTab: 'library'
    });
    setIsAddModalOpen(true);
  };

  // Handle Add Submit
  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!addFormData.code.trim() || !addFormData.name.trim()) {
      alert('Please fill out coupon code and offer name.');
      return;
    }

    let discountDisplay = '';
    if (addFormData.type === 'Percentage') {
      discountDisplay = `${addFormData.discountValue}% OFF`;
    } else if (addFormData.type === 'Fixed') {
      discountDisplay = `₹${addFormData.discountValue} OFF`;
    } else {
      discountDisplay = 'Free Delivery';
    }

    const formatDateStr = (d) => {
      if (!d) return '31 May 2025';
      const dateObj = new Date(d);
      return dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const validityStr = `${formatDateStr(addFormData.validityStart)} - ${formatDateStr(addFormData.validityEnd)}`;

    const newCoupon = {
      code: addFormData.code.toUpperCase().trim(),
      name: addFormData.name.trim(),
      description: addFormData.description.trim() || `Get ${discountDisplay} on your order`,
      type: addFormData.type,
      discount: discountDisplay,
      minOrder: parseFloat(addFormData.minOrder) || 0,
      usage: `0 / ${addFormData.usageLimit || '∞'}`,
      usageCount: 0,
      usageLimit: addFormData.usageLimit || '∞',
      validity: validityStr,
      status: addFormData.status,
      isNew: Boolean(addFormData.isNew),
      priority: Boolean(addFormData.priority),
      image: addFormData.image || '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg'
    };

    setCoupons(prev => [newCoupon, ...prev]);
    setIsAddModalOpen(false);

    setToast({
      title: 'Coupon Created',
      message: `${newCoupon.code} is now live and ready to use.`
    });
  };

  // Open Edit Modal
  const handleOpenEdit = (coupon, e) => {
    if (e) e.stopPropagation();
    setSelectedCoupon(coupon);
    setEditFormData({
      code: coupon.code,
      name: coupon.name,
      description: coupon.description,
      type: coupon.type,
      discount: coupon.discount,
      minOrder: coupon.minOrder.toString(),
      usageLimit: coupon.usageLimit || '500',
      validity: coupon.validity,
      status: coupon.status,
      priority: Boolean(coupon.priority),
      image: coupon.image,
      imageTab: 'library'
    });
    setIsEditModalOpen(true);
  };

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editFormData.name.trim()) {
      alert('Please fill out offer name.');
      return;
    }

    setCoupons(prev => prev.map(c => {
      if (c.code === selectedCoupon.code) {
        return {
          ...c,
          name: editFormData.name.trim(),
          description: editFormData.description.trim(),
          type: editFormData.type,
          discount: editFormData.discount || c.discount,
          minOrder: parseFloat(editFormData.minOrder) || 0,
          status: editFormData.status,
          priority: Boolean(editFormData.priority),
          image: editFormData.image || c.image,
          validity: editFormData.validity || c.validity
        };
      }
      return c;
    }));

    setIsEditModalOpen(false);

    setToast({
      title: 'Coupon Updated',
      message: `${selectedCoupon.code} discount criteria updated successfully.`
    });
  };

  // Open Delete Confirmation
  const handleOpenDelete = (coupon, e) => {
    if (e) e.stopPropagation();
    setSelectedCoupon(coupon);
    setIsDeleteConfirmOpen(true);
  };

  // Execute Deletion
  const handleDeleteExecute = () => {
    if (!selectedCoupon) return;
    setCoupons(prev => prev.filter(c => c.code !== selectedCoupon.code));
    setIsDeleteConfirmOpen(false);

    setToast({
      title: 'Coupon Deleted',
      message: `${selectedCoupon.code} has been deleted.`
    });
  };

  // Open View Modal
  const handleOpenView = (coupon, e) => {
    if (e) e.stopPropagation();
    setSelectedCoupon(coupon);
    setIsViewModalOpen(true);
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
              <span className="text-2xl select-none leading-none">🎟️</span>
            </div>
            <div>
              <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                Offers & Coupons
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-0.5">
                Create and manage offers, discounts and coupons
              </p>
            </div>
          </div>

          {/* Search Bar, Type Dropdown, and + Create New Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64 min-w-[210px]">
              <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                <MagnifyingGlassIcon className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Search offers or coupons..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] focus:ring-4 focus:ring-[#FF4C00]/5 transition-all shadow-xs font-semibold placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Type Dropdown Filter */}
            <div className="relative min-w-[140px] flex-shrink-0">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Types">All Types</option>
                <option value="Percentage">Percentage</option>
                <option value="Fixed">Fixed</option>
                <option value="Free Shipping">Free Shipping</option>
              </select>
            </div>

            {/* Create New Button */}
            <button 
              onClick={handleOpenAdd}
              className="bg-[#FF4C00] hover:bg-[#e64400] text-white font-black text-xs sm:text-sm px-6 py-2.5 rounded-2xl shadow-md shadow-orange-500/15 transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <PlusIcon className="h-4.5 w-4.5 stroke-[2.5]" />
              <span>Create New</span>
            </button>

          </div>
        </div>

        {/* ── Main Offers Data Table Card (Matches Screenshot Line-by-Line) ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">CODE</th>
                  <th className="py-4 px-3 font-black">OFFER / COUPON</th>
                  <th className="py-4 px-3 font-black">TYPE</th>
                  <th className="py-4 px-3 font-black">DISCOUNT</th>
                  <th className="py-4 px-3 font-black">MIN. ORDER</th>
                  <th className="py-4 px-3 font-black">USAGE</th>
                  <th className="py-4 px-3 font-black">VALIDITY</th>
                  <th className="py-4 px-3 font-black text-center">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedCoupons.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No offers or coupons found matching your search.
                    </td>
                  </tr>
                ) : (
                  displayedCoupons.map((coupon) => {
                    return (
                      <tr 
                        key={coupon.code}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* CODE (Thumbnail + Code + New Badge + Star Toggler) */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 min-w-10 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform select-none">
                              <img
                                src={coupon.image}
                                alt={coupon.code}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <span className="text-[13.5px] font-black text-slate-900 tracking-wide">
                                {coupon.code}
                              </span>
                              {coupon.isNew && (
                                <span className="bg-[#EBFDF2] text-[#16A34A] border border-[#D1F2D9] font-black text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider select-none">
                                  NEW
                                </span>
                              )}
                              <button
                                onClick={(e) => handleTogglePriority(coupon.code, e)}
                                className="text-slate-300 hover:text-orange-500 transition-colors ml-0.5 focus:outline-none cursor-pointer"
                                title="Toggle Featured Priority"
                              >
                                {coupon.priority ? (
                                  <StarIconSolid className="w-4 h-4 text-[#FF9E00]" />
                                ) : (
                                  <span className="text-xs text-slate-300 hover:text-slate-500 select-none block leading-none">☆</span>
                                )}
                              </button>
                            </div>
                          </div>
                        </td>

                        {/* OFFER / COUPON (Title + Subtext) */}
                        <td className="py-4 px-3">
                          <div className="leading-tight">
                            <span className="text-[13.5px] font-black text-slate-900 block">
                              {coupon.name}
                            </span>
                            <span className="text-xs font-semibold text-slate-400 block mt-0.5">
                              {coupon.description}
                            </span>
                          </div>
                        </td>

                        {/* TYPE (Pill Badge) */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-[10.5px] font-black uppercase tracking-wider select-none ${
                            coupon.type === 'Percentage'
                              ? 'bg-[#F3E8FF] text-[#7C3AED]'
                              : coupon.type === 'Fixed'
                              ? 'bg-[#E0F2FE] text-[#0284C7]'
                              : 'bg-[#FEF3C7] text-[#D97706]'
                          }`}>
                            {coupon.type}
                          </span>
                        </td>

                        {/* DISCOUNT */}
                        <td className="py-4 px-3 text-[13.5px] font-black text-slate-900 whitespace-nowrap">
                          {coupon.discount}
                        </td>

                        {/* MIN. ORDER */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 whitespace-nowrap">
                          {coupon.minOrder === 0 ? '₹0' : formatCurrency(coupon.minOrder)}
                        </td>

                        {/* USAGE */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 whitespace-nowrap">
                          {coupon.usage}
                        </td>

                        {/* VALIDITY */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 leading-tight whitespace-nowrap">
                          {coupon.validity}
                        </td>

                        {/* ACTION (Status Pill + Eye, Pencil, Trash buttons) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-2">
                            {/* Status Pill Badge (Clickable Toggle) */}
                            <button
                              onClick={(e) => handleToggleStatus(coupon.code, e)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black select-none tracking-wide transition-all cursor-pointer ${
                                coupon.status === 'Active'
                                  ? 'bg-[#EBFDF2] text-[#16A34A] hover:bg-emerald-100'
                                  : 'bg-red-50 text-red-600 hover:bg-red-100'
                              }`}
                              title="Click to toggle status"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                coupon.status === 'Active' ? 'bg-[#16A34A]' : 'bg-red-500'
                              }`} />
                              <span>{coupon.status}</span>
                            </button>

                            {/* View Button */}
                            <button
                              onClick={(e) => handleOpenView(coupon, e)}
                              title="View Offer Details"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <EyeIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Edit Button */}
                            <button
                              onClick={(e) => handleOpenEdit(coupon, e)}
                              title="Edit Coupon"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 border border-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <PencilIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Delete Button */}
                            <button
                              onClick={(e) => handleOpenDelete(coupon, e)}
                              title="Delete Coupon"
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
                Showing <strong className="text-slate-800">{displayedCoupons.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredCoupons.length}</strong> active offers & coupons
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

            {/* Toggle View All Button (Matching Inventory & Delivery Style) */}
            {filteredCoupons.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 4 Offers <' : 'View All Offers & Coupons >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: Create New Coupon ── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-xl shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PlusIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Create New Offer / Coupon</span>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Coupon Code */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Coupon Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. WELCOME20, PIZZA50"
                    value={addFormData.code}
                    onChange={(e) => setAddFormData({ ...addFormData, code: e.target.value.toUpperCase() })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-black text-slate-800 uppercase tracking-wider outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Offer Name */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Offer Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Welcome Offer - 20% OFF"
                    value={addFormData.name}
                    onChange={(e) => setAddFormData({ ...addFormData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Discount Type
                  </label>
                  <select
                    value={addFormData.type}
                    onChange={(e) => setAddFormData({ ...addFormData, type: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed">Fixed Amount (₹)</option>
                    <option value="Free Shipping">Free Shipping</option>
                  </select>
                </div>

                {/* Discount Value */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Discount Value {addFormData.type === 'Percentage' ? '(%)' : addFormData.type === 'Fixed' ? '(₹)' : ''}
                  </label>
                  <input
                    type="text"
                    required
                    disabled={addFormData.type === 'Free Shipping'}
                    placeholder={addFormData.type === 'Percentage' ? '20' : addFormData.type === 'Fixed' ? '50' : 'Free Delivery'}
                    value={addFormData.type === 'Free Shipping' ? 'Free Delivery' : addFormData.discountValue}
                    onChange={(e) => setAddFormData({ ...addFormData, discountValue: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white disabled:bg-slate-100 disabled:text-slate-400"
                  />
                </div>

                {/* Min. Order Amount */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Min. Order (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="199"
                    value={addFormData.minOrder}
                    onChange={(e) => setAddFormData({ ...addFormData, minOrder: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Usage Limit */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Usage Limit
                  </label>
                  <input
                    type="text"
                    placeholder="500 or ∞"
                    value={addFormData.usageLimit}
                    onChange={(e) => setAddFormData({ ...addFormData, usageLimit: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Validity Dates */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={addFormData.validityStart}
                    onChange={(e) => setAddFormData({ ...addFormData, validityStart: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={addFormData.validityEnd}
                    onChange={(e) => setAddFormData({ ...addFormData, validityEnd: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Image Selection Section */}
                <div className="col-span-2 border border-slate-200/90 rounded-2xl p-4 bg-slate-50/40">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                      <PhotoIcon className="w-4 h-4 text-[#FF4C00]" />
                      <span>Offer Artwork</span>
                    </label>

                    <div className="flex bg-slate-100 p-0.5 rounded-xl text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setAddFormData({ ...addFormData, imageTab: 'library' })}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          addFormData.imageTab === 'library'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🍕 Library
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddFormData({ ...addFormData, imageTab: 'upload' })}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          addFormData.imageTab === 'upload'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        📁 Upload
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddFormData({ ...addFormData, imageTab: 'url' })}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          addFormData.imageTab === 'url'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🔗 URL
                      </button>
                    </div>
                  </div>

                  {/* Preview Banner */}
                  <div className="flex items-center gap-3 mb-3 bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-2xs">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center flex-shrink-0">
                      <img
                        src={addFormData.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Selected Artwork</span>
                      <p className="text-xs font-black text-slate-700 truncate">{addFormData.image}</p>
                    </div>
                  </div>

                  {/* Tab 1: Library Grid */}
                  {addFormData.imageTab === 'library' && (
                    <div className="max-h-36 overflow-y-auto grid grid-cols-4 sm:grid-cols-6 gap-2 p-1 border border-slate-200/60 rounded-xl bg-white">
                      {COUPON_PRESETS.map((preset) => (
                        <button
                          key={preset.path}
                          type="button"
                          onClick={() => setAddFormData({ ...addFormData, image: preset.path })}
                          className={`p-1 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            addFormData.image === preset.path
                              ? 'border-[#FF4C00] bg-orange-50/40 ring-2 ring-orange-500/20'
                              : 'border-slate-100 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <img
                            src={preset.path}
                            alt={preset.name}
                            className="w-9 h-9 rounded-full object-cover"
                          />
                          <span className="text-[9px] font-bold text-slate-600 truncate w-full text-center">
                            {preset.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Tab 2: Upload File */}
                  {addFormData.imageTab === 'upload' && (
                    <div className="bg-white p-3 border border-slate-200/80 rounded-xl text-center">
                      <input
                        ref={addFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleAddImageUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => addFileInputRef.current?.click()}
                        className="w-full py-3.5 border-2 border-dashed border-orange-200 rounded-xl bg-orange-50/20 hover:bg-orange-50/40 transition-colors flex flex-col items-center justify-center gap-1 cursor-pointer text-[#FF4C00]"
                      >
                        <PhotoIcon className="w-5 h-5 stroke-[1.5]" />
                        <span className="text-xs font-black">Choose image from your computer</span>
                      </button>
                    </div>
                  )}

                  {/* Tab 3: URL */}
                  {addFormData.imageTab === 'url' && (
                    <div className="bg-white p-3 border border-slate-200/80 rounded-xl">
                      <input
                        type="text"
                        placeholder="e.g. /images/Signature_Veg_Pizzas/Margherita_Classic.jpg"
                        value={addFormData.image}
                        onChange={(e) => setAddFormData({ ...addFormData, image: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-orange-500"
                      />
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Description & Terms
                  </label>
                  <textarea
                    rows="2"
                    placeholder="e.g. Flat 20% off on your first order. Maximum discount ₹100."
                    value={addFormData.description}
                    onChange={(e) => setAddFormData({ ...addFormData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                  />
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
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

      {/* ── MODAL: Edit Coupon ── */}
      {isEditModalOpen && selectedCoupon && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-xl shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PencilIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Edit Offer: {selectedCoupon.code}</span>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Offer Title */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Offer Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Discount Type
                  </label>
                  <select
                    value={editFormData.type}
                    onChange={(e) => setEditFormData({ ...editFormData, type: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="Percentage">Percentage</option>
                    <option value="Fixed">Fixed</option>
                    <option value="Free Shipping">Free Shipping</option>
                  </select>
                </div>

                {/* Discount Display */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Discount Label
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.discount}
                    onChange={(e) => setEditFormData({ ...editFormData, discount: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Min. Order */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Min. Order (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editFormData.minOrder}
                    onChange={(e) => setEditFormData({ ...editFormData, minOrder: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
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
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                {/* Validity */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Validity Text
                  </label>
                  <input
                    type="text"
                    value={editFormData.validity}
                    onChange={(e) => setEditFormData({ ...editFormData, validity: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* Image Selection Section */}
                <div className="col-span-2 border border-slate-200/90 rounded-2xl p-4 bg-slate-50/40">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                      <PhotoIcon className="w-4 h-4 text-[#FF4C00]" />
                      <span>Artwork Asset</span>
                    </label>

                    <div className="flex bg-slate-100 p-0.5 rounded-xl text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setEditFormData({ ...editFormData, imageTab: 'library' })}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          editFormData.imageTab === 'library'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🍕 Library
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditFormData({ ...editFormData, imageTab: 'upload' })}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          editFormData.imageTab === 'upload'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        📁 Upload
                      </button>
                    </div>
                  </div>

                  {/* Preview Banner */}
                  <div className="flex items-center gap-3 mb-3 bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-2xs">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center flex-shrink-0">
                      <img
                        src={editFormData.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Selected Photo</span>
                      <p className="text-xs font-black text-slate-700 truncate">{editFormData.image}</p>
                    </div>
                  </div>

                  {/* Tab 1: Library Grid */}
                  {editFormData.imageTab === 'library' && (
                    <div className="max-h-36 overflow-y-auto grid grid-cols-4 sm:grid-cols-6 gap-2 p-1 border border-slate-200/60 rounded-xl bg-white">
                      {COUPON_PRESETS.map((preset) => (
                        <button
                          key={preset.path}
                          type="button"
                          onClick={() => setEditFormData({ ...editFormData, image: preset.path })}
                          className={`p-1 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            editFormData.image === preset.path
                              ? 'border-[#FF4C00] bg-orange-50/40 ring-2 ring-orange-500/20'
                              : 'border-slate-100 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <img
                            src={preset.path}
                            alt={preset.name}
                            className="w-9 h-9 rounded-full object-cover"
                          />
                          <span className="text-[9px] font-bold text-slate-600 truncate w-full text-center">
                            {preset.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Tab 2: Upload File */}
                  {editFormData.imageTab === 'upload' && (
                    <div className="bg-white p-3 border border-slate-200/80 rounded-xl text-center">
                      <input
                        ref={editFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleEditImageUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => editFileInputRef.current?.click()}
                        className="w-full py-3.5 border-2 border-dashed border-orange-200 rounded-xl bg-orange-50/20 hover:bg-orange-50/40 transition-colors flex flex-col items-center justify-center gap-1 cursor-pointer text-[#FF4C00]"
                      >
                        <PhotoIcon className="w-5 h-5 stroke-[1.5]" />
                        <span className="text-xs font-black">Choose image from your computer</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows="2"
                    value={editFormData.description}
                    onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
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

      {/* ── MODAL: View Details Modal ── */}
      {isViewModalOpen && selectedCoupon && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-md shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsViewModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Visual Voucher Ticket Card */}
            <div className="relative rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-5 text-white shadow-lg shadow-orange-500/20 mb-5 overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-orange-100 bg-white/20 px-2 py-0.5 rounded">
                    {selectedCoupon.type}
                  </span>
                  <h3 className="text-2xl font-black mt-2">{selectedCoupon.discount}</h3>
                </div>
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/40 shadow-sm bg-white/20 flex-shrink-0">
                  <img src={selectedCoupon.image} alt={selectedCoupon.code} className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-dashed border-white/30 flex items-center justify-between">
                <span className="font-mono text-base font-black tracking-widest bg-black/20 px-3 py-1 rounded-xl">
                  {selectedCoupon.code}
                </span>
                <span className="text-xs font-bold text-orange-100">Min: {formatCurrency(selectedCoupon.minOrder)}</span>
              </div>
            </div>

            {/* Offer Information Details */}
            <div className="space-y-3.5 mb-5 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">Offer Title</span>
                <p className="font-black text-slate-800 text-sm">{selectedCoupon.name}</p>
                <p className="text-slate-500 font-semibold mt-0.5">{selectedCoupon.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-0.5">Usage Count</span>
                  <span className="text-sm font-black text-slate-800">{selectedCoupon.usage}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-0.5">Status</span>
                  <span className={`inline-flex items-center gap-1 font-black text-xs ${selectedCoupon.status === 'Active' ? 'text-emerald-600' : 'text-red-600'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${selectedCoupon.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                    {selectedCoupon.status}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block leading-none">Validity Period</span>
                  <span className="font-bold text-slate-700 text-xs mt-0.5 block">{selectedCoupon.validity}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(selectedCoupon.code);
                  setToast({ title: 'Code Copied', message: `${selectedCoupon.code} copied to clipboard!` });
                }}
                className="px-4 py-2 rounded-2xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <ClipboardDocumentCheckIcon className="w-4 h-4 text-slate-500" />
                <span>Copy Code</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleOpenEdit(selectedCoupon);
                }}
                className="px-5 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <PencilIcon className="w-3.5 h-3.5" />
                <span>Edit Offer</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL: Delete Confirmation ── */}
      {isDeleteConfirmOpen && selectedCoupon && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-sm shadow-2xl relative border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500 mx-auto mb-4">
              <TrashIcon className="w-6 h-6 stroke-[2]" />
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-1">Delete Coupon?</h3>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed mb-6">
              Are you sure you want to delete coupon <strong className="text-slate-800">{selectedCoupon.code}</strong>? Customers will no longer be able to redeem this discount code at checkout.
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

export default AdminOffersPage;
