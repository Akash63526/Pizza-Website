import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowPathIcon,
  MapPinIcon,
  PhoneIcon,
  ChevronDownIcon,
  EyeIcon,
  TruckIcon,
  FireIcon,
  ArchiveBoxIcon,
  NoSymbolIcon,
  BellAlertIcon,
  CurrencyRupeeIcon,
  UserCircleIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  FunnelIcon,
  ChevronRightIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid, XCircleIcon } from '@heroicons/react/24/solid';
import { orderApi } from '../../api/orderApi';
import { connectSocket, getSocket } from '../../services/socketService';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmtTime = (d) =>
  new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

const fmtAgo = (d) => {
  const mins = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

const fmtRupee = (n) => `\u20b9${Number(n || 0).toLocaleString('en-IN')}`;

// ─── Column Config ─────────────────────────────────────────────────────────────

const COLUMNS = [
  {
    key: 'ORDER_RECEIVED',
    label: 'Order Received',
    icon: ArchiveBoxIcon,
    accentColor: '#3B82F6',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    dot: 'bg-blue-500',
    ring: 'ring-blue-100',
    nextStatus: 'IN_KITCHEN',
    nextLabel: 'Move to Kitchen',
    emoji: '\ud83d\udccb',
  },
  {
    key: 'IN_KITCHEN',
    label: 'In Kitchen',
    icon: FireIcon,
    accentColor: '#F97316',
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    dot: 'bg-orange-500',
    ring: 'ring-orange-100',
    nextStatus: 'SENT_TO_DELIVERY',
    nextLabel: 'Send for Delivery',
    emoji: '\ud83c\udf55',
  },
  {
    key: 'SENT_TO_DELIVERY',
    label: 'Out for Delivery',
    icon: TruckIcon,
    accentColor: '#8B5CF6',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    dot: 'bg-violet-500',
    ring: 'ring-violet-100',
    nextStatus: 'DELIVERED',
    nextLabel: 'Mark Delivered',
    emoji: '\ud83d\udef5',
  },
  {
    key: 'DELIVERED',
    label: 'Delivered',
    icon: CheckCircleIcon,
    accentColor: '#22C55E',
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    dot: 'bg-green-500',
    ring: 'ring-green-100',
    nextStatus: null,
    nextLabel: null,
    emoji: '\u2705',
  },
  {
    key: 'CANCELLED',
    label: 'Cancelled',
    icon: NoSymbolIcon,
    accentColor: '#EF4444',
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
    dot: 'bg-red-500',
    ring: 'ring-red-100',
    nextStatus: null,
    nextLabel: null,
    emoji: '\u274c',
  },
];

const STATUS_CONFIG = Object.fromEntries(COLUMNS.map((c) => [c.key, c]));
const CARDS_PER_COL = 5;

// ─── Map DB Order ──────────────────────────────────────────────────────────────

const mapDbOrder = (dbOrder) => {
  const dateObj = dbOrder.createdAt ? new Date(dbOrder.createdAt) : new Date();
  const addr = dbOrder.deliveryAddress || {};
  const addressText = [addr.street, addr.city, addr.state, addr.zipCode]
    .filter(Boolean).join(', ') || 'Address not provided';

  const items = (dbOrder.items || []).map((it, idx) => ({
    id: `item-${idx}`,
    name: it.name || (it.pizzaId && it.pizzaId.name) || (it.isCustom ? 'Custom Pizza' : 'Signature Pizza'),
    spec: it.isCustom
      ? ('Custom \u2022 ' + ((it.pizzaConfig && it.pizzaConfig.base && it.pizzaConfig.base.name) || 'Custom Crust'))
      : ((it.pizzaConfig && it.pizzaConfig.base && it.pizzaConfig.base.name) || 'Standard'),
    qty: it.quantity || 1,
    price: it.price || 0,
    total: (it.price || 0) * (it.quantity || 1),
    image: it.image || (it.pizzaId && it.pizzaId.image) || null,
    isCustom: it.isCustom || false,
  }));

  const idSuffix = dbOrder._id
    ? dbOrder._id.toString().slice(-6).toUpperCase()
    : Math.floor(10000 + Math.random() * 90000);

  const customerName = (dbOrder.user && dbOrder.user.name) || addr.name || 'Customer';

  return {
    id: 'SS_ORD_' + idSuffix,
    rawId: dbOrder._id,
    customer: {
      name: customerName,
      email: (dbOrder.user && dbOrder.user.email) || '',
      phone: addr.phone || (dbOrder.user && dbOrder.user.phone) || '+91 98765 43210',
      initial: customerName.charAt(0).toUpperCase(),
    },
    createdAt: dateObj,
    timeStr: fmtTime(dateObj),
    dateStr: fmtDate(dateObj),
    status: dbOrder.status || 'ORDER_RECEIVED',
    total: dbOrder.totalAmount || 0,
    items,
    paymentMethod: dbOrder.paymentMethod || 'COD',
    paymentStatus: dbOrder.paymentStatus || 'PENDING',
    address: addressText,
    notes: dbOrder.notes || '',
  };
};

// ─── Seed Orders ──────────────────────────────────────────────────────────────

const NOW = Date.now();
const mk = (id, name, phone, email, mins, status, total, items, pay, payS, addr, notes) => ({
  id, rawId: null,
  customer: { name, email, phone, initial: name.charAt(0).toUpperCase() },
  createdAt: new Date(NOW - mins * 60000),
  timeStr: fmtTime(new Date(NOW - mins * 60000)),
  dateStr: fmtDate(new Date(NOW - mins * 60000)),
  status, total, items,
  paymentMethod: pay, paymentStatus: payS,
  address: addr, notes: notes || '',
});

const SEED_ORDERS = [
  mk('SS_ORD_84521','Aarav Sharma','+91 98765 11111','aarav@email.com',3,'ORDER_RECEIVED',599,[
    { id:'i1', name:'Peppy Paneer', spec:'Medium, Thin Crust', qty:2, price:249, total:498, image:'/images/Signature_Veg_Pizzas/Peppy_Paneer.jpg', isCustom:false },
    { id:'i2', name:'Garlic Breadsticks', spec:'Side Dish', qty:1, price:101, total:101, image:null, isCustom:false },
  ],'COD','PENDING','14, MG Road, Bengaluru - 560001','Extra chilli flakes'),
  mk('SS_ORD_84522','Priya Mehta','+91 98765 22222','priya@email.com',7,'ORDER_RECEIVED',429,[
    { id:'i3', name:'Farmhouse Supreme', spec:'Large, Classic Hand Tossed', qty:1, price:429, total:429, image:'/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg', isCustom:false },
  ],'ONLINE','PAID','32, Indiranagar, Bengaluru - 560038',''),
  mk('SS_ORD_84523','Ravi Kumar','+91 98765 33333','ravi@email.com',11,'ORDER_RECEIVED',328,[
    { id:'i4', name:'Margherita Classic', spec:'Medium, Pan Pizza', qty:1, price:299, total:299, image:'/images/Signature_Veg_Pizzas/Margherita_Classic.jpg', isCustom:false },
    { id:'i5', name:'Sprite 300ml', spec:'Chilled Beverage', qty:1, price:29, total:29, image:null, isCustom:false },
  ],'COD','PENDING','21, HSR Layout, Bengaluru - 560102',''),
  mk('SS_ORD_84515','David Lee','+91 98765 44444','david@email.com',18,'IN_KITCHEN',748,[
    { id:'i6', name:'Chicken Dominator', spec:'Large, Cheese Burst', qty:1, price:549, total:549, image:null, isCustom:false },
    { id:'i7', name:'Coca-Cola 750ml', spec:'Chilled Beverage', qty:2, price:60, total:120, image:null, isCustom:false },
    { id:'i8', name:'Choco Lava Cake', spec:'Dessert', qty:1, price:79, total:79, image:null, isCustom:false },
  ],'ONLINE','PAID','5, Koramangala, Bengaluru - 560034','Ring the bell twice'),
  mk('SS_ORD_84516','Emma Davis','+91 98765 55555','emma@email.com',23,'IN_KITCHEN',897,[
    { id:'i9', name:'BBQ Chicken Supreme', spec:'Large, Stuffed Crust', qty:2, price:399, total:798, image:null, isCustom:false },
    { id:'i10', name:'French Fries Peri Peri', spec:'Side', qty:1, price:99, total:99, image:null, isCustom:false },
  ],'ONLINE','PAID','8, JP Nagar, Bengaluru - 560078','Leave at door'),
  mk('SS_ORD_84505','Olivia Martinez','+91 98765 66666','olivia@email.com',32,'SENT_TO_DELIVERY',349,[
    { id:'i11', name:'Veg Extravaganza', spec:'Medium, Wheat Thin Crust', qty:1, price:349, total:349, image:'/images/Signature_Veg_Pizzas/Veg_Extravaganza.jpg', isCustom:false },
  ],'ONLINE','PAID','17, Whitefield, Bengaluru - 560066',''),
  mk('SS_ORD_84506','William Taylor','+91 98765 77777','william@email.com',38,'SENT_TO_DELIVERY',598,[
    { id:'i12', name:'Keema Do Pyaza', spec:'Large, Classic Hand Tossed', qty:1, price:429, total:429, image:null, isCustom:false },
    { id:'i13', name:'Orange Juice 500ml', spec:'Fresh Beverage', qty:2, price:84, total:169, image:null, isCustom:false },
  ],'COD','PENDING','11, Rajajinagar, Bengaluru - 560010',''),
  mk('SS_ORD_DB0321','Anjali Verma','+91 98765 88888','anjali@email.com',52,'DELIVERED',437,[
    { id:'i14', name:'Veggie Delight Pizza', spec:'Regular, Classic Crust', qty:1, price:249, total:249, image:'/images/Signature_Veg_Pizzas/Veg_Extravaganza.jpg', isCustom:false },
    { id:'i15', name:'Garlic Bread', spec:'Cheesy Garlic Bread', qty:1, price:148, total:148, image:null, isCustom:false },
    { id:'i16', name:'Coke 500ml', spec:'Chilled', qty:1, price:40, total:40, image:null, isCustom:false },
  ],'ONLINE','PAID','7, BTM Layout, Bengaluru - 560076',''),
  mk('SS_ORD_84480','Matthew Harris','+91 98765 99999','matthew@email.com',68,'CANCELLED',199,[
    { id:'i17', name:'Margherita Classic', spec:'Small, Hand Tossed', qty:1, price:199, total:199, image:'/images/Signature_Veg_Pizzas/Margherita_Classic.jpg', isCustom:false },
  ],'COD','PENDING','3, Banashankari, Bengaluru - 560050','Customer not reachable'),
];

// ─── Status Badge ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || { bg:'bg-gray-50', text:'text-gray-600', border:'border-gray-200', dot:'bg-gray-400', label: status };
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {cfg.label || status}
    </span>
  );
};

