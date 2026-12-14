import React, { useState, useEffect, useMemo } from 'react';
import { 
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  CheckCircleIcon,
  ClockIcon,
  CalendarIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StarIcon as StarIconOutline,
  UserIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// ─── Default Reviews Database Matching Screenshot Line-by-Line ───────────────
const INITIAL_REVIEWS = [
  {
    id: 'REV1001',
    customer: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    customerAvatar: '/images/Reviews/user_1.png',
    orderId: 'ORD00156',
    product: 'Pepperoni Pizza',
    productImage: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    rating: 5,
    text: 'Amazing pizza! Fresh ingredients and super fast delivery. Will definitely order again!',
    date: '12 May 2025 10:30 AM',
    dateFormatted: { day: '12', month: 'May', year: '2025', time: '10:30 AM' },
    status: 'Approved',
    reply: 'Thank you Alex! We are thrilled you enjoyed the authentic Pepperoni pizza.'
  },
  {
    id: 'REV1002',
    customer: 'Emma Watson',
    email: 'emma.watson@email.com',
    customerAvatar: '/images/Reviews/user_2.png',
    orderId: 'ORD00155',
    product: 'Cheese Burst Pizza',
    productImage: '/images/Crust/chesse_Burst.jpg',
    rating: 5,
    text: 'Cheese burst crust was awesome! Will order every single weekend without fail.',
    date: '12 May 2025 09:15 AM',
    dateFormatted: { day: '12', month: 'May', year: '2025', time: '09:15 AM' },
    status: 'Approved',
    reply: 'Thank you Emma! Our molten cheese burst crust is made fresh every morning.'
  },
  {
    id: 'REV1003',
    customer: 'Michael Brown',
    email: 'michael.brown@email.com',
    customerAvatar: '/images/Reviews/user_3.png',
    orderId: 'ORD00154',
    product: 'Veggie Delight',
    productImage: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg',
    rating: 3,
    text: 'Good pizza but delivery was a bit late.',
    date: '11 May 2025 08:45 PM',
    dateFormatted: { day: '11', month: 'May', year: '2025', time: '08:45 PM' },
    status: 'Pending',
    reply: 'Apologies for the slight delivery delay Michael. We have optimized our kitchen dispatch to ensure piping-hot delivery.'
  },
  {
    id: 'REV1004',
    customer: 'Sophia Davis',
    email: 'sophia.davis@email.com',
    customerAvatar: '/images/Reviews/user_4.png',
    orderId: 'ORD00153',
    product: 'Farmhouse Pizza',
    productImage: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    rating: 5,
    text: 'Best pizza in town! Highly recommended.',
    date: '11 May 2025 07:20 PM',
    dateFormatted: { day: '11', month: 'May', year: '2025', time: '07:20 PM' },
    status: 'Approved',
    reply: 'Much appreciated Sophia! Your support means the world to our kitchen team.'
  },
  {
    id: 'REV1005',
    customer: 'Daniel Taylor',
    email: 'daniel.taylor@email.com',
    customerAvatar: '/images/Reviews/user_5.png',
    orderId: 'ORD00152',
    product: 'Garlic Bread',
    productImage: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
    rating: 4,
    text: 'Super cheesy and aromatic, garlic bread is top tier.',
    date: '10 May 2025 06:10 PM',
    dateFormatted: { day: '10', month: 'May', year: '2025', time: '06:10 PM' },
    status: 'Approved',
    reply: ''
  },
  {
    id: 'REV1006',
    customer: 'Rahul Kumar',
    email: 'rahul.kumar@email.com',
    customerAvatar: '/images/Reviews/user_6.png',
    orderId: 'ORD00151',
    product: 'Coke (500ml)',
    productImage: '/images/Beverages/Coco_cola.jpg',
    rating: 5,
    text: 'Came ice cold and paired wonderfully with the hot pizza slices!',
    date: '10 May 2025 04:30 PM',
    dateFormatted: { day: '10', month: 'May', year: '2025', time: '04:30 PM' },
    status: 'Approved',
    reply: ''
  }
];

const AdminReviewsPage = () => {
  // DB state persisting in LocalStorage with version check
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_reviews_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed reading reviews from localStorage', e);
    }
    return INITIAL_REVIEWS;
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState('All Ratings');
  const [statusFilter, setStatusFilter] = useState('All Status');

  // Limit & Pagination States
  const [limit, setLimit] = useState(4);
  const [showAll, setShowAll] = useState(false);

  // Modal Control States
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  // Selected review for actions
  const [selectedReview, setSelectedReview] = useState(null);

  // Edit / Reply form state
  const [editFormData, setEditFormData] = useState({
    rating: 5,
    status: 'Approved',
    text: '',
    reply: ''
  });

  // Toast notifications State
  const [toast, setToast] = useState(null);

  // Persist DB
  useEffect(() => {
    try {
      localStorage.setItem('slicesprint_reviews_v3', JSON.stringify(reviews));
    } catch (e) {
      console.error('Failed saving reviews to localStorage', e);
    }
  }, [reviews]);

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
  const filteredReviews = useMemo(() => {
    return reviews.filter(rev => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        (rev.customer || '').toLowerCase().includes(query) || 
        (rev.email || '').toLowerCase().includes(query) || 
        (rev.product || '').toLowerCase().includes(query) || 
        (rev.text || '').toLowerCase().includes(query) || 
        (rev.orderId || '').toLowerCase().includes(query);

      const matchesStatus = 
        statusFilter === 'All Status' || 
        rev.status === statusFilter;

      let matchesRating = true;
      if (ratingFilter !== 'All Ratings') {
        const targetStars = parseInt(ratingFilter, 10);
        if (!isNaN(targetStars)) {
          matchesRating = Math.floor(rev.rating) === targetStars;
        }
      }

      return matchesSearch && matchesStatus && matchesRating;
    });
  }, [reviews, searchQuery, statusFilter, ratingFilter]);

  // Limit Slice
  const displayedReviews = useMemo(() => {
    if (showAll) return filteredReviews;
    return filteredReviews.slice(0, limit);
  }, [filteredReviews, showAll, limit]);

  // Toggle approval status directly from table
  const handleToggleStatus = (id, e) => {
    if (e) e.stopPropagation();
    const review = reviews.find(r => r.id === id);
    if (!review) return;
    const nextStatus = review.status === 'Approved' ? 'Pending' : 'Approved';

    setReviews(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, status: nextStatus };
      }
      return r;
    }));

    setToast({
      title: 'Review Status Updated',
      message: `${review.customer}'s review is now marked as ${nextStatus}.`
    });
  };

  // Open Edit Modal
  const handleOpenEdit = (review, e) => {
    if (e) e.stopPropagation();
    setSelectedReview(review);
    setEditFormData({
      rating: review.rating,
      status: review.status,
      text: review.text,
      reply: review.reply || ''
    });
    setIsEditModalOpen(true);
  };

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editFormData.text.trim()) {
      alert('Review text cannot be empty.');
      return;
    }

    setReviews(prev => prev.map(r => {
      if (r.id === selectedReview.id) {
        return {
          ...r,
          rating: editFormData.rating,
          status: editFormData.status,
          text: editFormData.text.trim(),
          reply: editFormData.reply.trim()
        };
      }
      return r;
    }));

    setIsEditModalOpen(false);

    setToast({
      title: 'Review Updated',
      message: `Moderation changes and response saved for ${selectedReview.customer}.`
    });
  };

  // Open Delete Confirmation
  const handleOpenDelete = (review, e) => {
    if (e) e.stopPropagation();
    setSelectedReview(review);
    setIsDeleteConfirmOpen(true);
  };

  // Execute Deletion
  const handleDeleteExecute = () => {
    if (!selectedReview) return;
    setReviews(prev => prev.filter(r => r.id !== selectedReview.id));
    setIsDeleteConfirmOpen(false);

    setToast({
      title: 'Review Deleted',
      message: `Review by ${selectedReview.customer} has been removed.`
    });
  };

  // Open View Details
  const handleOpenView = (review, e) => {
    if (e) e.stopPropagation();
    setSelectedReview(review);
    setIsViewModalOpen(true);
  };

  // Star Ratings Render Helper
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<StarIconSolid key={i} className="w-4 h-4 text-[#FF9E00]" />);
      } else {
        stars.push(<StarIconSolid key={i} className="w-4 h-4 text-slate-200" />);
      }
    }
    return <div className="flex items-center gap-0.5">{stars}</div>;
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
              <span className="text-2xl select-none leading-none">💬</span>
            </div>
            <div>
              <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                Reviews
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-0.5">
                Manage customer reviews and ratings
              </p>
            </div>
          </div>

          {/* Search Bar, Rating Dropdown, and Status Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64 min-w-[210px]">
              <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                <MagnifyingGlassIcon className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] focus:ring-4 focus:ring-[#FF4C00]/5 transition-all shadow-xs font-semibold placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Ratings Filter Dropdown */}
            <div className="relative min-w-[130px] flex-shrink-0">
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Ratings">All Ratings</option>
                <option value="5 Stars">5 Stars</option>
                <option value="4 Stars">4 Stars</option>
                <option value="3 Stars">3 Stars</option>
                <option value="2 Stars">2 Stars</option>
                <option value="1 Star">1 Star</option>
              </select>
            </div>

            {/* Status Filter Dropdown */}
            <div className="relative min-w-[130px] flex-shrink-0">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Status">All Status</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

          </div>
        </div>

        {/* ── Main Reviews Data Table Card (Matches Screenshot Line-by-Line) ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">CUSTOMER</th>
                  <th className="py-4 px-3 font-black">ORDER ID</th>
                  <th className="py-4 px-3 font-black">PRODUCT</th>
                  <th className="py-4 px-3 font-black">RATING</th>
                  <th className="py-4 px-3 font-black">REVIEW</th>
                  <th className="py-4 px-3 font-black">DATE</th>
                  <th className="py-4 px-3 font-black">STATUS</th>
                  <th className="py-4 px-3 font-black text-center">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedReviews.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No customer reviews found matching your search.
                    </td>
                  </tr>
                ) : (
                  displayedReviews.map((rev) => {
                    const dateParts = (rev.date || '').split(' ');
                    // e.g. "12 May 2025 10:30 AM" -> day: 12, month: May, year: 2025, time: 10:30 AM
                    const prodWords = (rev.product || '').split(' ');

                    return (
                      <tr 
                        key={rev.id}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* CUSTOMER (Avatar + Name + Email) */}
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 min-w-10 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform select-none">
                              <img
                                src={rev.customerAvatar}
                                alt={rev.customer}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = '/images/Reviews/user_1.png';
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <span className="text-[13px] font-black text-slate-900 block whitespace-nowrap">
                                {rev.customer}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-400 block mt-0.5 whitespace-nowrap">
                                {rev.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* ORDER ID */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-500 whitespace-nowrap">
                          {rev.orderId}
                        </td>

                        {/* PRODUCT IMAGE (Horizontal rounded thumbnail) */}
                        <td className="py-4 px-3">
                          <div className="w-18 h-12 rounded-xl overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 select-none">
                            <img
                              src={rev.productImage}
                              alt={rev.product}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </td>

                        {/* RATING & TITLE (Multi-line Title + Stars matching screenshot) */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <div className="leading-tight">
                            <span className="text-xs font-black text-slate-800 block">
                              {prodWords.slice(0, 1).join(' ')}
                            </span>
                            {prodWords.length > 1 && (
                              <span className="text-xs font-black text-slate-800 block">
                                {prodWords.slice(1).join(' ')}
                              </span>
                            )}
                            <div className="mt-1">
                              {renderStars(rev.rating)}
                            </div>
                          </div>
                        </td>

                        {/* REVIEW SNIPPET */}
                        <td className="py-4 px-3 text-xs font-semibold text-slate-600 max-w-[220px]">
                          <p className="truncate" title={rev.text}>
                            {rev.text}
                          </p>
                        </td>

                        {/* DATE (Multi-line layout matching screenshot) */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 leading-tight whitespace-nowrap">
                          {dateParts.length >= 4 ? (
                            <div>
                              <span>{dateParts[0]}</span>
                              <span className="block">{dateParts[1]}</span>
                              <span className="block">{dateParts[2]}</span>
                              <span className="block">{dateParts.slice(3).join(' ')}</span>
                            </div>
                          ) : (
                            <span>{rev.date}</span>
                          )}
                        </td>

                        {/* STATUS BADGE */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={(e) => handleToggleStatus(rev.id, e)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-black tracking-wide transition-all cursor-pointer ${
                              rev.status === 'Approved'
                                ? 'bg-[#EBFDF2] text-[#16A34A] hover:bg-emerald-100'
                                : 'bg-[#FFF7ED] text-[#EA580C] hover:bg-orange-100'
                            }`}
                            title="Click to toggle moderation status"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              rev.status === 'Approved' ? 'bg-[#16A34A]' : 'bg-[#EA580C]'
                            }`} />
                            <span>{rev.status}</span>
                          </button>
                        </td>

                        {/* ACTION (Eye, Pencil, Trash buttons in light rounded boxes) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Button */}
                            <button
                              onClick={(e) => handleOpenView(rev, e)}
                              title="View Full Customer Review"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <EyeIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Edit / Moderate Button */}
                            <button
                              onClick={(e) => handleOpenEdit(rev, e)}
                              title="Edit Review / Add Response"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 border border-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <PencilIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Delete Button */}
                            <button
                              onClick={(e) => handleOpenDelete(rev, e)}
                              title="Delete Review"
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
                Showing <strong className="text-slate-800">{displayedReviews.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredReviews.length}</strong> customer reviews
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

            {/* Toggle View All Button (Matching Inventory Page Pattern) */}
            {filteredReviews.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 4 Reviews <' : 'View All Reviews >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: View Review Details ── */}
      {isViewModalOpen && selectedReview && (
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
              <ChatBubbleLeftRightIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Customer Review Details</span>
            </div>

            {/* Customer & Product Card */}
            <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 mb-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedReview.customerAvatar}
                    alt={selectedReview.customer}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-sm font-black text-slate-900 leading-tight">{selectedReview.customer}</h3>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">{selectedReview.email}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                  selectedReview.status === 'Approved' ? 'bg-[#EBFDF2] text-[#16A34A]' : 'bg-[#FFF7ED] text-[#EA580C]'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    selectedReview.status === 'Approved' ? 'bg-[#16A34A]' : 'bg-[#EA580C]'
                  }`} />
                  <span>{selectedReview.status}</span>
                </span>
              </div>

              {/* Order & Product */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-200/60">
                <img
                  src={selectedReview.productImage}
                  alt={selectedReview.product}
                  className="w-12 h-10 rounded-xl object-cover border border-slate-200"
                />
                <div className="flex-1 min-w-0 text-xs">
                  <span className="font-black text-slate-800 block truncate">{selectedReview.product}</span>
                  <span className="text-[11px] font-bold text-slate-400">Order: {selectedReview.orderId} • {selectedReview.date}</span>
                </div>
              </div>
            </div>

            {/* Star Rating & Quote */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase text-slate-400 tracking-wider">Customer Rating</span>
                <div className="flex items-center gap-1.5">
                  {renderStars(selectedReview.rating)}
                  <span className="text-xs font-black text-slate-800">({selectedReview.rating}.0)</span>
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-700 leading-relaxed italic bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                "{selectedReview.text}"
              </p>
            </div>

            {/* Official Response */}
            {selectedReview.reply && (
              <div className="bg-orange-50/30 border border-orange-100 rounded-2xl p-4 mb-5">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#FF4C00] block mb-1">
                  Official Kitchen Response
                </span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  "{selectedReview.reply}"
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  handleToggleStatus(selectedReview.id);
                  setIsViewModalOpen(false);
                }}
                className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                  selectedReview.status === 'Approved'
                    ? 'border border-orange-200 text-[#EA580C] hover:bg-orange-50'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                }`}
              >
                {selectedReview.status === 'Approved' ? 'Mark as Pending' : 'Approve Review'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleOpenEdit(selectedReview);
                }}
                className="px-5 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <PencilIcon className="w-3.5 h-3.5" />
                <span>Edit / Reply</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL: Edit / Moderate Review ── */}
      {isEditModalOpen && selectedReview && (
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
              <span>Moderate Review: {selectedReview.orderId}</span>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              
              {/* Rating Selector */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                  Rating Stars
                </label>
                <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setEditFormData({ ...editFormData, rating: star })}
                      className="cursor-pointer focus:outline-none"
                    >
                      <StarIconSolid className={`w-6 h-6 transition-transform hover:scale-110 ${
                        star <= editFormData.rating ? 'text-[#FF9E00]' : 'text-slate-200'
                      }`} />
                    </button>
                  ))}
                  <span className="text-xs font-black text-slate-700 ml-2">
                    {editFormData.rating} out of 5 Stars
                  </span>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                  Moderation Status
                </label>
                <select
                  value={editFormData.status}
                  onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                >
                  <option value="Approved">Approved (Visible to customers)</option>
                  <option value="Pending">Pending (Under review)</option>
                </select>
              </div>

              {/* Review Text */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                  Customer Review Feedback
                </label>
                <textarea
                  rows="3"
                  value={editFormData.text}
                  onChange={(e) => setEditFormData({ ...editFormData, text: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                />
              </div>

              {/* Official Reply */}
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                  Official Kitchen Response
                </label>
                <textarea
                  rows="3"
                  placeholder="Write a response from the restaurant team..."
                  value={editFormData.reply}
                  onChange={(e) => setEditFormData({ ...editFormData, reply: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white resize-none"
                />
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
      {isDeleteConfirmOpen && selectedReview && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-sm shadow-2xl relative border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500 mx-auto mb-4">
              <TrashIcon className="w-6 h-6 stroke-[2]" />
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-1">Delete Review?</h3>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed mb-6">
              Are you sure you want to delete the review by <strong className="text-slate-800">{selectedReview.customer}</strong> for order <strong className="text-slate-800">{selectedReview.orderId}</strong>?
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

export default AdminReviewsPage;
