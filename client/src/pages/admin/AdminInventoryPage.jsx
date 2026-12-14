import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  PencilIcon, 
  PlusIcon, 
  TrashIcon,
  EnvelopeIcon, 
  CheckCircleIcon, 
  ArrowPathIcon,
  XMarkIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  FunnelIcon,
  ChevronDownIcon,
  ArrowTrendingUpIcon,
  BellAlertIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import { inventoryApi } from '../../api/inventoryApi';
import { connectSocket, getSocket } from '../../services/socketService';

// ─── Exhaustive Ingredient Project Images ─────────────────────────────────────
const INGREDIENT_IMAGES = {
  // Pizza Base / Crust
  'classic hand tossed': '/images/Crust/Classic_Hand_Tossed.jpg',
  'pan pizza': '/images/Crust/Pan_Pizza.jpg',
  'stuffed crust': '/images/Crust/Stuffed_Crust.jpg',
  'wheat thin crust': '/images/Crust/Wheat_Thin_Crust.jpg',
  'cheese burst': '/images/Crust/chesse_Burst.jpg',
  'standard pizza base': '/images/Crust/Classic_Hand_Tossed.jpg',
  'thin crust': '/images/Crust/Wheat_Thin_Crust.jpg',
  'regular crust': '/images/Crust/Classic_Hand_Tossed.jpg',
  'pan crust': '/images/Crust/Pan_Pizza.jpg',
  'gluten free crust': '/images/Crust/Wheat_Thin_Crust.jpg',

  // Sauce
  'tomato basil': '/images/Sauce/Tomato_Basil.jpg',
  'tomato basil sauce': '/images/Sauce/Tomato_Basil.jpg',
  'alfredo sauce': '/images/Sauce/Alfredo_Sauce.jpg',
  'bbq sauce': '/images/Sauce/BBQ_Sauce.jpg',
  'pesto sauce': '/images/Sauce/Pesto_Sauce.jpg',
  'spicy arrabbiata': '/images/Sauce/Spicy_Arrabbiata.jpg',
  'standard pizza sauce': '/images/Sauce/Tomato_Basil.jpg',
  'pizza sauce': '/images/Sauce/Tomato_Basil.jpg',

  // Cheese
  'mozzarella': '/images/Cheese/Mozzarella.jpg',
  'mozzarella cheese': '/images/Cheese/Mozzarella.jpg',
  'cheddar': '/images/Cheese/Cheddar.jpg',
  'cheddar cheese': '/images/Cheese/Cheddar.jpg',
  'parmesan': '/images/Cheese/parmesan_cheese_1.jpg',
  'extra cheese': '/images/Cheese/extra_cheese.jpg',
  'vegan cheese': '/images/Cheese/Vegan.jpg',
  'standard pizza cheese': '/images/Cheese/Mozzarella.jpg',

  // Veggies
  'paneer cubes': '/images/Veg Toppings/Paneer_Cubes.jpg',
  'paneer': '/images/Veg Toppings/Paneer_Cubes.jpg',
  'capsicum': '/images/Veg Toppings/Capsicum.jpg',
  'bell peppers': '/images/Veg Toppings/Capsicum.jpg',
  'onion': '/images/Veg Toppings/Onion.jpg',
  'mushroom': '/images/Veg Toppings/Mushroom.jpg',
  'sweet corn': '/images/Veg Toppings/Sweet_Corn.jpg',
  'corn': '/images/Veg Toppings/Sweet_Corn.jpg',
  'jalapeno': '/images/Veg Toppings/Jalapeno.jpg',
  'jalapenos': '/images/Veg Toppings/Jalapeno.jpg',
  'black olive': '/images/Veg Toppings/Black_Olive.jpg',
  'black olives': '/images/Veg Toppings/Black_Olive.jpg',
  'olives': '/images/Veg Toppings/Black_Olive.jpg',
  'tomato': '/images/Veg Toppings/Tomato.jpg',
  'spinach': '/images/Veg Toppings/Spinach.jpg',

  // Meat
  'pepper barbecue chicken chunks': '/images/Signature_Non-Veg_Pizzas/Pepper_Barbecue_Chicken.jpg',
  'chicken sausage slices': '/images/Signature_Non-Veg_Pizzas/Keema_Do_Pyaza.jpg',
  'grilled chicken strips': '/images/Garlic_Breads_and_Sides/Chicken_Wings.jpg',
  'grilled chicken': '/images/Garlic_Breads_and_Sides/Chicken_Wings.jpg',
  'chicken pepperoni': '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
  'pepperoni': '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',

  // Sides
  'garlic breadsticks': '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg',
  'garlic bread': '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg',
  'stuffed garlic bread': '/images/Garlic_Breads_and_Sides/Stuffed_Garlic_Bread.jpg',
  'cheese garlic bread': '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
  'cheesy garlic bread': '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
  'french fries': '/images/Garlic_Breads_and_Sides/French_Fries.jpg',
  'peri peri fries': '/images/Garlic_Breads_and_Sides/Peri_Peri_Fries.jpg',
  'potato wedges': '/images/Garlic_Breads_and_Sides/Potato_Wedges.jpg',
  'chicken wings': '/images/Garlic_Breads_and_Sides/Chicken_Wings.jpg',
  'chicken nuggets': '/images/Garlic_Breads_and_Sides/Chicken_Nuggets.jpg',

  // Beverages
  'orange juice': '/images/Beverages/Orange_Juice.jpg',
  'coca-cola': '/images/Beverages/Coco_cola.jpg',
  'coke': '/images/Beverages/Coco_cola.jpg',
  'pepsi': '/images/Beverages/Pepsi.jpg',
  'sprite': '/images/Beverages/Sprite.jpg',
  'cold coffee': '/images/Beverages/Cold_Coffee.jpg',
  'iced tea': '/images/Beverages/Iced_Tea.jpg',
  'fanta': '/images/Beverages/Fanta.jpg',

  // Desserts
  'choco lava cake': '/images/Desserts/Choco_Lava_Cake.jpg',
  'brownie blast': '/images/Desserts/Brownie_Blast.jpg',
  'cheesecake slice': '/images/Desserts/Cheesecake_Slice.jpg',
  'chocolate mousse': '/images/Desserts/Chocolate_Mousse.jpg'
};

