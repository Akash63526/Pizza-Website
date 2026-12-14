import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  PlusIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  CheckCircleIcon,
  CurrencyRupeeIcon,
  ArchiveBoxIcon,
  PhotoIcon,
  SparklesIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

// ─── Preset Library of Project Images ─────────────────────────────────────────
const MENU_LIBRARY_PRESETS = [
  { name: 'Margherita Pizza', path: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg', category: 'Pizza' },
  { name: 'Pepperoni Pizza', path: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg', category: 'Pizza' },
  { name: 'Cheese Burst Pizza', path: '/images/Crust/chesse_Burst.jpg', category: 'Pizza' },
  { name: 'Garlic Bread', path: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg', category: 'Sides' },
  { name: 'Coke (500ml)', path: '/images/Beverages/Coco_cola.jpg', category: 'Drinks' },
  { name: 'Farmhouse Supreme', path: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg', category: 'Pizza' },
  { name: 'Chicken Dominator', path: '/images/Signature_Non-Veg_Pizzas/Chicken_Dominator.jpg', category: 'Pizza' },
  { name: 'Cheese & Corn Delight', path: '/images/Signature_Veg_Pizzas/Cheese_n_Corn_Delight.jpg', category: 'Pizza' },
  { name: 'Peppy Paneer Pizza', path: '/images/Signature_Veg_Pizzas/Peppy_Paneer.jpg', category: 'Pizza' },
  { name: 'BBQ Chicken Supreme', path: '/images/Signature_Non-Veg_Pizzas/BBQ_Chicken_Supreme.jpg', category: 'Pizza' },
  { name: 'Meat Lovers Special', path: '/images/Signature_Non-Veg_Pizzas/Meat_Lovers_Special.jpg', category: 'Pizza' },
  { name: 'Garlic Breadsticks', path: '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg', category: 'Sides' },
  { name: 'Stuffed Garlic Bread', path: '/images/Garlic_Breads_and_Sides/Stuffed_Garlic_Bread.jpg', category: 'Sides' },
  { name: 'Chicken Wings', path: '/images/Garlic_Breads_and_Sides/Chicken_Wings.jpg', category: 'Sides' },
  { name: 'French Fries', path: '/images/Garlic_Breads_and_Sides/French_Fries.jpg', category: 'Sides' },
  { name: 'White Sauce Pasta', path: '/images/Pasta_and_Meltz/White_sauce_pasta.jpg', category: 'Pasta' },
  { name: 'Choco Lava Cake', path: '/images/Desserts/Choco_Lava_Cake.jpg', category: 'Desserts' },
  { name: 'Sprite', path: '/images/Beverages/Sprite.jpg', category: 'Drinks' },
  { name: 'Pepsi', path: '/images/Beverages/Pepsi.jpg', category: 'Drinks' },
  { name: 'Fanta', path: '/images/Beverages/Fanta.jpg', category: 'Drinks' },
  { name: 'Orange Juice', path: '/images/Beverages/Orange_Juice.jpg', category: 'Drinks' }
];

// ─── Default Seed Menu Items Matching The Screenshot Line-by-Line ─────────────
const INITIAL_MENU_ITEMS = [
  {
    id: 'MENU1001',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 249,
    stock: 50,
    status: 'Active',
    bestseller: false,
    createdOn: '10 May 2025',
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    description: 'Classic artisanal crust topped with house special San Marzano tomato sauce, fresh buffalo mozzarella, and fragrant basil.',
    sizes: { small: 249, medium: 399, large: 549 }
  },
  {
    id: 'MENU1002',
    name: 'Pepperoni Pizza',
    category: 'Pizza',
    price: 299,
    stock: 35,
    status: 'Active',
    bestseller: false,
    createdOn: '10 May 2025',
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    description: 'Crispy hand-stretched dough generously loaded with premium cured chicken pepperoni and melted mozzarella cheese.',
    sizes: { small: 299, medium: 449, large: 599 }
  },
  {
    id: 'MENU1003',
    name: 'Cheese Burst Pizza',
    category: 'Pizza',
    price: 329,
    stock: 20,
    status: 'Active',
    bestseller: false,
    createdOn: '09 May 2025',
    image: '/images/Crust/chesse_Burst.jpg',
    description: 'Double crusted pizza stuffed with molten liquid cheddar cheese and crowned with gooey herb-infused mozzarella.',
    sizes: { small: 329, medium: 499, large: 649 }
  },
  {
    id: 'MENU1004',
    name: 'Garlic Bread',
    category: 'Sides',
    price: 129,
    stock: 40,
    status: 'Active',
    bestseller: false,
    createdOn: '08 May 2025',
    image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
    description: 'Freshly baked warm baguette brushed with roasted garlic butter, rosemary, and smothered in cheddar cheese.',
    sizes: { regular: 129 }
  },
  {
    id: 'MENU1005',
    name: 'Coke (500ml)',
    category: 'Drinks',
    price: 60,
    stock: 100,
    status: 'Active',
    bestseller: false,
    createdOn: '08 May 2025',
    image: '/images/Beverages/Coco_cola.jpg',
    description: 'Ice-chilled refreshing Coca-Cola bottle (500ml) to complement your piping-hot pizza meal.',
    sizes: { regular: 60 }
  },
  {
    id: 'MENU1006',
    name: 'Farmhouse Supreme',
    category: 'Pizza',
    price: 279,
    stock: 45,
    status: 'Active',
    bestseller: true,
    createdOn: '08 May 2025',
    image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    description: 'Garden fresh capsicum, juicy tomatoes, sweet red onions, and tender sautéed mushrooms.',
    sizes: { small: 279, medium: 419, large: 569 }
  },
  {
    id: 'MENU1007',
    name: 'Chicken Dominator',
    category: 'Pizza',
    price: 399,
    stock: 30,
    status: 'Active',
    bestseller: true,
    createdOn: '07 May 2025',
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Dominator.jpg',
    description: 'Loaded with double chicken tikka, peri peri smoked chicken, chicken sausage, and rich marinara sauce.',
    sizes: { small: 399, medium: 529, large: 689 }
  },
  {
    id: 'MENU1008',
    name: 'Spicy Chicken Wings',
    category: 'Sides',
    price: 189,
    stock: 25,
    status: 'Active',
    bestseller: false,
    createdOn: '07 May 2025',
    image: '/images/Garlic_Breads_and_Sides/Chicken_Wings.jpg',
    description: 'Crispy oven baked chicken wings tossed in our signature smoky barbecue cayenne glaze (4 pcs).',
    sizes: { regular: 189 }
  },
  {
    id: 'MENU1009',
    name: 'Choco Lava Cake',
    category: 'Desserts',
    price: 109,
    stock: 50,
    status: 'Active',
    bestseller: true,
    createdOn: '06 May 2025',
    image: '/images/Desserts/Choco_Lava_Cake.jpg',
    description: 'Warm, decadent Belgian chocolate sponge cake with a luscious molten molten chocolate core.',
    sizes: { regular: 109 }
  },
  {
    id: 'MENU1010',
    name: 'Sprite (500ml)',
    category: 'Drinks',
    price: 60,
    stock: 80,
    status: 'Active',
    bestseller: false,
    createdOn: '06 May 2025',
    image: '/images/Beverages/Sprite.jpg',
    description: 'Crisp, refreshing lemon-lime sparkling beverage served chilled.',
    sizes: { regular: 60 }
  }
];

// Helper to format currency in Indian Rupees
const formatCurrency = (val) => {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
};

const AdminMenuPage = () => {
  // Local Database state persisting in LocalStorage with version check
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_menu_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed reading stored menu items', e);
    }
    return INITIAL_MENU_ITEMS;
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');

  // Limit & Pagination States
  const [limit, setLimit] = useState(5);
  const [showAll, setShowAll] = useState(false);

  // Modal Control States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  // Selected item for modal actions
  const [selectedItem, setSelectedItem] = useState(null);

  // Toast Notification State
  const [toast, setToast] = useState(null);

  // Add Item form state
  const [addFormData, setAddFormData] = useState({
    name: '',
    category: 'Pizza',
    price: '',
    stock: '',
    status: 'Active',
    bestseller: false,
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    imageTab: 'library', // 'library' | 'upload' | 'url'
    description: '',
    smallPrice: '',
    mediumPrice: '',
    largePrice: ''
  });

  // Edit Item form state
  const [editFormData, setEditFormData] = useState({
    name: '',
    category: 'Pizza',
    price: '',
    stock: '',
    status: 'Active',
    bestseller: false,
    image: '',
    imageTab: 'library',
    description: '',
    smallPrice: '',
    mediumPrice: '',
    largePrice: ''
  });

  // File upload input ref
  const addFileInputRef = useRef(null);
  const editFileInputRef = useRef(null);

  // Persist DB
  useEffect(() => {
    try {
      localStorage.setItem('slicesprint_menu_v3', JSON.stringify(menuItems));
    } catch (e) {
      console.error('Failed saving menu items to localStorage', e);
    }
  }, [menuItems]);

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
  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        (item.name || '').toLowerCase().includes(query) || 
        (item.category || '').toLowerCase().includes(query) || 
        (item.id || '').toLowerCase().includes(query);

      const matchesCategory = 
        categoryFilter === 'All Categories' || 
        item.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [menuItems, searchQuery, categoryFilter]);

  // Limit Slice for Display
  const displayedMenuItems = useMemo(() => {
    if (showAll) return filteredMenuItems;
    return filteredMenuItems.slice(0, limit);
  }, [filteredMenuItems, showAll, limit]);

  // Toggle bestseller star (Interactive 1-click toggler)
  const handleToggleBestseller = (id, e) => {
    if (e) e.stopPropagation();
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    const newState = !item.bestseller;

    setMenuItems(prev => prev.map(i => {
      if (i.id === id) {
        return { ...i, bestseller: newState };
      }
      return i;
    }));

    setToast({
      title: newState ? 'Added to Bestsellers' : 'Removed from Bestsellers',
      message: `${item.name} is ${newState ? 'now marked as a Bestseller' : 'no longer marked as Bestseller'}.`
    });
  };

  // Image Upload handler for Add modal
  const handleAddImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setAddFormData(prev => ({
          ...prev,
          image: uploadEvent.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Image Upload handler for Edit modal
  const handleEditImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setEditFormData(prev => ({
          ...prev,
          image: uploadEvent.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setAddFormData({
      name: '',
      category: 'Pizza',
      price: '249',
      stock: '50',
      status: 'Active',
      bestseller: false,
      image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
      imageTab: 'library',
      description: '',
      smallPrice: '249',
      mediumPrice: '399',
      largePrice: '549'
    });
    setIsAddModalOpen(true);
  };

  // Handle Add Item Submit
  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!addFormData.name.trim()) {
      alert('Please enter an item name.');
      return;
    }

    const nextIdNum = menuItems.length > 0 
      ? Math.max(...menuItems.map(m => parseInt((m.id || '').replace(/\D/g, '') || '1000', 10))) + 1
      : 1001;
    const newId = `MENU${nextIdNum}`;

    let itemBasePrice = parseFloat(addFormData.price) || 0;
    let sizePricingMap = {};

    if (addFormData.category === 'Pizza') {
      const sPrice = parseFloat(addFormData.smallPrice) || itemBasePrice || 249;
      const mPrice = parseFloat(addFormData.mediumPrice) || sPrice + 150;
      const lPrice = parseFloat(addFormData.largePrice) || sPrice + 300;
      sizePricingMap = { small: sPrice, medium: mPrice, large: lPrice };
      itemBasePrice = sPrice;
    } else {
      itemBasePrice = parseFloat(addFormData.price) || 99;
      sizePricingMap = { regular: itemBasePrice };
    }

    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')} ${today.toLocaleString('en-US', { month: 'short' })} ${today.getFullYear()}`;

    const newItem = {
      id: newId,
      name: addFormData.name.trim(),
      category: addFormData.category,
      price: itemBasePrice,
      stock: parseInt(addFormData.stock, 10) || 50,
      status: addFormData.status,
      bestseller: Boolean(addFormData.bestseller),
      createdOn: formattedDate,
      image: addFormData.image || '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
      description: addFormData.description.trim() || 'Delicious fresh pizza made with premium toppings and dough.',
      sizes: sizePricingMap
    };

    setMenuItems(prev => [newItem, ...prev]);
    setIsAddModalOpen(false);

    setToast({
      title: 'Item Created Successfully',
      message: `${newItem.name} has been added to the active menu catalog.`
    });
  };

  // Open Edit Modal
  const handleOpenEdit = (item, e) => {
    if (e) e.stopPropagation();
    setSelectedItem(item);
    setEditFormData({
      name: item.name,
      category: item.category,
      price: item.price || '',
      stock: item.stock || '',
      status: item.status || 'Active',
      bestseller: Boolean(item.bestseller),
      image: item.image || '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
      imageTab: 'library',
      description: item.description || '',
      smallPrice: item.sizes?.small || item.price || '',
      mediumPrice: item.sizes?.medium || '',
      largePrice: item.sizes?.large || ''
    });
    setIsEditModalOpen(true);
  };

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editFormData.name.trim()) {
      alert('Please enter an item name.');
      return;
    }

    setMenuItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        let sizePricingMap = {};
        let itemBasePrice = 0;

        if (editFormData.category === 'Pizza') {
          const sPrice = parseFloat(editFormData.smallPrice) || parseFloat(editFormData.price) || 249;
          const mPrice = parseFloat(editFormData.mediumPrice) || sPrice + 150;
          const lPrice = parseFloat(editFormData.largePrice) || sPrice + 300;
          sizePricingMap = { small: sPrice, medium: mPrice, large: lPrice };
          itemBasePrice = sPrice;
        } else {
          itemBasePrice = parseFloat(editFormData.price) || 99;
          sizePricingMap = { regular: itemBasePrice };
        }

        return {
          ...item,
          name: editFormData.name.trim(),
          category: editFormData.category,
          price: itemBasePrice,
          stock: parseInt(editFormData.stock, 10) || 0,
          status: editFormData.status,
          bestseller: Boolean(editFormData.bestseller),
          image: editFormData.image || item.image,
          description: editFormData.description.trim(),
          sizes: sizePricingMap
        };
      }
      return item;
    }));

    setIsEditModalOpen(false);

    setToast({
      title: 'Item Updated',
      message: `${editFormData.name}'s menu details have been updated.`
    });
  };

  // Open Delete Confirmation
  const handleOpenDelete = (item, e) => {
    if (e) e.stopPropagation();
    setSelectedItem(item);
    setIsDeleteConfirmOpen(true);
  };

  // Execute Deletion
  const handleDeleteExecute = () => {
    if (!selectedItem) return;
    setMenuItems(prev => prev.filter(i => i.id !== selectedItem.id));
    setIsDeleteConfirmOpen(false);

    setToast({
      title: 'Item Removed',
      message: `${selectedItem.name} has been removed from the menu.`
    });
  };

  // Open View Details Modal
  const handleOpenView = (item, e) => {
    if (e) e.stopPropagation();
    setSelectedItem(item);
    setIsViewModalOpen(true);
  };

  // Auto-match image helper for add/edit modal
  const autoMatchImage = (name, setForm) => {
    const cleanName = (name || '').toLowerCase();
    const match = MENU_LIBRARY_PRESETS.find(preset => 
      cleanName.includes(preset.name.toLowerCase()) || 
      preset.name.toLowerCase().includes(cleanName)
    );
    if (match) {
      setForm(prev => ({ ...prev, image: match.path }));
    }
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
            className="text-slate-400 hover:text-slate-700 ml-2 p-1 rounded-lg hover:bg-slate-50 transition-colors"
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
              <span className="text-2xl select-none leading-none">🍕</span>
            </div>
            <div>
              <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                Menu Management
              </h1>
              <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-0.5">
                Manage pizzas, sides, drinks and other menu items
              </p>
            </div>
          </div>

          {/* Search Bar, Category Dropdown, and Add Item Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64 min-w-[210px]">
              <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                <MagnifyingGlassIcon className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] focus:ring-4 focus:ring-[#FF4C00]/5 transition-all shadow-xs font-semibold placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {/* Category Dropdown */}
            <div className="relative min-w-[145px] flex-shrink-0">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-white text-xs sm:text-sm font-bold pl-4 pr-10 py-2.5 rounded-2xl border border-slate-200/90 focus:outline-none focus:border-[#FF4C00] transition-all cursor-pointer shadow-xs appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_1rem_center] bg-no-repeat text-slate-700"
              >
                <option value="All Categories">All Categories</option>
                <option value="Pizza">Pizza</option>
                <option value="Sides">Sides</option>
                <option value="Drinks">Drinks</option>
                <option value="Desserts">Desserts</option>
                <option value="Pasta">Pasta</option>
              </select>
            </div>

            {/* Add New Item Button */}
            <button 
              onClick={handleOpenAdd}
              className="bg-[#FF4C00] hover:bg-[#e64400] text-white font-black text-xs sm:text-sm px-6 py-2.5 rounded-2xl shadow-md shadow-orange-500/15 transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <PlusIcon className="h-4.5 w-4.5 stroke-[2.5]" />
              <span>Add New Item</span>
            </button>

          </div>
        </div>

        {/* ── Main Menu Data Table Card (Matches Screenshot Line-by-Line) ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3 font-black">IMAGE</th>
                  <th className="py-4 px-3 font-black">ITEM NAME</th>
                  <th className="py-4 px-3 font-black">CATEGORY</th>
                  <th className="py-4 px-3 font-black">PRICE</th>
                  <th className="py-4 px-3 font-black text-center">STOCK</th>
                  <th className="py-4 px-3 font-black">STATUS</th>
                  <th className="py-4 px-3 font-black text-center">BESTSELLER</th>
                  <th className="py-4 px-3 font-black">CREATED ON</th>
                  <th className="py-4 px-3 font-black text-center">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedMenuItems.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-14 text-slate-400 text-sm font-bold">
                      No menu items found matching your filters.
                    </td>
                  </tr>
                ) : (
                  displayedMenuItems.map((item) => {
                    return (
                      <tr 
                        key={item.id}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* IMAGE (Round circular avatar matching screenshot) */}
                        <td className="py-4 px-3">
                          <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform select-none">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                              }}
                              className="w-full h-full object-cover" 
                            />
                          </div>
                        </td>

                        {/* ITEM NAME */}
                        <td className="py-4 px-3">
                          <span className="text-[13.5px] font-black text-slate-900 block leading-tight">
                            {item.name}
                          </span>
                        </td>

                        {/* CATEGORY (Subtle grey text) */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-400 whitespace-nowrap">
                          {item.category}
                        </td>

                        {/* PRICE (₹ bold black) */}
                        <td className="py-4 px-3 text-sm font-black text-slate-900 whitespace-nowrap">
                          {formatCurrency(item.price)}
                        </td>

                        {/* STOCK */}
                        <td className="py-4 px-3 text-center">
                          <span className="text-sm font-black text-slate-900">
                            {item.stock}
                          </span>
                        </td>

                        {/* STATUS (● Active / ● Inactive) */}
                        <td className="py-4 px-3 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-black tracking-wide ${
                            item.status === 'Active'
                              ? 'bg-[#EBFDF2] text-[#16A34A]'
                              : 'bg-red-50 text-red-600'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              item.status === 'Active' ? 'bg-[#16A34A]' : 'bg-red-500'
                            }`} />
                            <span>{item.status}</span>
                          </span>
                        </td>

                        {/* BESTSELLER (Interactive Star Button) */}
                        <td className="py-4 px-3 text-center">
                          <button
                            onClick={(e) => handleToggleBestseller(item.id, e)}
                            className="p-1 rounded-lg hover:bg-slate-100 text-slate-300 hover:text-orange-500 transition-all focus:outline-none cursor-pointer"
                            title={item.bestseller ? "Remove from Bestseller" : "Mark as Bestseller"}
                          >
                            {item.bestseller ? (
                              <StarIconSolid className="w-5 h-5 text-[#FF9E00]" />
                            ) : (
                              <span className="text-xl font-light text-slate-300 hover:text-slate-500 select-none block leading-none">☆</span>
                            )}
                          </button>
                        </td>

                        {/* CREATED ON */}
                        <td className="py-4 px-3 text-xs font-bold text-slate-700 whitespace-nowrap">
                          {item.createdOn}
                        </td>

                        {/* ACTION (Eye, Pencil, Trash buttons in rounded circles) */}
                        <td className="py-4 px-3 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Button */}
                            <button
                              onClick={(e) => handleOpenView(item, e)}
                              title="View Menu Item Details"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <EyeIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Edit Button */}
                            <button
                              onClick={(e) => handleOpenEdit(item, e)}
                              title="Edit Menu Item"
                              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 border border-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                            >
                              <PencilIcon className="w-4 h-4 stroke-[2]" />
                            </button>
                            {/* Delete Button */}
                            <button
                              onClick={(e) => handleOpenDelete(item, e)}
                              title="Delete Menu Item"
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
                Showing <strong className="text-slate-800">{displayedMenuItems.length}</strong> of{' '}
                <strong className="text-slate-800">{filteredMenuItems.length}</strong> menu items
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
            {filteredMenuItems.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show 5 Menu Items <' : 'View All Menu Items >'}</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ── MODAL: Add New Menu Item ── */}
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
              <span>Add New Menu Item</span>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Item Name */}
                <div className="col-span-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-wide">
                      Item Name *
                    </label>
                    <button
                      type="button"
                      onClick={() => autoMatchImage(addFormData.name, setAddFormData)}
                      className="text-[11px] font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
                    >
                      <SparklesIcon className="w-3.5 h-3.5" />
                      <span>Auto-match Image</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Margherita Pizza, Cheesy Garlic Bread"
                    value={addFormData.name}
                    onChange={(e) => setAddFormData({ ...addFormData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Category
                  </label>
                  <select
                    value={addFormData.category}
                    onChange={(e) => setAddFormData({ ...addFormData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option value="Pizza">Pizza</option>
                    <option value="Sides">Sides</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Pasta">Pasta</option>
                  </select>
                </div>

                {/* Stock Level */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Stock Level *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder="50"
                    value={addFormData.stock}
                    onChange={(e) => setAddFormData({ ...addFormData, stock: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Pricing: S/M/L for Pizza or Single Price for others */}
                {addFormData.category === 'Pizza' ? (
                  <div className="col-span-2 border border-slate-200/80 p-4 rounded-2xl bg-slate-50/50 space-y-2">
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">
                      Pizza Size Pricing (₹)
                    </span>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Small (S) *</label>
                        <input
                          type="number"
                          required
                          placeholder="249"
                          value={addFormData.smallPrice}
                          onChange={(e) => setAddFormData({ ...addFormData, smallPrice: e.target.value, price: e.target.value })}
                          className="w-full bg-white text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:border-orange-500 outline-none font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Medium (M)</label>
                        <input
                          type="number"
                          placeholder="399"
                          value={addFormData.mediumPrice}
                          onChange={(e) => setAddFormData({ ...addFormData, mediumPrice: e.target.value })}
                          className="w-full bg-white text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:border-orange-500 outline-none font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Large (L)</label>
                        <input
                          type="number"
                          placeholder="549"
                          value={addFormData.largePrice}
                          onChange={(e) => setAddFormData({ ...addFormData, largePrice: e.target.value })}
                          className="w-full bg-white text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:border-orange-500 outline-none font-bold"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="col-span-2">
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g. 129"
                      value={addFormData.price}
                      onChange={(e) => setAddFormData({ ...addFormData, price: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                    />
                  </div>
                )}

                {/* Status */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <select
                    value={addFormData.status}
                    onChange={(e) => setAddFormData({ ...addFormData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                {/* Bestseller Toggle */}
                <div className="flex items-center justify-between px-4 py-3 border border-slate-200 rounded-2xl bg-slate-50">
                  <div>
                    <span className="text-xs font-black text-slate-700 block">Bestseller</span>
                    <span className="text-[10px] font-medium text-slate-400">Highlight with gold star</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAddFormData({ ...addFormData, bestseller: !addFormData.bestseller })}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
                      addFormData.bestseller ? 'bg-[#FF4C00]' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                      addFormData.bestseller ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* Image Selection Section */}
                <div className="col-span-2 border border-slate-200/90 rounded-2xl p-4 bg-slate-50/40">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                      <PhotoIcon className="w-4 h-4 text-[#FF4C00]" />
                      <span>Item Photo</span>
                    </label>

                    {/* Image Source Tab Chooser */}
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
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center flex-shrink-0">
                      <img
                        src={addFormData.image || '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg'}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Selected Asset</span>
                      <p className="text-xs font-black text-slate-700 truncate">{addFormData.image}</p>
                    </div>
                  </div>

                  {/* Tab 1: Library Grid */}
                  {addFormData.imageTab === 'library' && (
                    <div className="max-h-40 overflow-y-auto grid grid-cols-4 sm:grid-cols-6 gap-2 p-1 border border-slate-200/60 rounded-xl bg-white">
                      {MENU_LIBRARY_PRESETS.map((preset) => (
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
                            className="w-10 h-10 rounded-lg object-cover"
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
                        className="w-full py-4 border-2 border-dashed border-orange-200 rounded-xl bg-orange-50/20 hover:bg-orange-50/40 transition-colors flex flex-col items-center justify-center gap-1.5 cursor-pointer text-[#FF4C00]"
                      >
                        <PhotoIcon className="w-6 h-6 stroke-[1.5]" />
                        <span className="text-xs font-black">Choose image from your computer</span>
                        <span className="text-[10px] text-slate-400 font-semibold">PNG, JPG, WebP up to 5MB</span>
                      </button>
                    </div>
                  )}

                  {/* Tab 3: Custom URL */}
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
                    Item Description
                  </label>
                  <textarea
                    rows="2.5"
                    placeholder="Describe crust, toppings, ingredients, and flavor profile..."
                    value={addFormData.description}
                    onChange={(e) => setAddFormData({ ...addFormData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all resize-none"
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
                  Confirm & Add Item
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ── MODAL: Edit Menu Item ── */}
      {isEditModalOpen && selectedItem && (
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
              <span>Edit Menu Item: {selectedItem.id}</span>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                
                {/* Item Name */}
                <div className="col-span-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-wide">
                      Item Name *
                    </label>
                    <button
                      type="button"
                      onClick={() => autoMatchImage(editFormData.name, setEditFormData)}
                      className="text-[11px] font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
                    >
                      <SparklesIcon className="w-3.5 h-3.5" />
                      <span>Auto-match Image</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Category
                  </label>
                  <select
                    value={editFormData.category}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option value="Pizza">Pizza</option>
                    <option value="Sides">Sides</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Pasta">Pasta</option>
                  </select>
                </div>

                {/* Stock Level */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Stock Level *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={editFormData.stock}
                    onChange={(e) => setEditFormData({ ...editFormData, stock: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Pricing: S/M/L for Pizza or Single Price for others */}
                {editFormData.category === 'Pizza' ? (
                  <div className="col-span-2 border border-slate-200/80 p-4 rounded-2xl bg-slate-50/50 space-y-2">
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">
                      Pizza Size Pricing (₹)
                    </span>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Small (S) *</label>
                        <input
                          type="number"
                          required
                          value={editFormData.smallPrice}
                          onChange={(e) => setEditFormData({ ...editFormData, smallPrice: e.target.value, price: e.target.value })}
                          className="w-full bg-white text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:border-orange-500 outline-none font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Medium (M)</label>
                        <input
                          type="number"
                          value={editFormData.mediumPrice}
                          onChange={(e) => setEditFormData({ ...editFormData, mediumPrice: e.target.value })}
                          className="w-full bg-white text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:border-orange-500 outline-none font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1">Large (L)</label>
                        <input
                          type="number"
                          value={editFormData.largePrice}
                          onChange={(e) => setEditFormData({ ...editFormData, largePrice: e.target.value })}
                          className="w-full bg-white text-xs px-3 py-2.5 border border-slate-200 rounded-xl focus:border-orange-500 outline-none font-bold"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="col-span-2">
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={editFormData.price}
                      onChange={(e) => setEditFormData({ ...editFormData, price: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                    />
                  </div>
                )}

                {/* Status */}
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Status
                  </label>
                  <select
                    value={editFormData.status}
                    onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                {/* Bestseller Toggle */}
                <div className="flex items-center justify-between px-4 py-3 border border-slate-200 rounded-2xl bg-slate-50">
                  <div>
                    <span className="text-xs font-black text-slate-700 block">Bestseller</span>
                    <span className="text-[10px] font-medium text-slate-400">Highlight with gold star</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditFormData({ ...editFormData, bestseller: !editFormData.bestseller })}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
                      editFormData.bestseller ? 'bg-[#FF4C00]' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                      editFormData.bestseller ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* Image Selection Section */}
                <div className="col-span-2 border border-slate-200/90 rounded-2xl p-4 bg-slate-50/40">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
                      <PhotoIcon className="w-4 h-4 text-[#FF4C00]" />
                      <span>Item Photo</span>
                    </label>

                    {/* Image Source Tab Chooser */}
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
                      <button
                        type="button"
                        onClick={() => setEditFormData({ ...editFormData, imageTab: 'url' })}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          editFormData.imageTab === 'url'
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
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center flex-shrink-0">
                      <img
                        src={editFormData.image || '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg'}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Selected Asset</span>
                      <p className="text-xs font-black text-slate-700 truncate">{editFormData.image}</p>
                    </div>
                  </div>

                  {/* Tab 1: Library Grid */}
                  {editFormData.imageTab === 'library' && (
                    <div className="max-h-40 overflow-y-auto grid grid-cols-4 sm:grid-cols-6 gap-2 p-1 border border-slate-200/60 rounded-xl bg-white">
                      {MENU_LIBRARY_PRESETS.map((preset) => (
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
                            className="w-10 h-10 rounded-lg object-cover"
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
                        className="w-full py-4 border-2 border-dashed border-orange-200 rounded-xl bg-orange-50/20 hover:bg-orange-50/40 transition-colors flex flex-col items-center justify-center gap-1.5 cursor-pointer text-[#FF4C00]"
                      >
                        <PhotoIcon className="w-6 h-6 stroke-[1.5]" />
                        <span className="text-xs font-black">Choose image from your computer</span>
                        <span className="text-[10px] text-slate-400 font-semibold">PNG, JPG, WebP up to 5MB</span>
                      </button>
                    </div>
                  )}

                  {/* Tab 3: Custom URL */}
                  {editFormData.imageTab === 'url' && (
                    <div className="bg-white p-3 border border-slate-200/80 rounded-xl">
                      <input
                        type="text"
                        placeholder="e.g. /images/Signature_Veg_Pizzas/Margherita_Classic.jpg"
                        value={editFormData.image}
                        onChange={(e) => setEditFormData({ ...editFormData, image: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-orange-500"
                      />
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Item Description
                  </label>
                  <textarea
                    rows="2.5"
                    value={editFormData.description}
                    onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all resize-none"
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
      {isViewModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsViewModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Profile Avatar & Hero */}
            <div className="flex flex-col items-center text-center pb-5 border-b border-slate-100">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-200/80 shadow-md bg-slate-50 mb-3 select-none flex items-center justify-center">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-slate-900">{selectedItem.name}</h3>
                {selectedItem.bestseller && (
                  <StarIconSolid className="w-5 h-5 text-[#FF9E00]" title="Bestseller" />
                )}
              </div>
              
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{selectedItem.id}</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">{selectedItem.category}</span>
                <span className="text-slate-300">•</span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black ${
                  selectedItem.status === 'Active' ? 'bg-[#EBFDF2] text-[#16A34A]' : 'bg-red-50 text-red-600'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    selectedItem.status === 'Active' ? 'bg-[#16A34A]' : 'bg-red-500'
                  }`} />
                  <span>{selectedItem.status}</span>
                </span>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3.5 my-5">
              <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 text-center">
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-1">Price</span>
                <span className="text-2xl font-black text-slate-900">{formatCurrency(selectedItem.price)}</span>
              </div>
              <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 text-center">
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-1">Stock In Kitchen</span>
                <span className="text-2xl font-black text-slate-900">{selectedItem.stock}</span>
              </div>
            </div>

            {/* Size Breakdown (if Pizza) */}
            {selectedItem.sizes && Object.keys(selectedItem.sizes).length > 1 && (
              <div className="mb-5 bg-orange-50/40 border border-orange-100 rounded-2xl p-4">
                <span className="text-[11px] font-black text-orange-600 uppercase tracking-wider block mb-2">
                  Available Size Variations
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {selectedItem.sizes.small && (
                    <div className="bg-white p-2.5 rounded-xl border border-orange-100/70 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Regular (S)</span>
                      <span className="text-sm font-black text-slate-800">{formatCurrency(selectedItem.sizes.small)}</span>
                    </div>
                  )}
                  {selectedItem.sizes.medium && (
                    <div className="bg-white p-2.5 rounded-xl border border-orange-100/70 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Medium (M)</span>
                      <span className="text-sm font-black text-slate-800">{formatCurrency(selectedItem.sizes.medium)}</span>
                    </div>
                  )}
                  {selectedItem.sizes.large && (
                    <div className="bg-white p-2.5 rounded-xl border border-orange-100/70 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Large (L)</span>
                      <span className="text-sm font-black text-slate-800">{formatCurrency(selectedItem.sizes.large)}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-4 text-left">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-1">Description</span>
              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                {selectedItem.description || 'No description provided.'}
              </p>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-400">Created on {selectedItem.createdOn}</span>
              <button
                type="button"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleOpenEdit(selectedItem);
                }}
                className="px-5 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <PencilIcon className="w-3.5 h-3.5" />
                <span>Edit Item</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ── MODAL: Delete Confirmation ── */}
      {isDeleteConfirmOpen && selectedItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-sm shadow-2xl relative border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500 mx-auto mb-4">
              <TrashIcon className="w-6 h-6 stroke-[2]" />
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-1">Delete Menu Item?</h3>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed mb-6">
              Are you sure you want to delete <strong className="text-slate-800">{selectedItem.name}</strong> ({selectedItem.id}) from the active menu? This action cannot be undone.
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

export default AdminMenuPage;