// ─── Pizza Image with emoji fallback ──────────────────────────────────────────

const PizzaImg = ({ src, name, size, className }) => {
  const [err, setErr] = React.useState(false);
  const sz = size || 'h-9 w-9';
  if (!src || err) {
    return <div className={`${sz} rounded-xl bg-orange-50 flex items-center justify-center text-lg flex-shrink-0 ${className || ''}`}>\ud83c\udf55</div>;
  }
  return <img src={src} alt={name || 'Item'} onError={() => setErr(true)} className={`${sz} rounded-xl object-cover flex-shrink-0 ${className || ''}`} />;
};

// ─── Order Card ───────────────────────────────────────────────────────────────

const OrderCard = ({ order, isSelected, onClick, onQuickAdvance, colConfig }) => {
  const isPaid = order.paymentStatus === 'PAID';
  const acc = colConfig.accentColor;

  return (
    <div
      onClick={onClick}
      className={`group relative bg-white rounded-2xl border-2 transition-all duration-200 cursor-pointer overflow-hidden select-none
        ${isSelected
          ? 'shadow-xl ring-2 ring-orange-300/30'
          : 'border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5'
        }`}
      style={isSelected ? { borderColor: '#FB923C', boxShadow: '0 8px 30px rgba(249,115,22,0.15)' } : {}}
    >
      {/* Top accent bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: acc }} />

      <div className="p-3.5">
        {/* Row 1: ID + Amount */}
        <div className="flex items-start justify-between mb-2.5">
          <div>
            <p className="text-[11px] font-black text-slate-800 tracking-wide">{order.id}</p>
            <p className="text-[9.5px] font-semibold text-slate-400 mt-0.5 flex items-center gap-1">
              <ClockIcon className="w-2.5 h-2.5 inline" /> {fmtAgo(order.createdAt)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-black text-slate-900">{fmtRupee(order.total)}</p>
            <span className={`text-[9px] font-black uppercase tracking-wide px-1.5 py-0.5 rounded-md mt-0.5 inline-block
              ${isPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
              {isPaid ? '\u2713 Paid' : order.paymentMethod}
            </span>
          </div>
        </div>

        {/* Row 2: Customer */}
        <div className="flex items-center gap-2 mb-2.5 pb-2.5 border-b border-slate-50">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-black flex-shrink-0 shadow-sm" style={{ backgroundColor: acc }}>
            {order.customer.initial}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-black text-slate-700 truncate">{order.customer.name}</p>
            <p className="text-[9px] font-semibold text-slate-400">{order.timeStr}</p>
          </div>
        </div>

        {/* Row 3: Items line-by-line */}
        <div className="space-y-1.5 mb-3">
          {order.items.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="flex-shrink-0 w-4 h-4 rounded text-white text-[8px] font-black flex items-center justify-center" style={{ backgroundColor: acc }}>
                  {item.qty}
                </span>
                <span className="text-[10px] font-semibold text-slate-700 truncate">{item.name}</span>
              </div>
              <span className="text-[9.5px] font-black text-slate-500 flex-shrink-0">{fmtRupee(item.total)}</span>
            </div>
          ))}
          {order.items.length > 3 && (
            <p className="text-[9px] font-bold text-slate-400 pl-5.5">+{order.items.length - 3} more</p>
          )}
        </div>

        {/* Quick advance button */}
        {colConfig.nextStatus && (
          <button
            onClick={(e) => { e.stopPropagation(); onQuickAdvance(order.id, colConfig.nextStatus); }}
            className="w-full text-[10px] font-black py-1.5 rounded-xl transition-all active:scale-95 border"
            style={{ backgroundColor: acc + '15', color: acc, borderColor: acc + '40' }}
          >
            {colConfig.nextLabel} \u2192
          </button>
        )}
      </div>
    </div>
  );
};

// ─── Detail Panel ──────────────────────────────────────────────────────────────

const OrderDetailPanel = ({ order, onClose, onUpdateStatus }) => {
  const [statusVal, setStatusVal] = useState(order ? order.status : 'ORDER_RECEIVED');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (order) setStatusVal(order.status);
  }, [order ? order.id : null]);

  if (!order) return null;

  const cfg = STATUS_CONFIG[order.status] || {};
  const acc = cfg.accentColor || '#FF6B00';
  const isPaid = order.paymentStatus === 'PAID';

  const handleUpdate = async () => {
    if (statusVal === order.status) return;
    setUpdating(true);
    await onUpdateStatus(order.id, statusVal);
    setUpdating(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-lg flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between" style={{ backgroundColor: acc + '10' }}>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-black text-slate-900">{order.id}</h3>
            <StatusBadge status={order.status} />
          </div>
          <p className="text-[10px] text-slate-500 font-semibold mt-1">{order.dateStr} \u00b7 {order.timeStr} \u00b7 {fmtAgo(order.createdAt)}</p>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-white/70 text-slate-400 hover:text-slate-700 transition-colors flex-shrink-0">
          <XMarkIcon className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">

        {/* Customer */}
        <div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Customer</p>
          <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-black flex-shrink-0 shadow-sm" style={{ backgroundColor: acc }}>
                {order.customer.initial}
              </div>
              <div>
                <p className="text-xs font-black text-slate-800">{order.customer.name}</p>
                <p className="text-[10px] font-semibold text-slate-500">{order.customer.phone}</p>
                {order.customer.email ? <p className="text-[9px] text-slate-400">{order.customer.email}</p> : null}
              </div>
            </div>
            <a href={'tel:' + order.customer.phone} className="p-2.5 rounded-xl text-white hover:opacity-90 transition-all shadow-sm active:scale-90" style={{ backgroundColor: acc }}>
              <PhoneIcon className="w-4 h-4 stroke-2" />
            </a>
          </div>
        </div>

        {/* Items */}
        <div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Order Items ({order.items.length})</p>
          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-slate-50/80 border border-slate-100 rounded-xl p-2.5">
                <PizzaImg src={item.image} name={item.name} size="h-9 w-9" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-slate-800 truncate">{item.name}</p>
                  <p className="text-[9px] font-semibold text-slate-400">{item.spec}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-black text-slate-700">{fmtRupee(item.total)}</p>
                  <p className="text-[9px] text-slate-400">\u00d7{item.qty} @ {fmtRupee(item.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment */}
        <div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Payment</p>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="font-semibold text-slate-500">Method</span>
              <span className="font-black text-slate-800">{order.paymentMethod === 'ONLINE' ? '\ud83d\udcb3 Online (Razorpay)' : '\ud83d\udcb5 Cash on Delivery'}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="font-semibold text-slate-500">Status</span>
              <span className={'font-black ' + (isPaid ? 'text-emerald-600' : 'text-amber-600')}>{isPaid ? '\u2713 Paid' : '\u23f3 Pending'}</span>
            </div>
            <div className="flex justify-between text-sm pt-1.5 border-t border-slate-100">
              <span className="font-black text-slate-700">Total</span>
              <span className="font-black text-orange-600 text-base">{fmtRupee(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Delivery Address</p>
          <div className="flex items-start gap-2 bg-slate-50 border border-slate-100 rounded-xl p-3">
            <MapPinIcon className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5 stroke-2" />
            <p className="text-[11px] font-semibold text-slate-600 leading-relaxed">{order.address}</p>
          </div>
        </div>

        {/* Notes */}
        {order.notes ? (
          <div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Order Notes</p>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-start gap-2">
              <DocumentTextIcon className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5 stroke-2" />
              <p className="text-[11px] font-semibold text-amber-800 italic leading-relaxed">"{order.notes}"</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 pt-4 border-t border-slate-100 space-y-3 bg-white flex-shrink-0">
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Update Order Status</p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <select
              value={statusVal}
              onChange={(e) => setStatusVal(e.target.value)}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 px-3 py-2.5 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 cursor-pointer pr-8"
            >
              <option value="ORDER_RECEIVED">\ud83d\udccb Order Received</option>
              <option value="IN_KITCHEN">\ud83c\udf55 In Kitchen</option>
              <option value="SENT_TO_DELIVERY">\ud83d\udef5 Out for Delivery</option>
              <option value="DELIVERED">\u2705 Delivered</option>
              <option value="CANCELLED">\u274c Cancelled</option>
            </select>
            <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none stroke-2" />
          </div>
          <button
            onClick={handleUpdate}
            disabled={statusVal === order.status || updating}
            className="bg-gradient-to-r from-orange-500 to-orange-600 disabled:from-slate-200 disabled:to-slate-300 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-md shadow-orange-100 hover:shadow-orange-200 active:scale-95 transition-all"
          >
            {updating ? <ArrowPathIcon className="w-4 h-4 animate-spin" /> : 'Update'}
          </button>
        </div>
        {STATUS_CONFIG[order.status] && STATUS_CONFIG[order.status].nextStatus ? (
          <button
            onClick={() => setStatusVal(STATUS_CONFIG[order.status].nextStatus)}
            className="w-full text-xs font-black py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 hover:bg-orange-100 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <ChevronRightIcon className="w-3.5 h-3.5 stroke-[3]" />
            Quick: {STATUS_CONFIG[order.status].nextLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState(SEED_ORDERS);
  const [selectedOrderId, setSelectedOrderId] = useState(SEED_ORDERS[0] ? SEED_ORDERS[0].id : null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [feed, setFeed] = useState([]);
  const [colExpanded, setColExpanded] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [socketConnected, setSocketConnected] = useState(false);
  const socketRef = useRef(null);

  const showToast = useCallback((message, type) => {
    setToast({ show: true, message, type: type || 'success' });
    const t = setTimeout(() => setToast(p => ({ ...p, show: false })), 3500);
    return () => clearTimeout(t);
  }, []);

  const fetchLiveOrders = useCallback(async (silent) => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    if (!silent) setIsLoading(true);
    try {
      const res = await orderApi.getAllOrders();
      const dbOrders = Array.isArray(res) ? res : (res && res.data ? res.data : []);
      if (dbOrders.length > 0) {
        const mapped = dbOrders.map(mapDbOrder);
        setOrders(prev => {
          const rawIds = new Set(mapped.map(m => m.rawId && m.rawId.toString()).filter(Boolean));
          const kept = prev.filter(p => !p.rawId || !rawIds.has(p.rawId.toString()));
          return [...mapped, ...kept];
        });
        setLastSync(new Date());
      }
    } catch (err) {
      if (!silent) showToast('Could not fetch live orders — showing demo data', 'error');
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchLiveOrders(false);
    const interval = setInterval(() => { if (!document.hidden) fetchLiveOrders(true); }, 10000);

    try {
      const socket = getSocket() || connectSocket();
      socketRef.current = socket;
      if (socket) {
        socket.emit('join_admin_room');
        setSocketConnected(socket.connected);
        socket.on('connect', () => setSocketConnected(true));
        socket.on('disconnect', () => setSocketConnected(false));
        const handler = () => fetchLiveOrders(true);
        socket.on('order_created', handler);
        socket.on('admin_order_update', handler);
        socket.on('order_paid', handler);
      }
    } catch (e) {}

    return () => {
      clearInterval(interval);
      const socket = socketRef.current;
      if (socket) {
        socket.off('order_created');
        socket.off('admin_order_update');
        socket.off('order_paid');
        socket.off('connect');
        socket.off('disconnect');
      }
    };
  }, [fetchLiveOrders]);

  const handleUpdateStatus = useCallback(async (orderId, newStatus) => {
    const target = orders.find(o => o.id === orderId);
    if (!target || target.status === newStatus) return;

    if (target.rawId) {
      try { await orderApi.updateOrderStatus(target.rawId, newStatus); } catch {}
    }

    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));

    const labels = {
      ORDER_RECEIVED: 'Order Received',
      IN_KITCHEN: 'Moved to Kitchen',
      SENT_TO_DELIVERY: 'Out for Delivery',
      DELIVERED: 'Delivered',
      CANCELLED: 'Cancelled',
    };

    setFeed(prev => [{
      id: 'feed-' + Date.now(),
      orderId,
      text: labels[newStatus] || newStatus,
      time: fmtTime(new Date()),
      type: newStatus === 'DELIVERED' ? 'success' : newStatus === 'CANCELLED' ? 'error' : newStatus === 'IN_KITCHEN' ? 'warning' : 'info',
    }, ...prev.slice(0, 11)]);

    showToast(orderId + ' \u2192 ' + (labels[newStatus] || newStatus), 'success');
  }, [orders, showToast]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return orders.filter(o =>
      (filterStatus === 'ALL' || o.status === filterStatus) &&
      (!q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.phone.includes(q) ||
        o.items.some(i => i.name.toLowerCase().includes(q))
      )
    );
  }, [orders, searchQuery, filterStatus]);

  const grouped = useMemo(() => {
    const g = {};
    COLUMNS.forEach(c => { g[c.key] = []; });
    filteredOrders.forEach(o => { if (g[o.status]) g[o.status].push(o); });
    Object.keys(g).forEach(k => g[k].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    return g;
  }, [filteredOrders]);

  const stats = useMemo(() => ({
    total: orders.length,
    active: (grouped['ORDER_RECEIVED'] ? grouped['ORDER_RECEIVED'].length : 0) +
            (grouped['IN_KITCHEN'] ? grouped['IN_KITCHEN'].length : 0) +
            (grouped['SENT_TO_DELIVERY'] ? grouped['SENT_TO_DELIVERY'].length : 0),
    revenue: orders.filter(o => o.paymentStatus === 'PAID').reduce((s, o) => s + o.total, 0),
  }), [orders, grouped]);

  const selectedOrder = useMemo(() => orders.find(o => o.id === selectedOrderId) || null, [orders, selectedOrderId]);

  return (
    <div className="bg-slate-100 min-h-screen pb-10">

      {/* Toast */}
      {toast.show && (
        <div className={'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-semibold transition-all ' +
          (toast.type === 'success' ? 'bg-white text-emerald-800 border-emerald-100' :
           toast.type === 'error' ? 'bg-red-50 text-red-800 border-red-100' :
           'bg-orange-50 text-orange-800 border-orange-100')}>
          {toast.type === 'success'
            ? <CheckCircleSolid className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            : toast.type === 'error'
            ? <XCircleIcon className="w-5 h-5 text-red-500 flex-shrink-0" />
            : <BellAlertIcon className="w-5 h-5 text-orange-500 flex-shrink-0" />
          }
          <span>{toast.message}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm mb-6">
        <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Live Order Pipeline</h1>
              <div className={'flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ' +
                (socketConnected ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-amber-50 border-amber-200 text-amber-700')}>
                <span className="relative flex h-2 w-2">
                  <span className={'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ' + (socketConnected ? 'bg-emerald-400' : 'bg-amber-400')} />
                  <span className={'relative inline-flex rounded-full h-2 w-2 ' + (socketConnected ? 'bg-emerald-500' : 'bg-amber-500')} />
                </span>
                {socketConnected ? 'Live (Socket Connected)' : 'Live (Polling 10s)'}
              </div>
              {stats.active > 0 && (
                <div className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                  {stats.active} Active
                </div>
              )}
            </div>
            <p className="text-xs font-semibold text-slate-400 mt-1">
              {lastSync ? ('Last synced ' + fmtAgo(lastSync)) : 'Syncing...'}
              {' \u00b7 '}
              {orders.length} total orders
              {' \u00b7 '}
              <span className="text-emerald-600 font-black">Revenue: {fmtRupee(stats.revenue)}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 stroke-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search active orders..."
                className="bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs font-semibold text-slate-700 placeholder-slate-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 w-52 transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <XMarkIcon className="w-3.5 h-3.5 stroke-2" />
                </button>
              )}
            </div>

            <div className="relative">
              <FunnelIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 stroke-2" />
              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
                className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-8 py-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-orange-400 cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                {COLUMNS.map(c => <option key={c.key} value={c.key}>{c.emoji} {c.label}</option>)}
              </select>
              <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none stroke-2" />
            </div>

            <button
              onClick={() => fetchLiveOrders(false)}
              disabled={isLoading}
              className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-600 hover:bg-white hover:border-orange-300 hover:text-orange-600 cursor-pointer active:scale-95 transition-all"
            >
              <ArrowPathIcon className={'w-3.5 h-3.5 stroke-2 ' + (isLoading ? 'animate-spin text-orange-500' : '')} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="px-6">
        {/* Summary Stats Row */}
        <div className="grid grid-cols-5 gap-3 mb-6">
          {COLUMNS.map(col => {
            const count = grouped[col.key] ? grouped[col.key].length : 0;
            const Icon = col.icon;
            const isActive = filterStatus === col.key;
            return (
              <button
                key={col.key}
                onClick={() => setFilterStatus(isActive ? 'ALL' : col.key)}
                className={'bg-white rounded-2xl p-4 text-left transition-all hover:shadow-lg active:scale-95 cursor-pointer border-2 ' +
                  (isActive ? 'shadow-lg' : 'border-transparent shadow-sm hover:border-slate-200')}
                style={isActive ? { borderColor: col.accentColor, boxShadow: '0 4px 20px ' + col.accentColor + '20' } : {}}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: col.accentColor + '18' }}>
                    <Icon className="w-5 h-5 stroke-2" style={{ color: col.accentColor }} />
                  </div>
                  <span className="text-2xl font-black" style={{ color: isActive ? col.accentColor : '#1E293B' }}>{count}</span>
                </div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-wide leading-tight">{col.label}</p>
                {isActive ? <p className="text-[9px] font-bold mt-0.5" style={{ color: col.accentColor }}>Filtering \u2713</p> : null}
              </button>
            );
          })}
        </div>

        {/* Main Layout */}
        <div className="flex gap-5 items-start">

          {/* Kanban Board */}
          <div className="flex-1 min-w-0 overflow-x-auto pb-4">
            <div className="flex gap-3" style={{ minWidth: '920px' }}>
              {COLUMNS.map(col => {
                const colOrders = grouped[col.key] || [];
                const isExpanded = colExpanded[col.key];
                const visible = isExpanded ? colOrders : colOrders.slice(0, CARDS_PER_COL);
                const hiddenCount = colOrders.length - CARDS_PER_COL;
                const Icon = col.icon;

                return (
                  <div key={col.key} className="flex-1 min-w-[185px] flex flex-col">
                    {/* Column Header */}
                    <div
                      className="rounded-2xl px-3.5 py-3 mb-3 flex items-center justify-between shadow-sm"
                      style={{ backgroundColor: col.accentColor + '12', border: '1.5px solid ' + col.accentColor + '30' }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center shadow-sm" style={{ backgroundColor: col.accentColor }}>
                          <Icon className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                        </div>
                        <div>
                          <p className="text-[9.5px] font-black uppercase tracking-widest" style={{ color: col.accentColor }}>{col.label}</p>
                          <p className="text-[9px] font-bold text-slate-500">{colOrders.length} order{colOrders.length !== 1 ? 's' : ''}</p>
                        </div>
                      </div>
                      <span className="text-xs font-black px-2 py-0.5 rounded-lg text-white shadow-sm" style={{ backgroundColor: col.accentColor }}>
                        {colOrders.length}
                      </span>
                    </div>

                    {/* Cards */}
                    <div className="flex flex-col gap-2.5 flex-1">
                      {visible.length === 0 ? (
                        <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center">
                          <p className="text-[10px] font-bold text-slate-300">No orders</p>
                          <p className="text-[9px] text-slate-200 mt-1">Empty stage</p>
                        </div>
                      ) : (
                        visible.map(order => (
                          <OrderCard
                            key={order.id}
                            order={order}
                            isSelected={selectedOrderId === order.id}
                            onClick={() => setSelectedOrderId(order.id)}
                            onQuickAdvance={handleUpdateStatus}
                            colConfig={col}
                          />
                        ))
                      )}

                      {colOrders.length > CARDS_PER_COL && (
                        <button
                          onClick={() => setColExpanded(prev => ({ ...prev, [col.key]: !isExpanded }))}
                          className="text-[10px] font-black py-2.5 rounded-xl border-2 border-dashed transition-all active:scale-95 cursor-pointer text-center"
                          style={isExpanded
                            ? { borderColor: '#CBD5E1', color: '#64748B', background: '#fff' }
                            : { borderColor: col.accentColor + '50', color: col.accentColor, background: col.accentColor + '08' }
                          }
                        >
                          {isExpanded ? '\u2191 Show less' : ('+ ' + hiddenCount + ' more order' + (hiddenCount !== 1 ? 's' : ''))}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel */}
          <div className="w-[295px] flex-shrink-0 sticky top-4 h-[calc(100vh-200px)] flex flex-col gap-4 overflow-hidden">

            <div className="flex-1 overflow-hidden min-h-0">
              {selectedOrder ? (
                <OrderDetailPanel
                  order={selectedOrder}
                  onClose={() => setSelectedOrderId(null)}
                  onUpdateStatus={handleUpdateStatus}
                />
              ) : (
                <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 h-full flex flex-col items-center justify-center gap-4 text-center p-8">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center">
                    <EyeIcon className="w-8 h-8 text-slate-300 stroke-1.5" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-300">No order selected</p>
                    <p className="text-[10px] font-semibold text-slate-300 mt-1">Click any order card to view details</p>
                  </div>
                </div>
              )}
            </div>

            {feed.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex-shrink-0 max-h-[180px] overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <BellAlertIcon className="w-3.5 h-3.5 text-orange-500 stroke-2" />
                    <p className="text-xs font-black text-slate-700">Activity Log</p>
                  </div>
                  <button onClick={() => setFeed([])} className="text-[9px] font-bold text-slate-400 hover:text-slate-600">Clear</button>
                </div>
                <div className="space-y-2.5 relative pl-4">
                  <div className="absolute left-1.5 top-1 bottom-1 w-px bg-slate-100" />
                  {feed.map(item => (
                    <div key={item.id} className="relative flex items-start gap-2">
                      <span className={'absolute -left-[14px] top-1 w-2 h-2 rounded-full flex-shrink-0 ring-2 ring-white ' +
                        (item.type === 'success' ? 'bg-emerald-500' : item.type === 'error' ? 'bg-red-500' : item.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500')} />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-700 leading-snug">
                          <span className="text-orange-600">{item.orderId}</span> \u2014 {item.text}
                        </p>
                        <p className="text-[9px] font-semibold text-slate-400">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrdersPage;