const getIngredientImage = (name, category, customImg) => {
  if (customImg && customImg.trim() && !customImg.includes('unsplash.com/photo-1544982503')) {
    return customImg;
  }
  const key = (name || '').toLowerCase().trim();
  if (INGREDIENT_IMAGES[key]) return INGREDIENT_IMAGES[key];
  for (const [k, v] of Object.entries(INGREDIENT_IMAGES)) {
    if (key.includes(k) || k.includes(key)) return v;
  }
  if (category === 'Beverages') return '/images/Beverages/Sprite.jpg';
  if (category === 'Desserts') return '/images/Desserts/Choco_Lava_Cake.jpg';
  if (category === 'Sides') return '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg';
  if (category === 'Pizza Base') return '/images/Crust/Classic_Hand_Tossed.jpg';
  if (category === 'Sauce') return '/images/Sauce/Tomato_Basil.jpg';
  if (category === 'Cheese') return '/images/Cheese/Mozzarella.jpg';
  if (category === 'Veggies') return '/images/Veg Toppings/Paneer_Cubes.jpg';
  if (category === 'Meat') return '/images/Signature_Non-Veg_Pizzas/Pepper_Barbecue_Chicken.jpg';
  return '/images/Crust/Classic_Hand_Tossed.jpg';
};

const CATEGORIES_LIST = [
  'Pizza Base',
  'Sauce',
  'Cheese',
  'Veggies',
  'Meat',
  'Sides',
  'Beverages',
  'Desserts'
];

