import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Toast from '../../components/ui/Toast';
import { 
  CheckIcon, 
  ChevronDownIcon, 
  StarIcon, 
  PhoneIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/solid';
import { fetchMyOrders } from '../../features/order/orderSlice';

const formatDateTime = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) + ' • ' + 
         d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
};

const formatTimeOnly = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
};

const getDynamicMockOrders = () => {
  const now = Date.now();
  const d1 = new Date(now - 12 * 60 * 1000); // 12 mins ago
  const d2 = new Date(now - 45 * 60 * 1000); // 45 mins ago
  const d3 = new Date(now - 2 * 3600 * 1000); // 2 hours ago
  const d4 = new Date(now - 24 * 3600 * 1000); // 1 day ago
  const d5 = new Date(now - 48 * 3600 * 1000); // 2 days ago

  return [
    {
      id: 'SS_ORD_84521',
      date: formatDateTime(d2),
      status: 'Delivered',
      statusColor: 'text-green-600 bg-green-50',
      itemCount: 3,
      total: 437,
      itemsList: [
        { name: 'Veggie Delight Pizza', details: 'Regular | Classic Crust', qty: 1, price: 249, image: '/images/Signature_Veg_Pizzas/Veg_Extravaganza.jpg' },
        { name: 'Garlic Bread', details: 'Cheesy Garlic Bread', qty: 1, price: 148, image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg' },
        { name: 'Coke (500ml)', details: 'Chilled Soft Drink', qty: 1, price: 40, image: '/images/Beverages/Coco_cola.jpg' }
      ],
      payment: 'Online',
      tracking: [
        { status: 'Order Placed', date: formatDateTime(new Date(d2.getTime() - 40 * 60 * 1000)), desc: 'Your order has been received.', state: 'completed' },
        { status: 'In Kitchen', date: formatDateTime(new Date(d2.getTime() - 32 * 60 * 1000)), desc: 'Your order has been prepared.', state: 'completed' },
        { status: 'In Transit', date: formatDateTime(new Date(d2.getTime() - 18 * 60 * 1000)), desc: 'Your order is on the way.', state: 'completed' },
        { status: 'Delivered', date: formatDateTime(d2), desc: 'Your order was successfully delivered.', state: 'completed' }
      ],
      driver: { name: 'Rahul Sharma', rating: 4.8, status: 'Delivered', phone: '+91 98765 43210', avatar: 'https://i.pravatar.cc/100?img=11' },
      map: { minutes: 'Delivered', distance: '0 km', active: false },
      updates: [
        { time: formatTimeOnly(d2), text: 'Your order has been delivered successfully. Enjoy your hot food!' },
        { time: formatTimeOnly(new Date(d2.getTime() - 18 * 60 * 1000)), text: 'Your order has been picked up by Rahul Sharma.' },
        { time: formatTimeOnly(new Date(d2.getTime() - 32 * 60 * 1000)), text: 'Your order is being prepared in the kitchen.' }
      ]
    },
    {
      id: 'SS_ORD_83567',
      date: formatDateTime(d1),
      status: 'In Transit',
      statusColor: 'text-[#FF6B00] bg-orange-50',
      itemCount: 2,
      total: 349,
      itemsList: [
        { name: 'Pepperoni Feast Pizza', details: 'Regular | Classic Crust', qty: 1, price: 249, image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg' },
        { name: 'Cheesy Garlic Bread', details: 'Garlic Bread', qty: 1, price: 79, image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg' },
        { name: 'Coke (500ml)', details: 'Chilled Soft Drink', qty: 1, price: 21, image: '/images/Beverages/Coco_cola.jpg' }
      ],
      payment: 'Online',
      tracking: [
        { status: 'Order Placed', date: formatDateTime(new Date(d1.getTime() - 12 * 60 * 1000)), desc: 'Your order has been received.', state: 'completed' },
        { status: 'In Kitchen', date: formatDateTime(new Date(d1.getTime() - 7 * 60 * 1000)), desc: 'Your order is being prepared.', state: 'completed' },
        { status: 'In Transit', date: formatDateTime(d1), desc: 'Your order is on the way.', state: 'active' },
        { status: 'Delivered', date: 'Estimated: ' + formatTimeOnly(new Date(d1.getTime() + 15 * 60 * 1000)), desc: 'Your order will be delivered soon.', state: 'pending' }
      ],
      driver: { name: 'Rahul Sharma', rating: 4.8, status: 'On the way', phone: '+91 98765 43210', avatar: 'https://i.pravatar.cc/100?img=11' },
      map: { minutes: '8 mins away', distance: '1.2 km', active: true },
      updates: [
        { time: formatTimeOnly(d1), text: 'Your order has been picked up by Rahul Sharma.' },
        { time: formatTimeOnly(new Date(d1.getTime() - 7 * 60 * 1000)), text: 'Your order is being prepared in the kitchen.' }
      ]
    },
    {
      id: 'SS_ORD_82410',
      date: formatDateTime(d3),
      status: 'Delivered',
      statusColor: 'text-green-600 bg-green-50',
      itemCount: 4,
      total: 528,
      itemsList: [
        { name: 'Meat Lover Pizza', details: 'Pan Crust | Double Cheese', qty: 1, price: 399, image: '/images/Signature_Non-Veg_Pizzas/Meat_Lovers_Special.jpg' },
        { name: 'Farmhouse Pizza', details: 'Thin Crust', qty: 1, price: 129, image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg' }
      ],
      payment: 'Cash on Delivery',
      tracking: [
        { status: 'Order Placed', date: formatDateTime(new Date(d3.getTime() - 40 * 60 * 1000)), desc: 'Your order has been received.', state: 'completed' },
        { status: 'In Kitchen', date: formatDateTime(new Date(d3.getTime() - 35 * 60 * 1000)), desc: 'Your order is being prepared.', state: 'completed' },
        { status: 'In Transit', date: formatDateTime(new Date(d3.getTime() - 20 * 60 * 1000)), desc: 'Your order is on the way.', state: 'completed' },
        { status: 'Delivered', date: formatDateTime(d3), desc: 'Your order was successfully delivered.', state: 'completed' }
      ],
      driver: { name: 'Amit Kumar', rating: 4.7, status: 'Delivered', phone: '+91 99999 88888', avatar: 'https://i.pravatar.cc/100?img=12' },
      map: { minutes: 'Delivered', distance: '0 km', active: false },
      updates: [
        { time: formatTimeOnly(d3), text: 'Order delivered successfully. Cash payment received.' },
        { time: formatTimeOnly(new Date(d3.getTime() - 20 * 60 * 1000)), text: 'Order picked up by Amit Kumar.' }
      ]
    },
    {
      id: 'SS_ORD_81239',
      date: formatDateTime(d4),
      status: 'Cancelled',
      statusColor: 'text-red-600 bg-red-50',
      itemCount: 1,
      total: 259,
      itemsList: [
        { name: 'Margherita Pizza', details: 'Thin Crust', qty: 1, price: 199, image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg' },
        { name: 'Garlic Bread', details: 'Classic Garlic Bread', qty: 1, price: 60, image: '/images/Garlic_Breads_and_Sides/Garlic_Breadsticks.jpg' }
      ],
      payment: 'Online Refunded',
      tracking: [
        { status: 'Order Placed', date: formatDateTime(new Date(d4.getTime() - 5 * 60 * 1000)), desc: 'Your order has been received.', state: 'completed' },
        { status: 'Cancelled', date: formatDateTime(d4), desc: 'Your order was cancelled by customer.', state: 'cancelled' }
      ],
      driver: null,
      map: { minutes: 'Cancelled', distance: '0 km', active: false },
      updates: [
        { time: formatTimeOnly(d4), text: 'Order cancelled by customer. Online refund initiated successfully.' }
      ]
    },
    {
      id: 'SS_ORD_80311',
      date: formatDateTime(d5),
      status: 'Delivered',
      statusColor: 'text-green-600 bg-green-50',
      itemCount: 2,
      total: 199,
      itemsList: [
        { name: 'Veggie Delight Pizza', details: 'Classic Crust', qty: 1, price: 199, image: '/images/Signature_Veg_Pizzas/Veg_Extravaganza.jpg' }
      ],
      payment: 'Online',
      tracking: [
        { status: 'Order Placed', date: formatDateTime(new Date(d5.getTime() - 30 * 60 * 1000)), desc: 'Your order has been received.', state: 'completed' },
        { status: 'In Kitchen', date: formatDateTime(new Date(d5.getTime() - 25 * 60 * 1000)), desc: 'Your order is being prepared.', state: 'completed' },
        { status: 'In Transit', date: formatDateTime(new Date(d5.getTime() - 15 * 60 * 1000)), desc: 'Your order is on the way.', state: 'completed' },
        { status: 'Delivered', date: formatDateTime(d5), desc: 'Your order was successfully delivered.', state: 'completed' }
      ],
      driver: { name: 'Vikram Singh', rating: 4.6, status: 'Delivered', phone: '+91 99999 77777', avatar: 'https://i.pravatar.cc/100?img=13' },
      map: { minutes: 'Delivered', distance: '0 km', active: false },
      updates: [
        { time: formatTimeOnly(d5), text: 'Order delivered successfully by Vikram Singh.' }
      ]
    }
  ];
};

const mapDbOrderToUiOrder = (dbOrder, currentTime = Date.now(), simulatedStep = null) => {
  const statusMapping = {
    'ORDER_RECEIVED': { label: 'Order Placed', color: 'text-blue-600 bg-blue-50' },
    'IN_KITCHEN': { label: 'In Kitchen', color: 'text-amber-600 bg-amber-50' },
    'SENT_TO_DELIVERY': { label: 'In Transit', color: 'text-[#FF6B00] bg-orange-50' },
    'DELIVERED': { label: 'Delivered', color: 'text-green-600 bg-green-50' },
    'CANCELLED': { label: 'Cancelled', color: 'text-red-600 bg-red-50' }
  };
  
  // Real-time Date & Time calculation based on createdAt
  const dateObj = dbOrder.createdAt ? new Date(dbOrder.createdAt) : new Date();
  const orderTime = dateObj.getTime();
  const kitchenTime = new Date(orderTime + 5 * 60 * 1000);
  const transitTime = new Date(orderTime + 15 * 60 * 1000);
  const deliveryTime = new Date(orderTime + 30 * 60 * 1000);

  const formattedDate = formatDateTime(dateObj);
  const elapsedMinutes = Math.max(0, (currentTime - orderTime) / (60 * 1000));

  // Determine effective status (simulated override OR elapsed-time auto progression OR DB status)
  let effectiveStatus = dbOrder.status || 'ORDER_RECEIVED';

  if (simulatedStep && simulatedStep !== 'AUTO') {
    effectiveStatus = simulatedStep;
  } else if (effectiveStatus !== 'CANCELLED') {
    if (effectiveStatus === 'DELIVERED' || elapsedMinutes >= 30) {
      effectiveStatus = 'DELIVERED';
    } else if (effectiveStatus === 'SENT_TO_DELIVERY' || elapsedMinutes >= 15) {
      effectiveStatus = 'SENT_TO_DELIVERY';
    } else if (effectiveStatus === 'IN_KITCHEN' || elapsedMinutes >= 5) {
      effectiveStatus = 'IN_KITCHEN';
    } else {
      effectiveStatus = 'ORDER_RECEIVED';
    }
  }

  const statusInfo = statusMapping[effectiveStatus] || { label: effectiveStatus, color: 'text-gray-600 bg-gray-50' };

  // Address & Notes details
  const addr = dbOrder.deliveryAddress || {};
  const addressLine = addr.street || '101, Green Park Residency, MG Road';
  const fullAddress = [addr.street, addr.city, addr.state, addr.zipCode].filter(Boolean).join(', ') || '101, Green Park Residency, MG Road, Bengaluru - 560001';
  const phone = addr.phone || dbOrder.user?.phone || '+91 98765 43210';
  const addressLabel = addr.label || 'Home';
  const notes = dbOrder.notes || '';

  const total = dbOrder.totalAmount || 0;
  const deliveryFee = 39;
  const packagingFee = 30;
  const subtotal = Math.max(0, total - deliveryFee - packagingFee);

  const itemsList = (dbOrder.items || []).map(item => {
    if (item.isCustom) {
      const cfg = item.pizzaConfig || {};
      const detailsArray = [
        cfg.base?.name,
        cfg.sauce?.name,
        cfg.cheese?.name
      ].filter(Boolean);
      return {
        name: item.name || 'Custom Pizza',
        details: detailsArray.length > 0 ? detailsArray.join(' | ') : 'Custom Crust & Toppings',
        qty: item.quantity || 1,
        price: item.price || 0,
        image: item.image || '/images/Crust/Classic_Hand_Tossed.jpg'
      };
    } else {
      const pizza = item.pizzaId && typeof item.pizzaId === 'object' ? item.pizzaId : {};
      return {
        name: item.name || pizza.name || 'Signature Pizza',
        details: pizza.description || 'Delicious oven-baked pizza',
        qty: item.quantity || 1,
        price: item.price || 0,
        image: item.image || pizza.image || '/images/Signature_Veg_Pizzas/Veg_Extravaganza.jpg'
      };
    }
  });

  // Dynamic tracking steps state with real-time progression
  const tracking = [
    { 
      status: 'Order Placed', 
      date: formattedDate, 
      desc: 'Your order has been received.', 
      state: 'completed' 
    },
    { 
      status: 'In Kitchen', 
      date: ['SENT_TO_DELIVERY', 'DELIVERED'].includes(effectiveStatus) 
        ? formatDateTime(kitchenTime)
        : (effectiveStatus === 'IN_KITCHEN' 
            ? formatDateTime(kitchenTime) 
            : ('Estimated: ' + formatTimeOnly(kitchenTime))), 
      desc: ['SENT_TO_DELIVERY', 'DELIVERED'].includes(effectiveStatus)
        ? 'Your order was prepared and packed.'
        : (effectiveStatus === 'IN_KITCHEN'
            ? 'Your order is being prepared in the kitchen.'
            : 'Chef is preparing your order in the kitchen.'), 
      state: ['SENT_TO_DELIVERY', 'DELIVERED'].includes(effectiveStatus) 
        ? 'completed' 
        : 'active'
    },
    { 
      status: 'In Transit', 
      date: effectiveStatus === 'DELIVERED' 
        ? formatDateTime(transitTime)
        : (effectiveStatus === 'SENT_TO_DELIVERY' 
            ? formatDateTime(transitTime) 
            : ('Estimated: ' + formatTimeOnly(transitTime))), 
      desc: effectiveStatus === 'DELIVERED'
        ? 'Your order arrived at your delivery address.'
        : (effectiveStatus === 'SENT_TO_DELIVERY' 
            ? 'Your order is on the way with Rahul Sharma.' 
            : 'Your order will be picked up once prepared.'), 
      state: effectiveStatus === 'DELIVERED' 
        ? 'completed' 
        : (effectiveStatus === 'SENT_TO_DELIVERY' ? 'active' : 'pending') 
    },
    { 
      status: 'Delivered', 
      date: effectiveStatus === 'DELIVERED' 
        ? formatDateTime(deliveryTime) 
        : ('Estimated: ' + formatTimeOnly(deliveryTime)), 
      desc: effectiveStatus === 'DELIVERED' 
        ? 'Your order has been successfully delivered.' 
        : 'Estimated delivery at your doorstep.', 
      state: effectiveStatus === 'DELIVERED' ? 'completed' : 'pending' 
    }
  ];

  if (effectiveStatus === 'CANCELLED') {
    tracking[1] = { 
      status: 'Cancelled', 
      date: formatDateTime(new Date(orderTime + 2 * 60 * 1000)), 
      desc: 'Your order was cancelled.', 
      state: 'cancelled' 
    };
    tracking.splice(2); // remove subsequent steps
  }

  // Driver details
  let driver = null;
  if (effectiveStatus === 'DELIVERED') {
    driver = {
      name: 'Rahul Sharma',
      rating: 4.8,
      status: 'Delivered (Arrived)',
      phone: '+91 98765 43210',
      avatar: 'https://i.pravatar.cc/100?img=11'
    };
  } else if (effectiveStatus === 'SENT_TO_DELIVERY') {
    driver = {
      name: 'Rahul Sharma',
      rating: 4.8,
      status: 'On the way (Scooter)',
      phone: '+91 98765 43210',
      avatar: 'https://i.pravatar.cc/100?img=11'
    };
  } else if (effectiveStatus !== 'CANCELLED') {
    driver = {
      name: 'Rahul Sharma (Assigned)',
      rating: 4.8,
      status: effectiveStatus === 'IN_KITCHEN' ? 'Baking in kitchen' : 'Order received & queued',
      phone: '+91 98765 43210',
      avatar: 'https://i.pravatar.cc/100?img=11'
    };
  }

  // Map Details
  const map = {
    minutes: effectiveStatus === 'DELIVERED' ? 'Delivered' : (effectiveStatus === 'SENT_TO_DELIVERY' ? '8 mins away' : '15-20 mins (Kitchen)'),
    distance: effectiveStatus === 'DELIVERED' ? '0 km' : (effectiveStatus === 'SENT_TO_DELIVERY' ? '1.2 km' : '2.4 km'),
    active: effectiveStatus === 'SENT_TO_DELIVERY',
    address: addressLine
  };

  // Real-time Updates Feed Log
  const updates = [
    { time: formatTimeOnly(dateObj), text: 'Your order has been placed successfully.' }
  ];
  if (['IN_KITCHEN', 'SENT_TO_DELIVERY', 'DELIVERED'].includes(effectiveStatus)) {
    updates.unshift({ time: formatTimeOnly(kitchenTime), text: 'Your order is being prepared in the kitchen.' });
  }
  if (['SENT_TO_DELIVERY', 'DELIVERED'].includes(effectiveStatus)) {
    updates.unshift({ time: formatTimeOnly(transitTime), text: 'Your order has been picked up by Rahul Sharma.' });
  }
  if (effectiveStatus === 'DELIVERED') {
    updates.unshift({ time: formatTimeOnly(deliveryTime), text: 'Your order has been delivered successfully. Enjoy your hot food!' });
  }
  if (effectiveStatus === 'CANCELLED') {
    updates.unshift({ time: formatTimeOnly(new Date(orderTime + 2 * 60 * 1000)), text: 'Order cancelled. Refund initiated if paid online.' });
  }

  const idSuffix = dbOrder._id ? dbOrder._id.toString().substring(18).toUpperCase() : Math.floor(10000 + Math.random() * 90000);

  return {
    id: 'SS_ORD_' + idSuffix,
    date: formattedDate,
    status: statusInfo.label,
    statusColor: statusInfo.color,
    itemCount: (dbOrder.items || []).reduce((sum, item) => sum + (item.quantity || 1), 0),
    total,
    subtotal,
    deliveryFee,
    packagingFee,
    itemsList,
    payment: (dbOrder.paymentMethod === 'COD' || dbOrder.paymentStatus !== 'PAID') ? 'Cash on Delivery' : 'Online (Paid)',
    paymentStatus: dbOrder.paymentStatus || 'PENDING',
    paymentMethod: dbOrder.paymentMethod || 'ONLINE',
    razorpayOrderId: dbOrder.razorpayOrderId,
    addressLabel,
    addressLine,
    fullAddress,
    phone,
    notes,
    tracking,
    driver,
    map,
    updates,
    rawId: dbOrder._id,
    createdAt: dateObj,
    effectiveStatus
  };
};

const OrdersPage = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('order-history'); // 'order-history', 'live-tracking'
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [toast, setToast] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [simulationOverrides, setSimulationOverrides] = useState({});

  const { orders: dbOrders, isLoading } = useSelector((state) => state.order);

  // Re-render live elapsed tracking progression every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;

    dispatch(fetchMyOrders());
    // Auto-refresh orders every 30s so real-time status stays synced without flooding the server
    const interval = setInterval(() => {
      if (!document.hidden && localStorage.getItem('accessToken')) {
        dispatch(fetchMyOrders());
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [dispatch]);

  // Combine DB orders mapped to UI + dynamic mock fallback orders if DB is empty
  const ordersList = React.useMemo(() => {
    const mapped = (dbOrders || []).map(order => {
      const orderKey = order._id ? ('SS_ORD_' + order._id.toString().substring(18).toUpperCase()) : null;
      const simOverride = simulationOverrides[order._id] || simulationOverrides[orderKey] || null;
      return mapDbOrderToUiOrder(order, currentTime, simOverride);
    });

    if (mapped.length === 0) {
      return getDynamicMockOrders().map(order => {
        const simOverride = simulationOverrides[order.id];
        if (simOverride && simOverride !== 'AUTO') {
          const statusMapping = {
            'ORDER_RECEIVED': { label: 'Order Placed', color: 'text-blue-600 bg-blue-50' },
            'IN_KITCHEN': { label: 'In Kitchen', color: 'text-amber-600 bg-amber-50' },
            'SENT_TO_DELIVERY': { label: 'In Transit', color: 'text-[#FF6B00] bg-orange-50' },
            'DELIVERED': { label: 'Delivered', color: 'text-green-600 bg-green-50' }
          };
          const info = statusMapping[simOverride] || { label: simOverride, color: 'text-gray-600 bg-gray-50' };
          const tracking = [
            { status: 'Order Placed', date: order.tracking[0].date, desc: 'Your order has been received.', state: 'completed' },
            { 
              status: 'In Kitchen', 
              date: ['SENT_TO_DELIVERY', 'DELIVERED'].includes(simOverride) ? order.tracking[1].date : 'Baking in oven', 
              desc: 'Your order is being prepared in the kitchen.', 
              state: ['SENT_TO_DELIVERY', 'DELIVERED'].includes(simOverride) ? 'completed' : 'active' 
            },
            { 
              status: 'In Transit', 
              date: simOverride === 'DELIVERED' ? (order.tracking[2]?.date || 'Arrived') : (simOverride === 'SENT_TO_DELIVERY' ? 'Out for delivery' : 'Estimated soon'), 
              desc: 'Your order is on the way.', 
              state: simOverride === 'DELIVERED' ? 'completed' : (simOverride === 'SENT_TO_DELIVERY' ? 'active' : 'pending') 
            },
            { 
              status: 'Delivered', 
              date: simOverride === 'DELIVERED' ? order.date : 'Estimated soon', 
              desc: 'Your order has been successfully delivered.', 
              state: simOverride === 'DELIVERED' ? 'completed' : 'pending' 
            }
          ];
          return {
            ...order,
            status: info.label,
            statusColor: info.color,
            tracking,
            map: { ...order.map, active: simOverride === 'SENT_TO_DELIVERY' }
          };
        }
        return order;
      });
    }
    return mapped;
  }, [dbOrders, currentTime, simulationOverrides]);

  // Set default selected order ID to the latest order if not already selected
  useEffect(() => {
    if (ordersList.length > 0) {
      if (!selectedOrderId || !ordersList.some(o => o.id === selectedOrderId)) {
        setSelectedOrderId(ordersList[0].id);
      }
    }
  }, [ordersList, selectedOrderId]);

  // Retrieve the selected order object
  const currentOrder = ordersList.find(o => o.id === selectedOrderId) || ordersList[0];

  const handleSimulateStep = (orderId, step) => {
    setSimulationOverrides(prev => ({
      ...prev,
      [orderId]: step
    }));
    if (step === 'AUTO') {
      setToast('Switched to live automatic tracking mode');
    } else {
      const stepName = step.replace(/_/g, ' ').toLowerCase();
      setToast(`Simulating ${stepName} stage`);
    }
  };

  const handleOrderClick = (id) => {
    setSelectedOrderId(id);
    setToast(`Showing details for Order #${id}`);
  };

  const handleReorder = () => {
    setToast('Reordering your favorites! Items added to cart.');
  };

  const handleContactSupport = () => {
    setToast('Connecting you with SliceSprint support...');
  };

  const handleCallDriver = (name) => {
    setToast(`Calling delivery partner ${name}...`);
  };

  return (
    <div className="bg-white min-h-screen pb-16 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Tabs Header */}
        <div className="flex border-b border-gray-100 mt-4 mb-8">
          <button 
            onClick={() => setActiveTab('order-history')}
            className={`px-6 py-3.5 text-[14.5px] font-black tracking-wide border-b-3 transition-all ${
              activeTab === 'order-history' 
                ? 'border-[#FF6B00] text-[#FF6B00]' 
                : 'border-transparent text-gray-400 hover:text-gray-900'
            }`}
          >
            Order History
          </button>
          <button 
            onClick={() => setActiveTab('live-tracking')}
            className={`px-6 py-3.5 text-[14.5px] font-black tracking-wide border-b-3 transition-all ${
              activeTab === 'live-tracking' 
                ? 'border-[#FF6B00] text-[#FF6B00]' 
                : 'border-transparent text-gray-400 hover:text-gray-900'
            }`}
          >
            Live Tracking
          </button>
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Your Orders sidebar list & promos (5/12 width) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Your Orders box */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[18px] sm:text-[20px] font-black text-gray-900 tracking-tight">Your Orders</h2>
                <div className="relative">
                  <select className="appearance-none bg-gray-50 border border-gray-100 text-gray-700 text-[12px] font-extrabold py-1.5 pl-3 pr-8 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 cursor-pointer">
                    <option>All Orders</option>
                    <option>Active</option>
                    <option>Delivered</option>
                  </select>
                  <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none stroke-[2.5]" />
                </div>
              </div>

              {/* Orders flex stack list */}
              <div className="space-y-4">
                {ordersList.map((order) => {
                  const isSelected = selectedOrderId === order.id;
                  return (
                    <div 
                      key={order.id}
                      onClick={() => handleOrderClick(order.id)}
                      className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex gap-4 ${
                        isSelected 
                          ? 'border-[#FF6B00] bg-orange-50/5 shadow-sm' 
                          : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      {/* Left circular/rounded image of the first item in the order */}
                      <div className="h-16 w-16 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 flex-shrink-0">
                        <img 
                          src={order.itemsList[0]?.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80'} 
                          alt={order.id} 
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Detail details */}
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[14px] font-black text-gray-900 truncate">{order.id}</span>
                          <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wide ${order.statusColor}`}>
                            {order.status}
                          </span>
                        </div>
                        <span className="text-[11.5px] font-semibold text-gray-400 block mb-1">{order.date}</span>
                        <div className="flex justify-between items-center mt-2.5">
                          <span className="text-[12px] font-bold text-gray-400">{order.itemCount} {order.itemCount === 1 ? 'Item' : 'Items'}</span>
                          <span className="text-[14px] font-black text-gray-950">₹{order.total}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Load More button */}
              <button className="w-full mt-5 border border-[#FF6B00] text-[#FF6B00] bg-transparent hover:bg-orange-50/15 py-3 rounded-2xl text-[13px] font-black transition-all active:scale-95">
                Load More Orders
              </button>
            </div>

            {/* Promo Reorder card */}
            <div className="bg-[#FAF3E8]/80 border border-[#FAF3E8] rounded-3xl p-6 flex flex-row items-center justify-between gap-4 overflow-hidden relative shadow-[0_8px_30px_rgba(0,0,0,0.01)] group">
              <div className="z-10 w-[60%] flex flex-col justify-center">
                <h3 className="text-[17px] font-black text-gray-900 tracking-tight mb-1">Love our food?</h3>
                <p className="text-[11.5px] font-bold text-gray-500 mb-4 leading-normal">Reorder your favorites in one click!</p>
                <button 
                  onClick={handleReorder}
                  className="bg-[#FF6B00] hover:bg-[#e66000] text-white px-5 py-2.5 rounded-2xl font-black text-[12px] shadow-sm active:scale-95 transition-all self-start"
                >
                  Reorder Now
                </button>
              </div>
              <div className="w-[40%] h-full flex items-center justify-end relative">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" 
                  alt="Promo food bag" 
                  className="w-24 h-24 object-contain opacity-90 group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
            </div>

            {/* Need Help support card */}
            <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.01)] flex items-center gap-5">
              <div className="h-12 w-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 text-xl font-bold flex-shrink-0 shadow-inner">
                🎧
              </div>
              <div className="flex-grow">
                <h4 className="text-[14px] font-black text-gray-900 tracking-tight">Need Help?</h4>
                <p className="text-[11.5px] font-semibold text-gray-400">We're here for you</p>
              </div>
              <button 
                onClick={handleContactSupport}
                className="border border-gray-200 text-gray-700 hover:border-gray-300 bg-transparent px-5 py-2.5 rounded-2xl text-[12px] font-black transition-all active:scale-95"
              >
                Contact Support
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: Order Details, Stepped Timeline, Delivery partner, Maps & Socket Feeds (7/12 width) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Order Details box */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
              <div className="flex justify-between items-start border-b border-gray-50 pb-4 mb-4">
                <div>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Order ID</span>
                  <span className="text-[18px] font-black text-gray-950 block tracking-tight">{currentOrder.id}</span>
                  <span className="text-[11.5px] font-semibold text-gray-400 block mt-0.5">{currentOrder.date}</span>
                </div>
                <div className="text-right">
                  <span className={`text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wide block ${currentOrder.statusColor} mb-2`}>
                    {currentOrder.status}
                  </span>
                  <span className="text-[12px] font-bold text-gray-400 block">Payment: <strong className="text-gray-900 font-extrabold">{currentOrder.payment}</strong></span>
                  <span className="text-[12px] font-bold text-gray-400 block mt-0.5">Total: <strong className="text-[#FF6B00] font-black text-[14.5px]">₹{currentOrder.total}</strong></span>
                </div>
              </div>

              {/* Items lists */}
              <div className="space-y-3.5">
                {currentOrder.itemsList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-gray-50/20 rounded-2xl p-3 border border-gray-50/50">
                    <div className="h-12 w-12 rounded-xl overflow-hidden border border-gray-100 bg-white flex-shrink-0">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="text-[13px] font-black text-gray-900 truncate leading-tight mb-0.5">{item.name}</h4>
                      <p className="text-[11px] font-semibold text-gray-400 leading-normal">{item.details}</p>
                    </div>
                    <div className="text-right flex-shrink-0 flex flex-row items-center gap-6">
                      <span className="text-[12px] font-bold text-gray-400">{item.qty}</span>
                      <span className="text-[13.5px] font-black text-gray-900">₹{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Real-time Delivery Address & Order Notes Details */}
              <div className="mt-5 pt-4 border-t border-gray-100 space-y-3">
                <div className="flex items-start gap-3 bg-gray-50/60 p-3.5 rounded-2xl border border-gray-100/80">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center text-[#FF6B00] flex-shrink-0 mt-0.5 shadow-sm">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#FF6B00] bg-orange-50 px-2 py-0.5 rounded-md">
                        {currentOrder.addressLabel || 'Delivery Address'}
                      </span>
                      {currentOrder.phone && (
                        <span className="text-[11px] font-bold text-gray-500">
                          • {currentOrder.phone}
                        </span>
                      )}
                    </div>
                    <p className="text-[12.5px] font-bold text-gray-800 leading-snug mt-1">
                      {currentOrder.fullAddress || currentOrder.map?.address || '101, Green Park Residency, MG Road, Bengaluru - 560001'}
                    </p>
                    {currentOrder.notes && (
                      <p className="text-[11.5px] font-medium text-amber-800 bg-amber-50/80 border border-amber-200/50 px-2.5 py-1 rounded-lg mt-2 inline-block">
                        📝 Delivery Note: {currentOrder.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bill Breakdown Summary */}
                <div className="bg-[#FAFBFD] p-3.5 rounded-2xl border border-gray-100/70 text-xs space-y-2">
                  <div className="flex justify-between text-gray-500 font-semibold">
                    <span>Items Subtotal</span>
                    <span className="font-bold text-gray-800">₹{currentOrder.subtotal || Math.max(0, currentOrder.total - 69)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-semibold">
                    <span>Delivery Fee + Packaging</span>
                    <span className="font-bold text-gray-800">₹{currentOrder.deliveryFee || 39} + ₹{currentOrder.packagingFee || 30}</span>
                  </div>
                  <div className="flex justify-between text-[13.5px] font-black text-gray-950 pt-2 border-t border-gray-200/70">
                    <span>Total Amount</span>
                    <span className="text-[#FF6B00] text-[15px]">₹{currentOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Tracking Status Timeline */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-[16px] sm:text-[17px] font-black text-gray-900 tracking-tight flex items-center gap-2">
                    Live Tracking
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                  </h3>
                  <p className="text-[11.5px] font-semibold text-emerald-600 mt-0.5">
                    ● Real-Time Progress: <strong className="text-gray-900 font-black">{currentOrder.status}</strong>
                  </p>
                </div>

                {/* Quick Simulation / Real-Time Selector */}
                <div className="flex items-center gap-1 bg-gray-100/90 p-1 rounded-xl self-start sm:self-auto text-[11px] font-bold">
                  <button
                    onClick={() => handleSimulateStep(currentOrder.id, 'AUTO')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      (!simulationOverrides[currentOrder.id] || simulationOverrides[currentOrder.id] === 'AUTO')
                        ? 'bg-white shadow-sm text-[#FF6B00] font-black'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                    title="Real-time automatic progression based on elapsed time"
                  >
                    ⚡ Auto Live
                  </button>
                  <button
                    onClick={() => handleSimulateStep(currentOrder.id, 'IN_KITCHEN')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      simulationOverrides[currentOrder.id] === 'IN_KITCHEN'
                        ? 'bg-white shadow-sm text-amber-600 font-black'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                    title="Simulate In Kitchen state"
                  >
                    👨‍🍳 Kitchen
                  </button>
                  <button
                    onClick={() => handleSimulateStep(currentOrder.id, 'SENT_TO_DELIVERY')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      simulationOverrides[currentOrder.id] === 'SENT_TO_DELIVERY'
                        ? 'bg-white shadow-sm text-[#FF6B00] font-black'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                    title="Simulate In Transit state"
                  >
                    🛵 Transit
                  </button>
                  <button
                    onClick={() => handleSimulateStep(currentOrder.id, 'DELIVERED')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      simulationOverrides[currentOrder.id] === 'DELIVERED'
                        ? 'bg-white shadow-sm text-green-600 font-black'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                    title="Simulate Delivered state"
                  >
                    ✅ Delivered
                  </button>
                </div>
              </div>
              
              <div className="relative pl-8 space-y-8">
                {/* Vertical connecting line */}
                <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-gray-100"></div>

                {currentOrder.tracking.map((track, trackIdx) => {
                  let circleColor = 'border-gray-200 bg-white text-gray-300';
                  let textColor = 'text-gray-400';
                  let badgeStyle = 'text-gray-400 bg-gray-50 border border-gray-100';
                  let checkIcon = null;

                  if (track.state === 'completed') {
                    circleColor = 'border-[#22C55E] bg-[#22C55E] text-white shadow-sm';
                    textColor = 'text-gray-800 font-bold';
                    badgeStyle = 'text-emerald-700 bg-emerald-50 border border-emerald-100 font-bold';
                    checkIcon = <CheckIcon className="w-3.5 h-3.5 text-white stroke-[3.5]" />;
                  } else if (track.state === 'active') {
                    circleColor = 'border-[#FF6B00] bg-orange-500 text-white ring-4 ring-orange-100 shadow-md animate-pulse';
                    textColor = 'text-[#FF6B00] font-black';
                    badgeStyle = 'text-orange-700 bg-orange-50 border border-orange-200 font-black animate-pulse';
                    checkIcon = <div className="h-2 w-2 rounded-full bg-white" />;
                  } else if (track.state === 'cancelled') {
                    circleColor = 'border-red-500 bg-red-500 text-white shadow-sm';
                    textColor = 'text-red-700 font-bold';
                    badgeStyle = 'text-red-700 bg-red-50 border border-red-100';
                    checkIcon = <span className="text-[10px] font-black">✕</span>;
                  }

                  return (
                    <div key={trackIdx} className="relative flex flex-col md:flex-row md:items-center justify-between gap-2.5 group">
                      {/* Stepper node circle */}
                      <div className={`absolute -left-10 h-6 w-6 rounded-full border-2 flex items-center justify-center z-10 transition-all ${circleColor}`}>
                        {checkIcon}
                      </div>

                      {/* Details text */}
                      <div className="text-left">
                        <span className={`text-[13px] font-black tracking-wide block ${
                          track.state === 'active' ? 'text-[#FF6B00]' : textColor
                        }`}>
                          {track.status}
                        </span>
                        <span className="text-[11.5px] font-medium text-gray-400 block mt-0.5">{track.desc}</span>
                      </div>

                      {/* Date details */}
                      <div className="md:text-right flex-shrink-0">
                        <span className={`text-[11px] px-2.5 py-1 rounded-md ${badgeStyle}`}>
                          {track.date}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Delivery Partner details card */}
            {currentOrder.driver && (
              <div className="bg-[#FFFDFB] border border-orange-100/50 rounded-3xl p-5 shadow-[0_15px_40px_rgba(0,0,0,0.01)] flex items-center gap-4">
                <div className="h-12 w-12 rounded-full overflow-hidden border border-orange-100 flex-shrink-0 shadow-sm">
                  <img src={currentOrder.driver.avatar} alt={currentOrder.driver.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Delivery Partner</span>
                  <div className="flex items-center gap-2">
                    <h4 className="text-[14px] font-black text-gray-900 truncate leading-none">{currentOrder.driver.name}</h4>
                    <div className="flex items-center gap-0.5 bg-yellow-50 px-1.5 py-0.5 rounded text-[10px] font-black text-yellow-700">
                      <StarIcon className="w-3 h-3 text-yellow-400" />
                      <span>{currentOrder.driver.rating}</span>
                    </div>
                  </div>
                  <span className="text-[11.5px] font-bold text-[#FF6B00] block mt-1">{currentOrder.driver.status}</span>
                </div>
                <button 
                  onClick={() => handleCallDriver(currentOrder.driver.name)}
                  className="h-10 w-10 bg-[#FF6B00] hover:bg-[#e66000] text-white rounded-full flex items-center justify-center shadow-md shadow-orange-500/10 active:scale-90 transition-all flex-shrink-0"
                >
                  <PhoneIcon className="w-4.5 h-4.5 text-white" strokeWidth={3} />
                </button>
              </div>
            )}

            {/* Map / Route Tracking Card */}
            {currentOrder.map && currentOrder.driver && (
              <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.015)] relative h-[220px]">
                {/* Real-looking SVG grid route mockup */}
                <div className="absolute inset-0 bg-gray-50 flex items-center justify-center">
                  <svg className="w-full h-[150%] object-cover opacity-80" preserveAspectRatio="none" viewBox="0 0 400 200">
                    {/* Grid Lines */}
                    <path d="M 0,20 L 400,20 M 0,60 L 400,60 M 0,100 L 400,100 M 0,140 L 400,140 M 0,180 L 400,180" fill="none" stroke="#E2E8F0" strokeWidth="1" />
                    <path d="M 40,0 L 40,200 M 120,0 L 120,200 M 200,0 L 200,200 M 280,0 L 280,200 M 360,0 L 360,200" fill="none" stroke="#E2E8F0" strokeWidth="1" />
                    
                    {/* Map roads paths */}
                    <path d="M 50,150 Q 150,170 200,100 T 350,70" fill="none" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
                    
                    {/* Highlighted Driver route path */}
                    {currentOrder.map.active ? (
                      <path d="M 50,150 Q 150,170 200,100" fill="none" stroke="#FF6B00" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
                    ) : (
                      <path d="M 50,150 Q 150,170 200,100 T 350,70" fill="none" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
                    )}

                    {/* Source Driver Pin (Scooter or Circle) */}
                    {currentOrder.map.active ? (
                      <circle cx="200" cy="100" r="10" fill="#FF6B00" className="animate-ping" />
                    ) : null}
                    <circle cx={currentOrder.map.active ? "200" : "350"} cy={currentOrder.map.active ? "100" : "70"} r="7" fill={currentOrder.map.active ? "#FF6B00" : "#22C55E"} />
                    <circle cx={currentOrder.map.active ? "200" : "350"} cy={currentOrder.map.active ? "100" : "70"} r="3" fill="white" />
                    
                    {/* Destination Pin */}
                    <circle cx="50" cy="150" r="7" fill="#EF4444" />
                    <circle cx="50" cy="150" r="3" fill="white" />
                  </svg>
                </div>

                {/* Scooter Overlay Banner */}
                {currentOrder.map.active && (
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-100 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3.5 animate-bounce duration-1000">
                    <span className="text-2xl">🛵</span>
                    <div className="text-left">
                      <span className="text-[13px] font-black text-gray-900 block leading-tight">{currentOrder.map.minutes}</span>
                      <span className="text-[10px] font-bold text-gray-400 block mt-0.5">{currentOrder.map.distance}</span>
                    </div>
                  </div>
                )}

                {/* Destination banner if delivered */}
                {!currentOrder.map.active && (
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-100 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3.5">
                    <span className="text-2xl">📍</span>
                    <div className="text-left">
                      <span className="text-[13px] font-black text-gray-900 block leading-tight">{currentOrder.status}</span>
                      <span className="text-[10px] font-bold text-gray-400 block mt-0.5">{currentOrder.map?.address || currentOrder.addressLine || 'MG Road, Bengaluru'}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Live Updates socket feed logs */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-[15px] sm:text-[16px] font-black text-gray-900 tracking-tight">Live Updates</h3>
                <div className="flex items-center gap-1.5 text-green-500 font-extrabold text-[12px]">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span>Socket connected</span>
                </div>
              </div>

              {/* Feed lists */}
              <div className="space-y-4">
                {currentOrder.updates.map((upd, updIdx) => (
                  <div key={updIdx} className="flex gap-4 items-start bg-gray-50/40 rounded-2xl p-3.5 border border-gray-50/40">
                    <span className="text-[11.5px] font-bold text-gray-400 bg-white border border-gray-100 px-2 py-0.5 rounded shadow-sm flex-shrink-0">
                      {upd.time}
                    </span>
                    <p className="text-[12.5px] font-semibold text-gray-600 text-left leading-normal flex-grow">
                      {upd.text}
                    </p>
                    <span className="h-5 w-5 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-3 h-3 text-[#22C55E] stroke-[3]" />
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </div>
  );
};

export default OrdersPage;