const LIBRARY_PRESETS = [
  { name: 'Sprite', category: 'Beverages', image: '/images/Beverages/Sprite.jpg' },
  { name: 'Pepsi', category: 'Beverages', image: '/images/Beverages/Pepsi.jpg' },
  { name: 'Coca-Cola', category: 'Beverages', image: '/images/Beverages/Coco_cola.jpg' },
  { name: 'Orange Juice', category: 'Beverages', image: '/images/Beverages/Orange_Juice.jpg' },
  { name: 'Cold Coffee', category: 'Beverages', image: '/images/Beverages/Cold_Coffee.jpg' },
  { name: 'Fanta', category: 'Beverages', image: '/images/Beverages/Fanta.jpg' },
  { name: 'Paneer Cubes', category: 'Veggies', image: '/images/Veg Toppings/Paneer_Cubes.jpg' },
  { name: 'Capsicum', category: 'Veggies', image: '/images/Veg Toppings/Capsicum.jpg' },
  { name: 'Onion', category: 'Veggies', image: '/images/Veg Toppings/Onion.jpg' },
  { name: 'Mushroom', category: 'Veggies', image: '/images/Veg Toppings/Mushroom.jpg' },
  { name: 'Sweet Corn', category: 'Veggies', image: '/images/Veg Toppings/Sweet_Corn.jpg' },
  { name: 'Jalapeno', category: 'Veggies', image: '/images/Veg Toppings/Jalapeno.jpg' },
  { name: 'Black Olive', category: 'Veggies', image: '/images/Veg Toppings/Black_Olive.jpg' },
  { name: 'Mozzarella', category: 'Cheese', image: '/images/Cheese/Mozzarella.jpg' },
  { name: 'Cheddar', category: 'Cheese', image: '/images/Cheese/Cheddar.jpg' },
  { name: 'Parmesan', category: 'Cheese', image: '/images/Cheese/parmesan_cheese_1.jpg' },
  { name: 'Classic Hand Tossed', category: 'Pizza Base', image: '/images/Crust/Classic_Hand_Tossed.jpg' },
  { name: 'Pan Pizza', category: 'Pizza Base', image: '/images/Crust/Pan_Pizza.jpg' },
  { name: 'Cheese Burst', category: 'Pizza Base', image: '/images/Crust/chesse_Burst.jpg' },
  { name: 'Tomato Basil', category: 'Sauce', image: '/images/Sauce/Tomato_Basil.jpg' },
  { name: 'Alfredo Sauce', category: 'Sauce', image: '/images/Sauce/Alfredo_Sauce.jpg' },
  { name: 'Garlic Breadsticks', category: 'Sides', image: '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg' },
  { name: 'French Fries', category: 'Sides', image: '/images/Garlic_Breads_and_Sides/French_Fries.jpg' },
  { name: 'Choco Lava Cake', category: 'Desserts', image: '/images/Desserts/Choco_Lava_Cake.jpg' },
  { name: 'Brownie Blast', category: 'Desserts', image: '/images/Desserts/Brownie_Blast.jpg' },
  { name: 'Barbecue Chicken', category: 'Meat', image: '/images/Signature_Non-Veg_Pizzas/Pepper_Barbecue_Chicken.jpg' },
  { name: 'Chicken Pepperoni', category: 'Meat', image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg' },
];

const DEFAULT_ACTIVITY = [
  { id: 1, text: 'Tomato stock updated', time: '2 mins ago', dot: 'bg-orange-500' },
  { id: 2, text: 'Cheese stock updated', time: '15 mins ago', dot: 'bg-orange-500' },
  { id: 3, text: 'Pizza Sauce added', time: '1 hour ago', dot: 'bg-emerald-500' },
  { id: 4, text: 'Flour stock used in order #1234', time: '2 hours ago', dot: 'bg-sky-500' },
  { id: 5, text: 'Bell Pepper stock updated', time: '3 hours ago', dot: 'bg-emerald-500' }
];

const AdminInventoryPage = () => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [stockStatusFilter, setStockStatusFilter] = useState('ALL'); // 'ALL', 'GOOD', 'LOW', 'CRITICAL'
  const [limit, setLimit] = useState(6); // Default 6 items per view as in image
  const [showAll, setShowAll] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [activities, setActivities] = useState(DEFAULT_ACTIVITY);
  const [lastSyncTime, setLastSyncTime] = useState(new Date());

  // Modals state
  const [isAddNewModalOpen, setIsAddNewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddStockOpen, setIsAddStockOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [actionIngredient, setActionIngredient] = useState(null);

  // Form states
  const [stockToAdd, setStockToAdd] = useState('10');
  const [imageInputMode, setImageInputMode] = useState('upload'); // 'upload', 'library', 'url'
  const [formData, setFormData] = useState({
    name: '',
    category: 'Pizza Base',
    stock: '100',
    threshold: '20',
    unit: 'kg',
    unitPrice: '10',
    image: ''
  });
  const [alertEmail, setAlertEmail] = useState('inventory@pizzasprint.com');

  const showToast = useCallback((message, type = 'success') => {
    setToast({ show: true, message, type });
    const timer = setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3500);
    return () => clearTimeout(timer);
  }, []);

  const addActivity = (text, dot = 'bg-emerald-500') => {
    setActivities(prev => [{ id: Date.now(), text, time: 'Just now', dot }, ...prev.slice(0, 5)]);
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
      setFormData(prev => ({ ...prev, image: dataUrl }));
      showToast('Image selected successfully!', 'success');
    };
    reader.readAsDataURL(file);
  };

  const mapDbItem = useCallback((item) => {
    const name = item.itemName || item.name || '';
    const category = item.category || 'Veggies';
    const image = getIngredientImage(name, category, item.image);
    return {
      ...item,
      id: item._id || item.id,
      name,
      itemName: name,
      category,
      stock: Number(item.stock) || 0,
      threshold: Number(item.threshold) || 20,
      unitPrice: Number(item.unitPrice) || 10,
      unit: item.unit || (['Beverages', 'Sides', 'Desserts', 'Pizza Base'].includes(category) ? 'units' : 'kg'),
      image
    };
  }, []);

  const loadInventory = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await inventoryApi.getAllInventory();
      const data = res.data || (Array.isArray(res) ? res : []);
      if (Array.isArray(data) && data.length > 0) {
        const mapped = data.map(mapDbItem);
        setIngredients(mapped);
        setLastSyncTime(new Date());
      }
    } catch (err) {
      if (!silent) {
        showToast('Could not load inventory from database', 'error');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, [mapDbItem, showToast]);

  // Polling and Socket connection
  useEffect(() => {
    loadInventory(false);

    const pollInterval = setInterval(() => {
      if (!document.hidden) {
        loadInventory(true);
      }
    }, 8000);

    let socket;
    try {
      socket = getSocket() || connectSocket();
      if (socket) {
        socket.emit('join_admin_room');
        const handleUpdate = () => loadInventory(true);
        socket.on('inventory_updated', handleUpdate);
        socket.on('admin_order_update', handleUpdate);
        socket.on('order_created', handleUpdate);
      }
    } catch (e) {
      console.warn('Socket connection note:', e);
    }

    return () => {
      clearInterval(pollInterval);
      if (socket) {
        socket.off('inventory_updated');
        socket.off('admin_order_update');
        socket.off('order_created');
      }
    };
  }, [loadInventory]);

  // Category stats calculation
  const categoryStats = useMemo(() => {
    const stats = {};
    CATEGORIES_LIST.forEach(cat => {
      stats[cat] = { total: 0, low: 0 };
    });
    ingredients.forEach(item => {
      const cat = item.category || 'Veggies';
      if (!stats[cat]) stats[cat] = { total: 0, low: 0 };
      stats[cat].total += 1;
      if (item.stock <= item.threshold) {
        stats[cat].low += 1;
      }
    });
    return stats;
  }, [ingredients]);

  // Filtered ingredients
  const filteredIngredients = useMemo(() => {
    return ingredients.filter(item => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      
      let matchesStatus = true;
      if (stockStatusFilter === 'GOOD') {
        matchesStatus = item.stock > item.threshold;
      } else if (stockStatusFilter === 'LOW') {
        matchesStatus = item.stock <= item.threshold && item.stock > 0;
      } else if (stockStatusFilter === 'CRITICAL') {
        matchesStatus = item.stock <= item.threshold * 0.5;
      }

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [ingredients, searchQuery, selectedCategory, stockStatusFilter]);

  // Displayed slice (settled limit)
  const displayedIngredients = useMemo(() => {
    if (showAll) return filteredIngredients;
    return filteredIngredients.slice(0, limit);
  }, [filteredIngredients, showAll, limit]);

  // Stock status counts
  const overallHealthyCount = useMemo(() => {
    return ingredients.filter(i => i.stock > i.threshold).length;
  }, [ingredients]);

  const overallStockPercent = useMemo(() => {
    if (ingredients.length === 0) return 100;
    return Math.round((overallHealthyCount / ingredients.length) * 100);
  }, [overallHealthyCount, ingredients.length]);

  const lowStockCount = useMemo(() => {
    return ingredients.filter(i => i.stock <= i.threshold).length;
  }, [ingredients]);

  const criticalCount = useMemo(() => {
    return ingredients.filter(i => i.stock <= i.threshold * 0.5).length;
  }, [ingredients]);

  // Handlers
  const handleOpenAddNew = () => {
    setImageInputMode('upload');
    setFormData({
      name: '',
      category: 'Pizza Base',
      stock: '100',
      threshold: '20',
      unit: 'kg',
      unitPrice: '10',
      image: ''
    });
    setIsAddNewModalOpen(true);
  };

  const handleExecuteAddNew = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Item name is required', 'error');
      return;
    }
    const stockVal = parseFloat(formData.stock);
    const thresholdVal = parseFloat(formData.threshold);
    if (isNaN(stockVal) || stockVal < 0 || isNaN(thresholdVal) || thresholdVal < 0) {
      showToast('Please enter valid numeric stock and threshold values', 'error');
      return;
    }

    try {
      const resolvedImg = getIngredientImage(formData.name.trim(), formData.category, formData.image);
      const payload = {
        itemName: formData.name.trim(),
        category: formData.category,
        stock: stockVal,
        threshold: thresholdVal,
        unitPrice: parseFloat(formData.unitPrice) || 10,
        unit: formData.unit,
        image: resolvedImg
      };

      const res = await inventoryApi.addStockItem(payload);
      const newItem = mapDbItem(res.data || res);
      setIngredients(prev => [newItem, ...prev]);
      addActivity(`${newItem.name} added to inventory`, 'bg-emerald-500');
      showToast(`Added ${newItem.name} to inventory!`, 'success');
      setIsAddNewModalOpen(false);
    } catch (err) {
      showToast('Failed to add new ingredient item', 'error');
    }
  };

  const handleOpenEdit = (ing, e) => {
    if (e) e.stopPropagation();
    setActionIngredient(ing);
    setImageInputMode(ing.image ? 'library' : 'upload');
    setFormData({
      name: ing.name,
      category: ing.category,
      stock: ing.stock.toString(),
      threshold: ing.threshold.toString(),
      unit: ing.unit,
      unitPrice: (ing.unitPrice || 10).toString(),
      image: ing.image || ''
    });
    setIsEditModalOpen(true);
  };

  const handleExecuteEdit = async (e) => {
    e.preventDefault();
    if (!actionIngredient) return;
    const stockVal = parseFloat(formData.stock);
    const thresholdVal = parseFloat(formData.threshold);
    if (!formData.name.trim() || isNaN(stockVal) || isNaN(thresholdVal)) {
      showToast('Please enter valid inputs', 'error');
      return;
    }

    try {
      const resolvedImg = getIngredientImage(formData.name.trim(), formData.category, formData.image);
      const payload = {
        itemName: formData.name.trim(),
        category: formData.category,
        stock: stockVal,
        threshold: thresholdVal,
        unitPrice: parseFloat(formData.unitPrice) || 10,
        unit: formData.unit,
        image: resolvedImg
      };

      const res = await inventoryApi.updateStockItem(actionIngredient.id, payload);
      const updated = mapDbItem(res.data || res);

      setIngredients(prev => prev.map(i => i.id === actionIngredient.id ? updated : i));
      addActivity(`${updated.name} updated`, 'bg-orange-500');
      showToast(`Updated ${updated.name} successfully!`, 'success');
      setIsEditModalOpen(false);
    } catch (err) {
      showToast('Failed to update ingredient', 'error');
    }
  };

  const handleOpenAddStock = (ing, e) => {
    if (e) e.stopPropagation();
    setActionIngredient(ing);
    setStockToAdd('25');
    setIsAddStockOpen(true);
  };

  const handleExecuteAddStock = async (e) => {
    e.preventDefault();
    if (!actionIngredient) return;
    const addVal = parseFloat(stockToAdd);
    if (isNaN(addVal) || addVal <= 0) {
      showToast('Enter a positive quantity to restock', 'error');
      return;
    }

    try {
      const newStock = actionIngredient.stock + addVal;
      await inventoryApi.updateStockItem(actionIngredient.id, { stock: newStock });
      
      setIngredients(prev => prev.map(i => i.id === actionIngredient.id ? { ...i, stock: newStock } : i));
      addActivity(`Restocked +${addVal} ${actionIngredient.unit} of ${actionIngredient.name}`, 'bg-emerald-500');
      showToast(`Added +${addVal} ${actionIngredient.unit} to ${actionIngredient.name}!`, 'success');
      setIsAddStockOpen(false);
    } catch (err) {
      showToast('Failed to restock item', 'error');
    }
  };

  const handleQuickAdd = async (ing, amount, e) => {
    if (e) e.stopPropagation();
    try {
      const newStock = ing.stock + amount;
      await inventoryApi.updateStockItem(ing.id, { stock: newStock });
      setIngredients(prev => prev.map(i => i.id === ing.id ? { ...i, stock: newStock } : i));
      addActivity(`Quick restocked +${amount} ${ing.unit} of ${ing.name}`, 'bg-emerald-500');
      showToast(`Quick added +${amount} to ${ing.name}!`, 'success');
    } catch (err) {
      showToast('Quick restock failed', 'error');
    }
  };

  const handleDeleteItem = async (ing, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm(`Are you sure you want to delete "${ing.name}" from inventory?`)) return;
    try {
      await inventoryApi.deleteStockItem(ing.id);
      setIngredients(prev => prev.filter(i => i.id !== ing.id));
      addActivity(`Deleted ${ing.name} from inventory`, 'bg-red-500');
      showToast(`Removed ${ing.name}`, 'success');
    } catch (err) {
      showToast('Failed to delete item', 'error');
    }
  };

  const handleSaveAlertEmail = (e) => {
    e.preventDefault();
    showToast(`Email alerts configured for ${alertEmail}`, 'success');
    setIsEmailModalOpen(false);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16 font-sans">
      
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-semibold transition-all animate-in slide-in-from-bottom-2 duration-200 ${
          toast.type === 'success' 
            ? 'bg-white text-emerald-800 border-emerald-100 shadow-emerald-100' 
            : toast.type === 'error'
            ? 'bg-red-50 text-red-800 border-red-100 shadow-red-100'
            : 'bg-orange-50 text-orange-800 border-orange-100 shadow-orange-100'
        }`}>
          {toast.type === 'success' ? (
            <CheckCircleIcon className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          ) : (
            <ExclamationTriangleIcon className="w-5 h-5 text-orange-500 flex-shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-7">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-[28px] sm:text-[32px] font-black text-slate-900 tracking-tight">
                Inventory Overview
              </h1>
              <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Live Sync
              </div>
            </div>
            <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
              Live synchronized inventory. Stocks decrement in real-time as orders are placed.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => loadInventory(false)}
              disabled={loading}
              className="bg-white border border-slate-200 hover:border-orange-300 text-slate-700 hover:text-orange-600 px-4 py-2.5 rounded-2xl text-xs font-black transition-all shadow-xs active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <ArrowPathIcon className={`w-4 h-4 ${loading ? 'animate-spin text-orange-500' : ''}`} />
              Refresh
            </button>
            <button
              onClick={handleOpenAddNew}
              className="bg-gradient-to-r from-[#FF4C00] to-[#FF6B00] hover:from-[#e04300] hover:to-[#e66000] text-white font-black text-[13px] px-6 py-3 rounded-2xl shadow-md shadow-orange-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlusIcon className="w-5 h-5 stroke-[3]" />
              <span>+ Add New Item</span>
            </button>
          </div>
        </div>

        {/* ── Category Cards Row ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-8">
          {['Pizza Base', 'Sauce', 'Cheese', 'Veggies', 'Meat'].map((cat) => {
            const stat = categoryStats[cat] || { total: 0, low: 0 };
            const isSelected = selectedCategory === cat;
            return (
              <div
                key={cat}
                onClick={() => setSelectedCategory(isSelected ? 'ALL' : cat)}
                className={`bg-white rounded-3xl p-5 border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between h-[126px] ${
                  isSelected 
                    ? 'border-[#FF4C00] shadow-md shadow-orange-500/10 ring-2 ring-orange-200/50' 
                    : 'border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                    {cat.toUpperCase()}
                  </p>
                  <p className="text-2xl sm:text-[28px] font-black text-slate-900 mt-0.5 leading-none">
                    {stat.total}{' '}
                    <span className="text-[11px] font-bold text-slate-400 ml-0.5">Items</span>
                  </p>
                </div>
                <div>
                  <span className={`inline-block text-[10.5px] font-black px-2.5 py-0.5 rounded-full border ${
                    stat.low > 0
                      ? 'bg-orange-50 text-orange-600 border-orange-200'
                      : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]/60'
                  }`}>
                    {stat.low} Low Stock
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Pill Sub-bar (for Sides, Beverages, Desserts and All) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1 mr-1">
            <FunnelIcon className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#FF4C00] text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            All Categories ({ingredients.length})
          </button>
          {CATEGORIES_LIST.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#FF4C00] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat} ({categoryStats[cat]?.total || 0})
            </button>
          ))}
        </div>

        {/* ── Main Database Table Container ── */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 sm:p-7 mb-8">
          
          {/* Table Header: Title & Search */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <h2 className="text-[18px] sm:text-[20px] font-black text-slate-900 tracking-tight">
                All Ingredients
              </h2>
              <span className="bg-slate-100 text-slate-700 text-xs font-black px-2.5 py-0.5 rounded-full">
                {filteredIngredients.length}
              </span>
              {selectedCategory !== 'ALL' && (
                <span className="text-xs font-black text-[#FF4C00] bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory('ALL')} className="hover:text-red-600 font-bold ml-1">✕</button>
                </span>
              )}
            </div>

            {/* Search Input & Limit selector */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-grow sm:w-64">
                <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 stroke-2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search in table..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2 text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    <XMarkIcon className="w-3.5 h-3.5 stroke-2" />
                  </button>
                )}
              </div>

              {/* Limit selector */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-2xl p-1 text-xs font-bold">
                <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">Limit:</span>
                {[6, 12, 24].map((num) => (
                  <button
                    key={num}
                    onClick={() => { setLimit(num); setShowAll(false); }}
                    className={`px-2 py-1 rounded-xl transition-all cursor-pointer ${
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
                  className={`px-2 py-1 rounded-xl transition-all cursor-pointer ${
                    showAll
                      ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-black uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-3">Ingredient</th>
                  <th className="py-4 px-3">Category</th>
                  <th className="py-4 px-3">Stock Qty</th>
                  <th className="py-4 px-3">Threshold</th>
                  <th className="py-4 px-3">Status</th>
                  <th className="py-4 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {displayedIngredients.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-12 text-slate-400 text-sm font-bold">
                      No ingredients found matching your search.
                    </td>
                  </tr>
                ) : (
                  displayedIngredients.map((ing) => {
                    const isLow = ing.stock <= ing.threshold;
                    const isCritical = ing.stock <= ing.threshold * 0.5;
                    return (
                      <tr
                        key={ing.id}
                        className="hover:bg-orange-50/20 transition-colors group"
                      >
                        {/* Ingredient Name & Real Image */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs bg-slate-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                              <img
                                src={ing.image}
                                alt={ing.name}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = '/images/Crust/Classic_Hand_Tossed.jpg';
                                }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[14px] font-black text-slate-900 block truncate">
                                {ing.name}
                              </span>
                              <span className="text-[11px] font-bold text-slate-400 block">
                                ₹{ing.unitPrice} per {ing.unit}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-3.5 px-3 text-xs font-bold text-slate-600">
                          <span className="bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
                            {ing.category}
                          </span>
                        </td>

                        {/* Stock Qty */}
                        <td className="py-3.5 px-3">
                          <span className={`text-sm font-black ${
                            isCritical ? 'text-red-600' : isLow ? 'text-orange-600' : 'text-slate-900'
                          }`}>
                            {ing.stock}
                          </span>{' '}
                          <span className="text-[11px] font-bold text-slate-400">
                            {ing.unit}
                          </span>
                        </td>

                        {/* Threshold */}
                        <td className="py-3.5 px-3 text-xs font-bold text-slate-500">
                          {ing.threshold} <span className="text-[11px] font-bold text-slate-400">{ing.unit}</span>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-3">
                          <span className={`inline-flex items-center gap-1.5 text-[11px] font-black px-3 py-1 rounded-full border ${
                            isCritical
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : isLow
                              ? 'bg-orange-50 text-orange-700 border-orange-200'
                              : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]/60'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              isCritical ? 'bg-red-500' : isLow ? 'bg-orange-500' : 'bg-emerald-500'
                            }`} />
                            {isCritical ? 'Critical' : isLow ? 'Low Stock' : 'In Stock'}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Quick +10 button */}
                            <button
                              onClick={(e) => handleQuickAdd(ing, 10, e)}
                              title="Quick Restock +10"
                              className="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-50 hover:bg-orange-50 text-slate-600 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 transition-all cursor-pointer active:scale-95"
                            >
                              +10
                            </button>
                            {/* Restock modal button */}
                            <button
                              onClick={(e) => handleOpenAddStock(ing, e)}
                              title="Add Stock"
                              className="p-1.5 rounded-xl bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 transition-all cursor-pointer active:scale-95"
                            >
                              <PlusIcon className="w-4 h-4 stroke-[2.5]" />
                            </button>
                            {/* Edit button */}
                            <button
                              onClick={(e) => handleOpenEdit(ing, e)}
                              title="Edit Item"
                              className="p-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-all cursor-pointer active:scale-95"
                            >
                              <PencilIcon className="w-4 h-4 stroke-[2.5]" />
                            </button>
                            {/* Delete button */}
                            <button
                              onClick={(e) => handleDeleteItem(ing, e)}
                              title="Delete Item"
                              className="p-1.5 rounded-xl bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-600 border border-slate-200 hover:border-red-200 transition-all cursor-pointer active:scale-95"
                            >
                              <TrashIcon className="w-4 h-4 stroke-2" />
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

          {/* Setted Limit Button - Exactly matching Image 2 */}
          <div className="border-t border-slate-100 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-bold text-slate-400">
              Showing {displayedIngredients.length} of {filteredIngredients.length} items
            </span>

            {filteredIngredients.length > limit && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-8 py-3 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show Less Ingredients <' : 'View All Ingredients >'}</span>
              </button>
            )}
          </div>
        </div>

        {/* ── Bottom 3 Overview Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Card 1: Low Stock Alerts */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[17px] font-black text-slate-900 tracking-tight">Low Stock Alerts</h3>
                <button
                  type="button"
                  onClick={() => {
                    setStockStatusFilter(stockStatusFilter === 'LOW' ? 'ALL' : 'LOW');
                    showToast(stockStatusFilter === 'LOW' ? 'Showing all items' : 'Filtering by low stock items');
                  }}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700 border border-slate-100 px-3 py-1 rounded-xl bg-white shadow-xs transition-all cursor-pointer"
                >
                  View All
                </button>
              </div>

              <div className="space-y-5">
                {/* Overall Stock Status */}
                <div>
                  <div className="flex justify-between items-center text-xs font-black text-slate-700 mb-2">
                    <span>Overall Stock Status</span>
                    <span className="text-[#059669] font-black">{overallStockPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#10B981] h-full rounded-full transition-all duration-500"
                      style={{ width: `${overallStockPercent}%` }}
                    />
                  </div>
                </div>

                {/* Alert Status Banner */}
                <div className="bg-[#ECFDF5] border border-[#A7F3D0]/60 rounded-2xl p-4 text-left">
                  <span className="text-xs font-extrabold text-[#059669] block">
                    You have {lowStockCount} ingredients low in stock
                  </span>
                </div>

                {/* Critical Alerts */}
                <div className="text-left pt-1">
                  <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Critical Alerts</h4>
                  <p className="text-sm font-black text-slate-800 mt-1">
                    {criticalCount} items need immediate attention
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleOpenAddNew}
              className="w-full border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white h-[56px] rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all cursor-pointer mt-6 shadow-xs"
            >
              <PlusIcon className="w-5 h-5 text-[#FF4C00] stroke-[2.5] flex-shrink-0" />
              <div className="text-left leading-tight">
                <span className="text-xs font-black block">Add New</span>
                <span className="text-[10px] font-bold text-slate-400 block mt-0.5">Ingredient</span>
              </div>
            </button>
          </div>

          {/* Card 2: Stock Trend Overview */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[17px] font-black text-slate-900 tracking-tight">Stock Trend Overview</h3>
                <a
                  href="/admin/reports"
                  className="text-xs font-bold text-slate-400 hover:text-slate-700 border border-slate-100 px-3 py-1 rounded-xl bg-white shadow-xs transition-all cursor-pointer"
                >
                  View Report
                </a>
              </div>

              <div className="text-left mb-5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Stock Movement (Last 7 Days)
                </span>

                {/* 3 Stat Boxes */}
                <div className="flex gap-3 mt-3">
                  <div className="bg-[#FAFBFD] border border-slate-100 rounded-2xl py-3.5 px-2 text-center flex-1 shadow-xs">
                    <span className="text-[11px] font-bold text-slate-400 block mb-0.5">Added</span>
                    <span className="text-2xl font-black text-[#10B981] block">24</span>
                  </div>
                  <div className="bg-[#FAFBFD] border border-slate-100 rounded-2xl py-3.5 px-2 text-center flex-1 shadow-xs">
                    <span className="text-[11px] font-bold text-slate-400 block mb-0.5">Used</span>
                    <span className="text-2xl font-black text-[#FF6B00] block">18</span>
                  </div>
                  <div className="bg-[#FAFBFD] border border-slate-100 rounded-2xl py-3.5 px-2 text-center flex-1 shadow-xs">
                    <span className="text-[11px] font-bold text-slate-400 block mb-0.5">Wasted</span>
                    <span className="text-2xl font-black text-[#EF4444] block">2</span>
                  </div>
                </div>
              </div>

              {/* Quick Filters - All Interactive! */}
              <div className="text-left mt-5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  Quick Filters
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { id: 'ALL', label: 'All' },
                    { id: 'GOOD', label: 'Good' },
                    { id: 'LOW', label: 'Low Stock' },
                    { id: 'CRITICAL', label: 'Critical' }
                  ].map((flt) => {
                    const isActive = stockStatusFilter === flt.id;
                    return (
                      <button
                        key={flt.id}
                        type="button"
                        onClick={() => {
                          setStockStatusFilter(flt.id);
                          showToast(`Filtering by: ${flt.label}`);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#FF4C00] text-[#FF4C00] bg-orange-50/70 shadow-xs'
                            : 'border-slate-100 text-slate-500 bg-white hover:border-slate-200'
                        }`}
                      >
                        {flt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Recent Activity */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[17px] font-black text-slate-900 tracking-tight">Recent Activity</h3>
                <span className="text-xs font-bold text-slate-400 border border-slate-100 px-3 py-1 rounded-xl bg-white shadow-xs">
                  Live
                </span>
              </div>

              {/* Activity List */}
              <div className="space-y-3.5 text-left">
                {activities.map((act) => (
                  <div key={act.id} className="flex items-center justify-between text-xs border-b border-slate-100 pb-2.5 last:border-0 last:pb-0 font-medium">
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${act.dot} flex-shrink-0`} />
                      <span className="font-bold text-slate-700 truncate">{act.text}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold flex-shrink-0">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsEmailModalOpen(true)}
              className="w-full border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white h-[56px] rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all cursor-pointer mt-6 shadow-xs"
            >
              <EnvelopeIcon className="w-5 h-5 text-[#FF4C00] stroke-[2.2] flex-shrink-0" />
              <div className="text-left leading-tight">
                <span className="text-xs font-black block">Email Alerts</span>
                <span className="text-[10px] font-bold text-slate-400 block mt-0.5">Manage notifications</span>
              </div>
            </button>
          </div>

        </div>

      </div>

      {/* ── MODAL: Add New Item ── */}
      {isAddNewModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-xl shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200 my-8">
            <button
              onClick={() => setIsAddNewModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-5 pb-3 border-b border-slate-100">
              <PlusIcon className="w-5 h-5 stroke-[3]" />
              <span>Add New Ingredient Item</span>
            </div>

            <form onSubmit={handleExecuteAddNew} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Ingredient Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sprite, Paneer Cubes, Mozzarella"
                    value={formData.name}
                    onChange={(e) => {
                      const newName = e.target.value;
                      setFormData(prev => ({
                        ...prev,
                        name: newName,
                        // Auto-suggest image if user hasn't uploaded a custom one yet
                        image: (!prev.image || prev.image.startsWith('/images/')) && INGREDIENT_IMAGES[newName.toLowerCase().trim()]
                          ? INGREDIENT_IMAGES[newName.toLowerCase().trim()]
                          : prev.image
                      }));
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    {CATEGORIES_LIST.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Unit Type
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="kg">kg</option>
                    <option value="units">units</option>
                    <option value="L">litres (L)</option>
                    <option value="pack">pack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Initial Stock
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Alert Threshold
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    min="0"
                    value={formData.threshold}
                    onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Unit Price (₹)
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={formData.unitPrice}
                    onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* ── IMAGE SECTION: Upload file, Pick from Library, or URL ── */}
                <div className="col-span-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="block text-xs font-black text-slate-800 uppercase tracking-wide">
                      Ingredient Image
                    </label>
                    <div className="flex gap-1 bg-slate-100 p-0.5 rounded-xl text-[10.5px] font-black">
                      <button
                        type="button"
                        onClick={() => setImageInputMode('upload')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          imageInputMode === 'upload' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        📁 Upload Image
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageInputMode('library')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          imageInputMode === 'library' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🍕 Pick Library
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageInputMode('url')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          imageInputMode === 'url' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🔗 Image URL
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    {/* Live Preview Box */}
                    <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-dashed border-orange-300 bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                      {formData.image ? (
                        <img
                          src={formData.image}
                          alt="Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = '/images/Crust/Classic_Hand_Tossed.jpg'; }}
                        />
                      ) : (
                        <div className="text-center p-1">
                          <span className="text-2xl block">🍕</span>
                          <span className="text-[9px] font-bold text-slate-400 block leading-tight">No Image</span>
                        </div>
                      )}
                      {formData.image && (
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                          className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-md transition-all active:scale-90"
                          title="Remove Image"
                        >
                          <XMarkIcon className="w-3 h-3 stroke-[3]" />
                        </button>
                      )}
                    </div>

                    {/* Mode Actions */}
                    <div className="flex-1 min-w-0">
                      {imageInputMode === 'upload' && (
                        <div className="space-y-2">
                          <label className="flex items-center justify-center gap-2 bg-white hover:bg-orange-50/60 border-2 border-dashed border-slate-300 hover:border-[#FF4C00] text-slate-700 hover:text-[#FF4C00] py-3 px-4 rounded-2xl text-xs font-black cursor-pointer transition-all active:scale-[0.98] shadow-xs">
                            <svg className="w-4 h-4 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                            </svg>
                            <span>Choose Image from Computer</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleFileChange}
                            />
                          </label>
                          <p className="text-[11px] font-semibold text-slate-400">
                            Upload PNG, JPG, JPEG, or WebP from your computer (max 5MB).
                          </p>
                        </div>
                      )}

                      {imageInputMode === 'library' && (
                        <div>
                          <p className="text-[11px] font-bold text-slate-500 mb-2">
                            Click any preset to select its image:
                          </p>
                          <div className="grid grid-cols-6 sm:grid-cols-7 gap-2 max-h-32 overflow-y-auto p-1.5 bg-white rounded-xl border border-slate-200">
                            {LIBRARY_PRESETS.map((preset) => {
                              const isSelected = formData.image === preset.image;
                              return (
                                <button
                                  key={preset.name}
                                  type="button"
                                  onClick={() => setFormData(prev => ({ ...prev, image: preset.image }))}
                                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                                    isSelected ? 'border-[#FF4C00] ring-2 ring-orange-200 scale-95 shadow-sm' : 'border-slate-100 hover:border-slate-300'
                                  }`}
                                  title={`${preset.name} (${preset.category})`}
                                >
                                  <img src={preset.image} alt={preset.name} className="w-full h-full object-cover" />
                                  {isSelected && (
                                    <span className="absolute inset-0 bg-[#FF4C00]/30 flex items-center justify-center text-white font-black text-xs">
                                      ✓
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {imageInputMode === 'url' && (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            placeholder="e.g. /images/Beverages/Sprite.jpg or https://..."
                            value={formData.image}
                            onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                            className="w-full bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                          />
                          <p className="text-[10.5px] font-semibold text-slate-400">
                            Enter an image web URL or internal path.
                          </p>
                        </div>
                      )}

                      {/* Auto-match pill hint */}
                      {formData.name.trim() && !formData.image && INGREDIENT_IMAGES[formData.name.toLowerCase().trim()] && (
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, image: INGREDIENT_IMAGES[formData.name.toLowerCase().trim()] }))}
                          className="mt-2 text-[11px] font-black text-[#FF4C00] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>💡 Auto-match found for "{formData.name}": Click to apply</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-5 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={() => setIsAddNewModalOpen(false)}
                  className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-xs py-3.5 rounded-2xl border border-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#FF4C00] hover:bg-[#e04300] text-white font-black text-xs py-3.5 rounded-2xl shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Confirm & Add Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Edit Item ── */}
      {isEditModalOpen && actionIngredient && (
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
              <span>Edit Ingredient: {actionIngredient.name}</span>
            </div>

            <form onSubmit={handleExecuteEdit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Ingredient Name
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
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    {CATEGORIES_LIST.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Unit Type
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
                  >
                    <option value="kg">kg</option>
                    <option value="units">units</option>
                    <option value="L">litres (L)</option>
                    <option value="pack">pack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Current Stock
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Alert Threshold
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    min="0"
                    value={formData.threshold}
                    onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                    Unit Price (₹)
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={formData.unitPrice}
                    onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  />
                </div>

                {/* ── IMAGE SECTION IN EDIT MODAL ── */}
                <div className="col-span-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="block text-xs font-black text-slate-800 uppercase tracking-wide">
                      Ingredient Image
                    </label>
                    <div className="flex gap-1 bg-slate-100 p-0.5 rounded-xl text-[10.5px] font-black">
                      <button
                        type="button"
                        onClick={() => setImageInputMode('upload')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          imageInputMode === 'upload' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        📁 Upload Image
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageInputMode('library')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          imageInputMode === 'library' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🍕 Pick Library
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageInputMode('url')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          imageInputMode === 'url' ? 'bg-white text-[#FF4C00] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        🔗 Image URL
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    {/* Live Preview Box */}
                    <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-dashed border-orange-300 bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                      {formData.image ? (
                        <img
                          src={formData.image}
                          alt="Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = '/images/Crust/Classic_Hand_Tossed.jpg'; }}
                        />
                      ) : (
                        <div className="text-center p-1">
                          <span className="text-2xl block">🍕</span>
                          <span className="text-[9px] font-bold text-slate-400 block leading-tight">No Image</span>
                        </div>
                      )}
                      {formData.image && (
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                          className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-md transition-all active:scale-90"
                          title="Remove Image"
                        >
                          <XMarkIcon className="w-3 h-3 stroke-[3]" />
                        </button>
                      )}
                    </div>

                    {/* Mode Actions */}
                    <div className="flex-1 min-w-0">
                      {imageInputMode === 'upload' && (
                        <div className="space-y-2">
                          <label className="flex items-center justify-center gap-2 bg-white hover:bg-orange-50/60 border-2 border-dashed border-slate-300 hover:border-[#FF4C00] text-slate-700 hover:text-[#FF4C00] py-3 px-4 rounded-2xl text-xs font-black cursor-pointer transition-all active:scale-[0.98] shadow-xs">
                            <svg className="w-4 h-4 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                            </svg>
                            <span>Choose Image from Computer</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleFileChange}
                            />
                          </label>
                          <p className="text-[11px] font-semibold text-slate-400">
                            Upload PNG, JPG, JPEG, or WebP from your computer (max 5MB).
                          </p>
                        </div>
                      )}

                      {imageInputMode === 'library' && (
                        <div>
                          <p className="text-[11px] font-bold text-slate-500 mb-2">
                            Click any preset to select its image:
                          </p>
                          <div className="grid grid-cols-6 sm:grid-cols-7 gap-2 max-h-32 overflow-y-auto p-1.5 bg-white rounded-xl border border-slate-200">
                            {LIBRARY_PRESETS.map((preset) => {
                              const isSelected = formData.image === preset.image;
                              return (
                                <button
                                  key={preset.name}
                                  type="button"
                                  onClick={() => setFormData(prev => ({ ...prev, image: preset.image }))}
                                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                                    isSelected ? 'border-[#FF4C00] ring-2 ring-orange-200 scale-95 shadow-sm' : 'border-slate-100 hover:border-slate-300'
                                  }`}
                                  title={`${preset.name} (${preset.category})`}
                                >
                                  <img src={preset.image} alt={preset.name} className="w-full h-full object-cover" />
                                  {isSelected && (
                                    <span className="absolute inset-0 bg-[#FF4C00]/30 flex items-center justify-center text-white font-black text-xs">
                                      ✓
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {imageInputMode === 'url' && (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            placeholder="e.g. /images/Beverages/Sprite.jpg or https://..."
                            value={formData.image}
                            onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                            className="w-full bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                          />
                          <p className="text-[10.5px] font-semibold text-slate-400">
                            Enter an image web URL or internal path.
                          </p>
                        </div>
                      )}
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
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Restock Quantity ── */}
      {isAddStockOpen && actionIngredient && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-md shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsAddStockOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-4 pb-3 border-b border-slate-100">
              <PlusIcon className="w-5 h-5 stroke-[3]" />
              <span>Restock Item</span>
            </div>

            <div className="flex items-center gap-3.5 mb-5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <img
                src={actionIngredient.image}
                alt={actionIngredient.name}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0"
              />
              <div>
                <p className="text-[11px] font-black uppercase text-slate-400">{actionIngredient.category}</p>
                <h3 className="text-base font-black text-slate-900">{actionIngredient.name}</h3>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Current stock: <strong className="text-slate-900">{actionIngredient.stock} {actionIngredient.unit}</strong>
                </p>
              </div>
            </div>

            <form onSubmit={handleExecuteAddStock} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                  Add Stock Amount ({actionIngredient.unit})
                </label>
                <input
                  type="number"
                  step="any"
                  required
                  min="0.1"
                  value={stockToAdd}
                  onChange={(e) => setStockToAdd(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-base font-black text-slate-900 outline-none focus:border-orange-500 focus:bg-white"
                  placeholder="e.g. 25"
                />
              </div>

              {/* Quick Add Pill buttons */}
              <div className="flex gap-2">
                {[10, 25, 50, 100].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setStockToAdd(val.toString())}
                    className="flex-1 py-2 text-xs font-black bg-slate-50 hover:bg-orange-50 text-slate-700 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 rounded-xl transition-all cursor-pointer"
                  >
                    +{val}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 pt-5 border-t border-slate-100 mt-5">
                <button
                  type="button"
                  onClick={() => setIsAddStockOpen(false)}
                  className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-xs py-3.5 rounded-2xl border border-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#FF4C00] hover:bg-[#e04300] text-white font-black text-xs py-3.5 rounded-2xl shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Confirm Restock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Email Notification Settings ── */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-md shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsEmailModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <XMarkIcon className="w-5 h-5 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2.5 text-[#FF4C00] font-black text-xs uppercase tracking-wider mb-4 pb-3 border-b border-slate-100">
              <EnvelopeIcon className="w-5 h-5 stroke-[2.5]" />
              <span>Email Notification Settings</span>
            </div>

            <p className="text-xs text-slate-500 font-semibold mb-4 leading-relaxed">
              Receive automatic low stock and critical stock alert notifications directly in your team's inbox.
            </p>

            <form onSubmit={handleSaveAlertEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wide mb-1.5">
                  Notification Recipient Email
                </label>
                <input
                  type="email"
                  required
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
                  placeholder="e.g. inventory@pizzasprint.com"
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#FF4C00] focus:ring-orange-400" />
                  <span>Send instant email when stock reaches threshold</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#FF4C00] focus:ring-orange-400" />
                  <span>Send daily 8:00 AM stock summary report</span>
                </label>
              </div>

              <div className="flex gap-3 pt-5 border-t border-slate-100 mt-5">
                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(false)}
                  className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-xs py-3.5 rounded-2xl border border-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#FF4C00] hover:bg-[#e04300] text-white font-black text-xs py-3.5 rounded-2xl shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Save Alerts
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminInventoryPage;
