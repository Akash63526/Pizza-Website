import React, { useState, useEffect, useMemo } from 'react';
import { 
  Cog6ToothIcon,
  CreditCardIcon,
  ListBulletIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
  ServerIcon,
  PencilIcon,
  ChevronDownIcon,
  CheckCircleIcon,
  XMarkIcon,
  ArrowPathIcon,
  ClockIcon,
  ComputerDesktopIcon,
  LockClosedIcon,
  ShieldExclamationIcon,
  BellAlertIcon,
  ArrowDownTrayIcon,
  PlusIcon,
  TrashIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckIcon,
  MagnifyingGlassIcon,
  BuildingStorefrontIcon,
  MapPinIcon,
  EyeIcon,
  BanknotesIcon,
  ReceiptPercentIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline';

// ─── Default Categories & Low Stock Thresholds with Authentic Project Images ───
const INITIAL_THRESHOLDS = [
  { 
    id: 'pizza_base', 
    name: 'Pizza Base', 
    image: '/images/Crust/Pan_Pizza.jpg',
    threshold: 34, 
    unit: 'units', 
    emailNotification: true, 
    notifyEmails: ['admin@slicesprint.com', 'inventory@slicesprint.com'], 
    max: 100, 
    badgeType: 'orange' 
  },
  { 
    id: 'sauce', 
    name: 'Sauce', 
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    threshold: 5, 
    unit: 'kg', 
    emailNotification: true, 
    notifyEmails: ['admin@slicesprint.com', 'kitchen@slicesprint.com'], 
    max: 50, 
    badgeType: 'orange' 
  },
  { 
    id: 'cheese', 
    name: 'Cheese', 
    image: '/images/Crust/chesse_Burst.jpg',
    threshold: 10, 
    unit: 'kg', 
    emailNotification: true, 
    notifyEmails: ['admin@slicesprint.com', 'kitchen@slicesprint.com'], 
    max: 50, 
    badgeType: 'orange' 
  },
  { 
    id: 'veggies', 
    name: 'Veggies', 
    image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    threshold: 8, 
    unit: 'kg', 
    emailNotification: true, 
    notifyEmails: ['inventory@slicesprint.com'], 
    max: 50, 
    badgeType: 'orange' 
  },
  { 
    id: 'meat', 
    name: 'Meat', 
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    threshold: 6, 
    unit: 'kg', 
    emailNotification: false, 
    notifyEmails: ['inventory@slicesprint.com'], 
    max: 50, 
    badgeType: 'orange' 
  },
  { 
    id: 'sides', 
    name: 'Sides & Breadsticks', 
    image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
    threshold: 15, 
    unit: 'units', 
    emailNotification: true, 
    notifyEmails: ['admin@slicesprint.com'], 
    max: 60, 
    badgeType: 'orange' 
  },
  { 
    id: 'drinks', 
    name: 'Beverages & Soda', 
    image: '/images/Beverages/Coco_cola.jpg',
    threshold: 24, 
    unit: 'bottles', 
    emailNotification: false, 
    notifyEmails: ['beverages@slicesprint.com'], 
    max: 100, 
    badgeType: 'orange' 
  },
  { 
    id: 'packaging', 
    name: 'Delivery Pizza Boxes', 
    image: '/images/Crust/Classic_Hand_Tossed.jpg',
    threshold: 50, 
    unit: 'boxes', 
    emailNotification: true, 
    notifyEmails: ['dispatch@slicesprint.com'], 
    max: 200, 
    badgeType: 'red' 
  },
  { 
    id: 'desserts', 
    name: 'Desserts & Sweets', 
    image: '/images/Desserts/Choco_Lava_Cake.jpg',
    threshold: 10, 
    unit: 'units', 
    emailNotification: true, 
    notifyEmails: ['kitchen@slicesprint.com'], 
    max: 50, 
    badgeType: 'orange' 
  },
  { 
    id: 'spices', 
    name: 'Spices & Herbs', 
    image: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg',
    threshold: 5, 
    unit: 'kg', 
    emailNotification: false, 
    notifyEmails: ['inventory@slicesprint.com'], 
    max: 40, 
    badgeType: 'red' 
  }
];

// ─── Default Outlets / Branches List for General Settings ───
const INITIAL_OUTLETS = [
  {
    id: 'OUT_01',
    name: 'SliceSprint Bengaluru Flagship',
    zone: 'Indiranagar',
    address: '12th Main Rd, Indiranagar, Bengaluru, KA 560038',
    phone: '+91 98765 43210',
    deliveryTime: '25-30 mins',
    status: 'Active',
    image: '/images/Crust/Pan_Pizza.jpg'
  },
  {
    id: 'OUT_02',
    name: 'Koramangala Kitchen Hub',
    zone: 'Koramangala',
    address: '80 Feet Rd, 4th Block, Koramangala, Bengaluru, KA 560034',
    phone: '+91 98765 43211',
    deliveryTime: '20-25 mins',
    status: 'Active',
    image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg'
  },
  {
    id: 'OUT_03',
    name: 'Whitefield Express Store',
    zone: 'Whitefield',
    address: 'ITPL Main Rd, Whitefield, Bengaluru, KA 560066',
    phone: '+91 98765 43212',
    deliveryTime: '30-35 mins',
    status: 'Active',
    image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg'
  },
  {
    id: 'OUT_04',
    name: 'HSR Layout Sector 2 Outlet',
    zone: 'HSR Layout',
    address: '27th Main Rd, Sector 2, HSR Layout, Bengaluru, KA 560102',
    phone: '+91 98765 43213',
    deliveryTime: '25-30 mins',
    status: 'Active',
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg'
  },
  {
    id: 'OUT_05',
    name: 'Jayanagar 4th Block Hub',
    zone: 'Jayanagar',
    address: '11th Main Rd, 4th Block, Jayanagar, Bengaluru, KA 560011',
    phone: '+91 98765 43214',
    deliveryTime: '20-25 mins',
    status: 'Active',
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg'
  }
];

// ─── Default Audit Activity Logs with User Avatars ───
const INITIAL_AUDIT_LOGS = [
  { 
    id: 1, 
    action: 'Updated Pizza Base threshold to 34 units', 
    user: 'Alex Johnson (Admin)', 
    email: 'admin@slicesprint.com',
    avatar: '/images/Reviews/user_1.png', 
    ip: '192.168.1.15', 
    time: '18 May 2025 04:30 PM' 
  },
  { 
    id: 2, 
    action: 'Cleared application & route cache', 
    user: 'Emma Watson (SuperAdmin)', 
    email: 'emma@slicesprint.com',
    avatar: '/images/Reviews/user_2.png', 
    ip: '192.168.1.15', 
    time: '18 May 2025 04:15 PM' 
  },
  { 
    id: 3, 
    action: 'Updated GST rate to 18% and delivery charge to ₹39', 
    user: 'Michael Brown (Finance)', 
    email: 'michael@slicesprint.com',
    avatar: '/images/Reviews/user_3.png', 
    ip: '192.168.1.22', 
    time: '18 May 2025 03:40 PM' 
  },
  { 
    id: 4, 
    action: 'Enabled UPI QR payments via Razorpay Gateway', 
    user: 'Alex Johnson (Admin)', 
    email: 'admin@slicesprint.com',
    avatar: '/images/Reviews/user_1.png', 
    ip: '192.168.1.15', 
    time: '17 May 2025 03:30 PM' 
  },
  { 
    id: 5, 
    action: 'Enforced administrator Two-Factor Authentication (2FA)', 
    user: 'System Security Daemon', 
    email: 'security@slicesprint.com',
    avatar: '/images/Reviews/user_4.png', 
    ip: '127.0.0.1 (Localhost)', 
    time: '16 May 2025 10:00 AM' 
  },
  { 
    id: 6, 
    action: 'Updated daily sales report digest timing to 09:00 PM IST', 
    user: 'Sophia Davis (Manager)', 
    email: 'sophia@slicesprint.com',
    avatar: '/images/Reviews/user_5.png', 
    ip: '192.168.1.48', 
    time: '15 May 2025 07:12 PM' 
  }
];

// ─── Default Low Stock Notifications Feed ───
const INITIAL_NOTIFICATIONS = [
  { id: 1, item: 'Tomato Sauce is low on stock', detail: 'Remaining: 4 kg (Threshold: 5 kg)', time: '2 mins ago', severity: 'high' },
  { id: 2, item: 'Mozzarella Cheese is low on stock', detail: 'Remaining: 8 kg (Threshold: 10 kg)', time: '1 hour ago', severity: 'high' },
  { id: 3, item: 'Fresh Capsicum is low on stock', detail: 'Remaining: 7 kg (Threshold: 8 kg)', time: '3 hours ago', severity: 'medium' },
  { id: 4, item: 'Pizza Delivery Boxes replenished', detail: 'Added: 150 boxes by Alex Johnson', time: '5 hours ago', severity: 'info' },
  { id: 5, item: 'Garlic Bread stock updated', detail: 'Remaining: 18 units', time: '1 day ago', severity: 'info' }
];

// ─── Default Merchant Gateway Transactions with Authentic Customer Avatars & Products ───
const INITIAL_TRANSACTIONS = [
  {
    id: 'TXN-90412',
    orderId: 'ORD00156',
    customer: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    avatar: '/images/Reviews/user_1.png',
    method: 'UPI Instant',
    methodType: 'upi',
    reference: 'upi_392817492104@okaxis',
    gateway: 'Razorpay UPI Live',
    amount: 649,
    status: 'Settled',
    date: '18 May 2025',
    time: '04:22 PM',
    items: 'Pepperoni Pizza (Large) + Garlic Bread',
    itemImg: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    fees: '₹12.98'
  },
  {
    id: 'TXN-90411',
    orderId: 'ORD00155',
    customer: 'Emma Watson',
    email: 'emma.watson@email.com',
    avatar: '/images/Reviews/user_2.png',
    method: 'Debit / Credit Card',
    methodType: 'card',
    reference: 'card_4821****9201',
    gateway: 'Razorpay Cards',
    amount: 1249,
    status: 'Settled',
    date: '18 May 2025',
    time: '03:45 PM',
    items: 'Cheese Burst Pizza x 2 + Choco Lava Cake',
    itemImg: '/images/Crust/chesse_Burst.jpg',
    fees: '₹24.98'
  },
  {
    id: 'TXN-90410',
    orderId: 'ORD00154',
    customer: 'Michael Brown',
    email: 'michael.brown@email.com',
    avatar: '/images/Reviews/user_3.png',
    method: 'UPI Instant',
    methodType: 'upi',
    reference: 'upi_501928419201@paytm',
    gateway: 'Razorpay UPI Live',
    amount: 429,
    status: 'Settled',
    date: '18 May 2025',
    time: '02:18 PM',
    items: 'Veggie Delight Pizza + Coke',
    itemImg: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    fees: '₹8.58'
  },
  {
    id: 'TXN-90409',
    orderId: 'ORD00153',
    customer: 'Sophia Davis',
    email: 'sophia.davis@email.com',
    avatar: '/images/Reviews/user_4.png',
    method: 'Net Banking',
    methodType: 'netbanking',
    reference: 'HDFC_NET_8301928301',
    gateway: 'Razorpay NetBanking',
    amount: 899,
    status: 'Settled',
    date: '18 May 2025',
    time: '01:05 PM',
    items: 'Farmhouse Supreme (Medium) + Cheese Dip',
    itemImg: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    fees: '₹17.98'
  },
  {
    id: 'TXN-90408',
    orderId: 'ORD00152',
    customer: 'Daniel Taylor',
    email: 'daniel.taylor@email.com',
    avatar: '/images/Reviews/user_5.png',
    method: 'Cash on Delivery',
    methodType: 'cod',
    reference: 'COD_CASH_COLLECTED',
    gateway: 'Manual Dispatch',
    amount: 359,
    status: 'Pending Verification',
    date: '18 May 2025',
    time: '12:40 PM',
    items: 'Margherita Classic + Mineral Water',
    itemImg: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    fees: '₹0.00'
  },
  {
    id: 'TXN-90407',
    orderId: 'ORD00151',
    customer: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    avatar: '/images/Reviews/user_1.png',
    method: 'UPI Instant',
    methodType: 'upi',
    reference: 'upi_849201849102@gpay',
    gateway: 'Razorpay UPI Live',
    amount: 1499,
    status: 'Settled',
    date: '17 May 2025',
    time: '08:30 PM',
    items: 'Party Combo (3 Large Pizzas + 2 Sides)',
    itemImg: '/images/Crust/Pan_Pizza.jpg',
    fees: '₹29.98'
  },
  {
    id: 'TXN-90406',
    orderId: 'ORD00150',
    customer: 'Emma Watson',
    email: 'emma.watson@email.com',
    avatar: '/images/Reviews/user_2.png',
    method: 'Debit / Credit Card',
    methodType: 'card',
    reference: 'card_5105****3310',
    gateway: 'Razorpay Cards',
    amount: 520,
    status: 'Settled',
    date: '17 May 2025',
    time: '07:15 PM',
    items: 'Spicy Veggie Blast + Sprite',
    itemImg: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg',
    fees: '₹10.40'
  },
  {
    id: 'TXN-90405',
    orderId: 'ORD00149',
    customer: 'Michael Brown',
    email: 'michael.brown@email.com',
    avatar: '/images/Reviews/user_3.png',
    method: 'Cash on Delivery',
    methodType: 'cod',
    reference: 'COD_SETTLED_CASH',
    gateway: 'Manual Dispatch',
    amount: 780,
    status: 'Settled',
    date: '17 May 2025',
    time: '06:05 PM',
    items: 'Chicken Pepperoni Feast (Medium)',
    itemImg: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    fees: '₹0.00'
  }
];

// ─── Default Admin Email Notifications Recipients Directory ───
const INITIAL_EMAIL_RECIPIENTS = [
  { id: 1, email: 'admin@slicesprint.com', name: 'Alex Johnson', role: 'Store Admin', avatar: '/images/Reviews/user_1.png', department: 'Management' },
  { id: 2, email: 'kitchen@slicesprint.com', name: 'Kitchen Head', role: 'Kitchen Dispatch', avatar: '/images/Reviews/user_2.png', department: 'Kitchen Hub' },
  { id: 3, email: 'inventory@slicesprint.com', name: 'Inventory Team', role: 'Stock Controller', avatar: '/images/Reviews/user_3.png', department: 'Warehouse' },
  { id: 4, email: 'finance@slicesprint.com', name: 'Michael Brown', role: 'Finance Head', avatar: '/images/Reviews/user_4.png', department: 'Accounts' }
];

// ─── Default Email Notification Logs & Delivery Queue with Project Avatars & Pizza Photos ───
const INITIAL_EMAIL_LOGS = [
  {
    id: 'EML-80214',
    recipient: 'inventory@slicesprint.com',
    recipientName: 'Inventory Team',
    avatar: '/images/Reviews/user_3.png',
    subject: 'Low Stock Alert: Mozzarella Cheese (Remaining: 8 kg)',
    event: 'Low Stock Alert',
    item: 'Mozzarella Cheese',
    itemImg: '/images/Crust/chesse_Burst.jpg',
    status: 'Delivered',
    date: '18 May 2025',
    time: '04:30 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Mozzarella Cheese has fallen below the safety threshold of 10 kg. Current remaining inventory is 8 kg. Immediate replenishment recommended to avoid order disruption.'
  },
  {
    id: 'EML-80213',
    recipient: 'admin@slicesprint.com',
    recipientName: 'Alex Johnson',
    avatar: '/images/Reviews/user_1.png',
    subject: 'Daily Sales Summary Digest: ₹48,250 (14 Live Orders Settled)',
    event: 'Daily Sales Digest',
    item: 'Pepperoni Feast Pizza',
    itemImg: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    status: 'Delivered',
    date: '18 May 2025',
    time: '04:15 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Daily store sales closed at ₹48,250 across 14 orders. Peak delivery interval was 01:00 PM - 02:30 PM with zero cancellations and 99.4% UPI success rate.'
  },
  {
    id: 'EML-80212',
    recipient: 'kitchen@slicesprint.com',
    recipientName: 'Kitchen Head',
    avatar: '/images/Reviews/user_2.png',
    subject: 'High Priority Order Alert: ORD00156 (Large Crust Combo)',
    event: 'New Order Alert',
    item: 'Margherita Classic',
    itemImg: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    status: 'Delivered',
    date: '18 May 2025',
    time: '03:50 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Order ORD00156 confirmed by customer Alex Johnson via UPI Instant (₹649). Item: Pepperoni Pizza (Large) + Garlic Bread. Estimated prep time: 18 mins.'
  },
  {
    id: 'EML-80211',
    recipient: 'inventory@slicesprint.com',
    recipientName: 'Inventory Team',
    avatar: '/images/Reviews/user_3.png',
    subject: 'Critical Stock Alert: Pizza Base below threshold (34 units)',
    event: 'Critical Low Stock',
    item: 'Pan Pizza Crust',
    itemImg: '/images/Crust/Pan_Pizza.jpg',
    status: 'Delivered',
    date: '18 May 2025',
    time: '03:10 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Pan Pizza Crust base inventory is at 34 units (Safety threshold: 34 units). Auto email to primary supplier bakery has been staged.'
  },
  {
    id: 'EML-80210',
    recipient: 'finance@slicesprint.com',
    recipientName: 'Michael Brown',
    avatar: '/images/Reviews/user_4.png',
    subject: 'Razorpay Daily Merchant Settlement Report (₹48,250)',
    event: 'Gateway Settlement',
    item: 'Farmhouse Supreme',
    itemImg: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    status: 'Delivered',
    date: '18 May 2025',
    time: '02:00 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Daily merchant payout batch TXN-90412 to TXN-90409 initiated to HDFC Bank Account. Estimated credit timeline: T+1 Bank Day.'
  },
  {
    id: 'EML-80209',
    recipient: 'admin@slicesprint.com',
    recipientName: 'Alex Johnson',
    avatar: '/images/Reviews/user_1.png',
    subject: 'System Backup Notice: MongoDB Collections Synced',
    event: 'System Backup',
    item: 'Cheese Garlic Bread',
    itemImg: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
    status: 'Delivered',
    date: '17 May 2025',
    time: '11:00 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Automated nightly cluster snapshot completed in 420ms. Total 41 menu dishes, 156 order histories, and customer auth tokens backed up.'
  },
  {
    id: 'EML-80208',
    recipient: 'kitchen@slicesprint.com',
    recipientName: 'Kitchen Head',
    avatar: '/images/Reviews/user_2.png',
    subject: 'Low Stock Alert: Tomato Sauce (Remaining: 4 kg)',
    event: 'Low Stock Alert',
    item: 'Spicy Veggie Blast',
    itemImg: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg',
    status: 'Delivered',
    date: '17 May 2025',
    time: '08:45 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Tomato Sauce batch level at 4 kg against threshold of 5 kg. Kitchen prep station reminded to prepare fresh batch.'
  },
  {
    id: 'EML-80207',
    recipient: 'admin@slicesprint.com',
    recipientName: 'Alex Johnson',
    avatar: '/images/Reviews/user_1.png',
    subject: 'Daily Sales Digest: ₹42,100 (12 Live Orders Settled)',
    event: 'Daily Sales Digest',
    item: 'Choco Lava Cake',
    itemImg: '/images/Desserts/Choco_Lava_Cake.jpg',
    status: 'Delivered',
    date: '17 May 2025',
    time: '08:00 PM',
    smtpCode: '250 2.0.0 OK (smtp.gmail.com)',
    bodyText: 'Daily store sales closed at ₹42,100 across 12 orders. Online delivery average time maintained at 24 minutes.'
  }
];

// ─── Default System Diagnostics & Health Probe Logs with Authentic Project Images ───
const INITIAL_SYSTEM_CHECKS = [
  {
    id: 'PRB-7019',
    subsystem: 'MongoDB Cluster (Atlas)',
    subsystemType: 'database',
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    inspector: 'Alex Johnson',
    email: 'admin@slicesprint.com',
    avatar: '/images/Reviews/user_1.png',
    metric: 'Ping: 12ms • Pool: 18/50 Conn',
    status: 'Operational',
    statusType: 'success',
    date: '18 May 2025',
    time: '04:30 PM',
    details: 'Cluster PRIMARY node running smoothly with 0 replica lag. Document read latency at 1.8ms across menu items and order pipelines.'
  },
  {
    id: 'PRB-7018',
    subsystem: 'Redis In-Memory Cache',
    subsystemType: 'cache',
    image: '/images/Crust/chesse_Burst.jpg',
    inspector: 'Emma Watson',
    email: 'emma.watson@email.com',
    avatar: '/images/Reviews/user_2.png',
    metric: 'Hit Ratio: 99.4% • 1,420 Keys',
    status: 'Optimized',
    statusType: 'info',
    date: '18 May 2025',
    time: '04:15 PM',
    details: 'All session tokens, store metadata, and pricing caches active. Memory consumption steady at 48 MB.'
  },
  {
    id: 'PRB-7017',
    subsystem: 'Node.js Express API Engine',
    subsystemType: 'backend',
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    inspector: 'Michael Brown',
    email: 'michael.brown@email.com',
    avatar: '/images/Reviews/user_3.png',
    metric: 'Event Loop Lag: 0.4ms • Heap: 324MB',
    status: 'Operational',
    statusType: 'success',
    date: '18 May 2025',
    time: '03:45 PM',
    details: 'Node v18.20.1 production process uptime: 18 days, 4 hours. Zero unhandled promise rejections detected.'
  },
  {
    id: 'PRB-7016',
    subsystem: 'WebSocket Realtime Gateway',
    subsystemType: 'socket',
    image: '/images/Crust/Pan_Pizza.jpg',
    inspector: 'Alex Johnson',
    email: 'admin@slicesprint.com',
    avatar: '/images/Reviews/user_1.png',
    metric: 'Active Sockets: 48 Live Clients',
    status: 'Synced',
    statusType: 'purple',
    date: '18 May 2025',
    time: '03:15 PM',
    details: 'Live order tracking socket pipeline broadcasting updates to active customer tracking rooms.'
  },
  {
    id: 'PRB-7015',
    subsystem: 'Razorpay Webhook Listener',
    subsystemType: 'payment',
    image: '/images/Garlic_Breads_and_Sides/Cheese_Garlic_Bread.jpg',
    inspector: 'Sophia Davis',
    email: 'sophia.davis@email.com',
    avatar: '/images/Reviews/user_4.png',
    metric: 'Queue: 0 pending • Latency: 1.1s',
    status: 'Operational',
    statusType: 'success',
    date: '18 May 2025',
    time: '02:00 PM',
    details: 'Payment capture webhooks verified with HMAC-SHA256 signature. 100% reconciliation rate.'
  },
  {
    id: 'PRB-7014',
    subsystem: 'Cloud Storage & Image CDN',
    subsystemType: 'storage',
    image: '/images/Desserts/Choco_Lava_Cake.jpg',
    inspector: 'Emma Watson',
    email: 'emma.watson@email.com',
    avatar: '/images/Reviews/user_2.png',
    metric: 'CDN Edge: 99.98% Cache Hit',
    status: 'Optimized',
    statusType: 'info',
    date: '17 May 2025',
    time: '11:30 PM',
    details: 'All 41 pizza menu assets and crust images cached at edge. Average image load time: 42ms.'
  },
  {
    id: 'PRB-7013',
    subsystem: 'Nightly Database Backup Daemon',
    subsystemType: 'backup',
    image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    inspector: 'Daniel Taylor',
    email: 'daniel.taylor@email.com',
    avatar: '/images/Reviews/user_5.png',
    metric: 'Archive: 14.8 MB (Tar.gz)',
    status: 'Operational',
    statusType: 'success',
    date: '17 May 2025',
    time: '03:00 AM',
    details: 'Nightly mongodump created and pushed to encrypted backup bucket.'
  },
  {
    id: 'PRB-7012',
    subsystem: 'SMTP Mailer Worker',
    subsystemType: 'mailer',
    image: '/images/Signature_Veg_Pizzas/Spicy_Veggie_Blast_Pizza.jpg',
    inspector: 'Michael Brown',
    email: 'michael.brown@email.com',
    avatar: '/images/Reviews/user_3.png',
    metric: 'TLS 1.3 • Port 587 Verified',
    status: 'Synced',
    statusType: 'purple',
    date: '16 May 2025',
    time: '09:00 PM',
    details: 'SMTP handshake latency 28ms with smtp.gmail.com. Zero delivery retries queued.'
  }
];

const AdminSettingsPage = () => {
  // Support tab switching via URL query parameter ?tab=... or default to 'system'
  const [activeSubTab, setActiveSubTab] = useState(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const tabParam = urlParams.get('tab');
      if (tabParam) return tabParam;
    } catch (e) {}
    return 'system';
  });

  // Search filter inside thresholds
  const [thresholdSearch, setThresholdSearch] = useState('');

  // General Store Settings State (Matching Screenshot c3d179f0 Exactly)
  const [general, setGeneral] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_settings_general_v7');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      storeName: 'SliceSprint Bengaluru Flagship',
      taxRate: '18',
      deliveryCharge: '39',
      isOpen: true,
      storeEmail: 'contact@slicesprint.com',
      storePhone: '+91 98765 43210',
      storeAddress: '12th Main Rd, Indiranagar, Bengaluru, KA 560038'
    };
  });

  // Payment Settings State
  const [payments, setPayments] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_settings_payments_v7');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      testMode: true,
      upiId: 'slicesprint@okaxis',
      minFreeDelivery: '299',
      currency: 'INR',
      razorpayKey: 'rzp_live_v283kdnf923',
      stripeKey: 'pk_live_51Nv23849ndsf',
      enableUpi: true,
      enableCod: true,
      enableCards: true,
      enableNetBanking: true
    };
  });

  // Inventory Thresholds State
  const [thresholds, setThresholds] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_settings_thresholds_v7');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].image) {
          return parsed;
        }
      }
    } catch (e) {}
    return INITIAL_THRESHOLDS;
  });

  // Outlets List State
  const [outlets, setOutlets] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_settings_outlets_v7');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_OUTLETS;
  });

  // Email Alerts State
  const [alerts, setAlerts] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_settings_alerts_v7');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      lowStockAlerts: true,
      dailyDigest: true,
      orderNotifications: true,
      systemAlerts: false
    };
  });

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_settings_audit_v7');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_AUDIT_LOGS;
  });

  // Notifications Feed
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // ─── Setted Limit Controls ───
  // Threshold Limit: 5 | 10 | All
  const [thresholdLimit, setThresholdLimit] = useState(5);
  const [thresholdShowAll, setThresholdShowAll] = useState(false);

  // Outlets Limit in General Settings: 3 | 5 | All
  const [outletLimit, setOutletLimit] = useState(3);
  const [outletShowAll, setOutletShowAll] = useState(false);

  // Audit Log Limit: 5 | 10 | All
  const [auditLimit, setAuditLimit] = useState(5);
  const [auditShowAll, setAuditShowAll] = useState(false);

  // ─── Payment Transactions & Setted Limit Controls: 4 | 8 | All ───
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_transactions_v8');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_TRANSACTIONS;
  });

  const [paymentLimit, setPaymentLimit] = useState(4);
  const [paymentShowAll, setPaymentShowAll] = useState(false);
  const [paymentSearch, setPaymentSearch] = useState('');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('all');
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  // Filtered and Displayed Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const query = paymentSearch.toLowerCase().trim();
      const matchesSearch = !query ||
        t.id.toLowerCase().includes(query) ||
        t.customer.toLowerCase().includes(query) ||
        t.email.toLowerCase().includes(query) ||
        t.orderId.toLowerCase().includes(query) ||
        t.method.toLowerCase().includes(query);
      
      const matchesStatus = 
        paymentStatusFilter === 'all' || 
        t.status.toLowerCase().includes(paymentStatusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    });
  }, [transactions, paymentSearch, paymentStatusFilter]);

  const displayedTransactions = useMemo(() => {
    if (paymentShowAll) return filteredTransactions;
    return filteredTransactions.slice(0, paymentLimit);
  }, [filteredTransactions, paymentLimit, paymentShowAll]);

  // ─── Email Alerts & Routing State (Matching Screenshot b78fb410) ───
  const [emailRecipients, setEmailRecipients] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_email_recipients_v8');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_EMAIL_RECIPIENTS;
  });

  const [newRecipientInput, setNewRecipientInput] = useState('');
  
  const [emailFrequencyRules, setEmailFrequencyRules] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_email_rules_v8');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      realertInterval: 'Every 2 Hours',
      dailyDigestTime: '09:00 PM IST',
      smtpStatus: 'CONNECTED'
    };
  });

  // Email Notification Logs & Setted Limit Controls: 4 | 8 | All
  const [emailLogs, setEmailLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_email_logs_v8');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_EMAIL_LOGS;
  });

  const [emailLogLimit, setEmailLogLimit] = useState(4);
  const [emailLogShowAll, setEmailLogShowAll] = useState(false);
  const [emailLogSearch, setEmailLogSearch] = useState('');
  const [emailLogStatusFilter, setEmailLogStatusFilter] = useState('all');
  const [selectedEmailPreview, setSelectedEmailPreview] = useState(null);
  const [isEmailPreviewModalOpen, setIsEmailPreviewModalOpen] = useState(false);

  // Filtered and Displayed Email Logs
  const filteredEmailLogs = useMemo(() => {
    return emailLogs.filter(log => {
      const query = emailLogSearch.toLowerCase().trim();
      const matchesSearch = !query ||
        log.id.toLowerCase().includes(query) ||
        log.recipient.toLowerCase().includes(query) ||
        log.recipientName.toLowerCase().includes(query) ||
        log.subject.toLowerCase().includes(query) ||
        log.event.toLowerCase().includes(query);

      const matchesStatus = 
        emailLogStatusFilter === 'all' || 
        log.status.toLowerCase().includes(emailLogStatusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    });
  }, [emailLogs, emailLogSearch, emailLogStatusFilter]);

  const displayedEmailLogs = useMemo(() => {
    if (emailLogShowAll) return filteredEmailLogs;
    return filteredEmailLogs.slice(0, emailLogLimit);
  }, [filteredEmailLogs, emailLogLimit, emailLogShowAll]);

  // ─── System Diagnostics State & Setted Limits (Matching Screenshot 81b1ec8f) ───
  const [systemChecks, setSystemChecks] = useState(() => {
    try {
      const saved = localStorage.getItem('slicesprint_admin_system_checks_v8');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_SYSTEM_CHECKS;
  });

  const [systemCheckLimit, setSystemCheckLimit] = useState(4);
  const [systemCheckShowAll, setSystemCheckShowAll] = useState(false);
  const [systemCheckSearch, setSystemCheckSearch] = useState('');
  const [systemCheckStatusFilter, setSystemCheckStatusFilter] = useState('all');
  const [selectedTrace, setSelectedTrace] = useState(null);
  const [isTraceModalOpen, setIsTraceModalOpen] = useState(false);

  // Filtered and Displayed System Checks
  const filteredSystemChecks = useMemo(() => {
    return systemChecks.filter(check => {
      const query = systemCheckSearch.toLowerCase().trim();
      const matchesSearch = !query ||
        check.id.toLowerCase().includes(query) ||
        check.subsystem.toLowerCase().includes(query) ||
        check.inspector.toLowerCase().includes(query) ||
        check.email.toLowerCase().includes(query) ||
        check.metric.toLowerCase().includes(query);

      const matchesStatus = 
        systemCheckStatusFilter === 'all' || 
        check.status.toLowerCase().includes(systemCheckStatusFilter.toLowerCase());

      return matchesSearch && matchesStatus;
    });
  }, [systemChecks, systemCheckSearch, systemCheckStatusFilter]);

  const displayedSystemChecks = useMemo(() => {
    if (systemCheckShowAll) return filteredSystemChecks;
    return filteredSystemChecks.slice(0, systemCheckLimit);
  }, [filteredSystemChecks, systemCheckLimit, systemCheckShowAll]);

  // ─── Modal States ───
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalThreshold, setModalThreshold] = useState('');
  const [modalEmailInput, setModalEmailInput] = useState('');
  const [modalNotifyEmails, setModalNotifyEmails] = useState([]);
  const [modalEmailNotification, setModalEmailNotification] = useState(true);

  // Extra Modals
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [isAutoRulesModalOpen, setIsAutoRulesModalOpen] = useState(false);

  // Loading spinner states for cache / saves
  const [loadingAction, setLoadingAction] = useState(null); 

  // Custom Toast Messaging matching the bottom center screenshot toast
  const [toast, setToast] = useState(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Sync range slider and text box input in real time
  const handleSliderChange = (id, val) => {
    const numericVal = parseInt(val, 10) || 0;
    setThresholds(prev => {
      const updated = prev.map(item => item.id === id ? { ...item, threshold: numericVal } : item);
      try {
        localStorage.setItem('slicesprint_admin_settings_thresholds_v7', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const handleThresholdInputChange = (id, val) => {
    const numericVal = parseInt(val, 10);
    if (val === '') {
      setThresholds(prev => prev.map(item => item.id === id ? { ...item, threshold: '' } : item));
      return;
    }
    if (isNaN(numericVal) || numericVal < 0) return;
    
    setThresholds(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          const clamped = Math.min(numericVal, item.max);
          return { ...item, threshold: clamped };
        }
        return item;
      });
      try {
        localStorage.setItem('slicesprint_admin_settings_thresholds_v7', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  // Launch modal for editing threshold
  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setModalThreshold(item.threshold.toString());
    setModalNotifyEmails([...(item.notifyEmails || [])]);
    setModalEmailNotification(item.emailNotification !== false);
    setModalEmailInput('');
    setIsModalOpen(true);
  };

  // Add Email Tag in modal on Enter or Comma
  const handleAddEmailTag = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const cleaned = modalEmailInput.trim().replace(/,/g, '');
      if (cleaned === '') return;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleaned)) {
        alert('Please enter a valid email address.');
        return;
      }

      if (modalNotifyEmails.includes(cleaned)) {
        setModalEmailInput('');
        return;
      }

      setModalNotifyEmails(prev => [...prev, cleaned]);
      setModalEmailInput('');
    }
  };

  // Remove Email Tag in modal
  const handleRemoveEmailTag = (emailToRemove) => {
    setModalNotifyEmails(prev => prev.filter(email => email !== emailToRemove));
  };

  // Submit revised threshold config from modal
  const handleSaveThreshold = (e) => {
    e.preventDefault();
    const newThreshold = parseInt(modalThreshold, 10);
    if (isNaN(newThreshold) || newThreshold < 0) {
      alert('Please enter a valid threshold.');
      return;
    }

    setThresholds(prev => {
      const updated = prev.map(item => {
        if (item.id === editingItem.id) {
          return {
            ...item,
            threshold: newThreshold,
            emailNotification: modalEmailNotification,
            notifyEmails: [...modalNotifyEmails]
          };
        }
        return item;
      });
      try {
        localStorage.setItem('slicesprint_admin_settings_thresholds_v7', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    setIsModalOpen(false);
    
    setToast({
      title: 'Threshold Updated Successfully',
      message: `${editingItem.name} minimum threshold set to ${newThreshold} ${editingItem.unit}.`
    });
  };

  // Trigger Mock Cache clear actions with spinner
  const handleClearCache = (cacheType, cacheLabel) => {
    setLoadingAction(cacheType);
    setTimeout(() => {
      setLoadingAction(null);
      setToast({
        title: 'Cache Purged Successfully',
        message: `${cacheLabel} cache cleared in 14ms.`
      });
    }, 600);
  };

  // Switch toggler helper for Email Alerts
  const handleToggleAlert = (key, label) => {
    setAlerts(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('slicesprint_admin_settings_alerts_v7', JSON.stringify(updated));
      } catch (e) {}
      setToast({
        title: `${label} Configured`,
        message: `${label} successfully ${updated[key] ? 'enabled' : 'disabled'}.`
      });
      return updated;
    });
  };

  // Save General Store Configuration Form (Matches Screenshot Button)
  const handleSaveGeneral = (e) => {
    e.preventDefault();
    setLoadingAction('general');
    try {
      localStorage.setItem('slicesprint_admin_settings_general_v7', JSON.stringify(general));
    } catch (e) {}
    setTimeout(() => {
      setLoadingAction(null);
      setToast({
        title: 'Settings Saved Successfully',
        message: 'General store configuration has been updated.'
      });
    }, 500);
  };

  // Save payments configuration form (Matches Screenshot Button)
  const handleSavePayments = (e) => {
    e.preventDefault();
    setLoadingAction('payments');
    try {
      localStorage.setItem('slicesprint_admin_settings_payments_v8', JSON.stringify(payments));
    } catch (e) {}
    setTimeout(() => {
      setLoadingAction(null);
      setToast({
        title: 'Payment Settings Saved',
        message: 'Payment gateway configuration and merchant UPI limits updated successfully.'
      });
    }, 500);
  };

  // Export Transactions as CSV
  const handleExportTransactions = () => {
    const headers = ['Transaction ID', 'Order ID', 'Customer', 'Email', 'Payment Method', 'Amount (INR)', 'Status', 'Date', 'Time', 'Gateway Reference'];
    const rows = filteredTransactions.map(t => [
      `"${t.id}"`,
      `"${t.orderId}"`,
      `"${t.customer}"`,
      `"${t.email}"`,
      `"${t.method}"`,
      `"₹${t.amount}"`,
      `"${t.status}"`,
      `"${t.date}"`,
      `"${t.time}"`,
      `"${t.reference}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `slicesprint_transactions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast({
      title: 'Transactions CSV Exported',
      message: `${filteredTransactions.length} transaction records downloaded successfully.`
    });
  };

  // ─── Email Alerts & Routing Action Handlers (Matches Screenshot b78fb410) ───
  const handleAddEmailRecipient = (e) => {
    e.preventDefault();
    const email = newRecipientInput.trim();
    if (!email) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (emailRecipients.some(r => r.email.toLowerCase() === email.toLowerCase())) {
      alert('This email is already registered in the notifications recipient list.');
      return;
    }

    const newRec = {
      id: Date.now(),
      email: email,
      name: email.split('@')[0],
      role: 'Alert Subscriber',
      avatar: `/images/Reviews/user_${(emailRecipients.length % 5) + 1}.png`,
      department: 'Operations'
    };

    const updated = [...emailRecipients, newRec];
    setEmailRecipients(updated);
    try {
      localStorage.setItem('slicesprint_admin_email_recipients_v8', JSON.stringify(updated));
    } catch (e) {}
    
    setNewRecipientInput('');
    setToast({
      title: 'Email Address Added',
      message: `${email} has been subscribed to notification routing.`
    });
  };

  const handleRemoveEmailRecipient = (id, email) => {
    const updated = emailRecipients.filter(r => r.id !== id);
    setEmailRecipients(updated);
    try {
      localStorage.setItem('slicesprint_admin_email_recipients_v8', JSON.stringify(updated));
    } catch (e) {}
    setToast({
      title: 'Recipient Removed',
      message: `${email} has been unsubscribed from notifications.`
    });
  };

  const handleTestSmtpConnection = () => {
    setLoadingAction('smtp_test');
    setTimeout(() => {
      setLoadingAction(null);
      setToast({
        title: 'SMTP Server Connection Verified',
        message: 'smtp.gmail.com:587 responded with status 250 OK (latency: 28ms).'
      });
    }, 600);
  };

  const handleExportEmailLogs = () => {
    const headers = ['Log ID', 'Recipient', 'Recipient Name', 'Subject', 'Event', 'Related Item', 'Status', 'Date', 'Time', 'SMTP Response'];
    const rows = filteredEmailLogs.map(l => [
      `"${l.id}"`,
      `"${l.recipient}"`,
      `"${l.recipientName}"`,
      `"${l.subject.replace(/"/g, '""')}"`,
      `"${l.event}"`,
      `"${l.item}"`,
      `"${l.status}"`,
      `"${l.date}"`,
      `"${l.time}"`,
      `"${l.smtpCode}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `slicesprint_email_logs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast({
      title: 'Email Logs Exported',
      message: `${filteredEmailLogs.length} notification records downloaded successfully.`
    });
  };

  const handleSendTestEmail = (log) => {
    setLoadingAction(`test_send_${log.id}`);
    setTimeout(() => {
      setLoadingAction(null);
      setToast({
        title: 'Test Notification Dispatched',
        message: `Simulated email '${log.subject}' delivered to ${log.recipient}.`
      });
    }, 500);
  };

  // ─── System Diagnostics Handlers ───
  const handleExportSystemChecks = () => {
    const headers = ['Probe ID', 'Subsystem', 'Inspector', 'Email', 'Telemetry Metric', 'Status', 'Date', 'Time', 'Diagnostics Detail'];
    const rows = filteredSystemChecks.map(c => [
      `"${c.id}"`,
      `"${c.subsystem}"`,
      `"${c.inspector}"`,
      `"${c.email}"`,
      `"${c.metric}"`,
      `"${c.status}"`,
      `"${c.date}"`,
      `"${c.time}"`,
      `"${c.details.replace(/"/g, '""')}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `slicesprint_system_diagnostics_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast({
      title: 'System Diagnostics Exported',
      message: `${filteredSystemChecks.length} system telemetry records downloaded successfully.`
    });
  };

  const handleRunDiagnosticProbe = (check) => {
    setLoadingAction(`probe_${check.id}`);
    setTimeout(() => {
      setLoadingAction(null);
      setToast({
        title: 'Diagnostic Probe Successful',
        message: `${check.subsystem} responded with nominal metrics (${check.metric}).`
      });
    }, 550);
  };

  // Export Audit Logs as CSV
  const handleExportAuditLogs = () => {
    const headers = ['Action', 'User', 'Email', 'IP Address', 'Time'];
    const rows = auditLogs.map(l => [
      `"${l.action.replace(/"/g, '""')}"`,
      `"${l.user}"`,
      `"${l.email}"`,
      `"${l.ip}"`,
      `"${l.time}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `slicesprint_audit_log_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast({
      title: 'Audit Logs Exported',
      message: 'System audit logs downloaded as CSV.'
    });
  };

  // Filtered Thresholds based on Search
  const filteredThresholds = useMemo(() => {
    return thresholds.filter(item => {
      return item.name.toLowerCase().includes(thresholdSearch.toLowerCase());
    });
  }, [thresholds, thresholdSearch]);

  // Computed displayed lists with setted limits
  const displayedThresholds = useMemo(() => {
    if (thresholdShowAll) return filteredThresholds;
    return filteredThresholds.slice(0, thresholdLimit);
  }, [filteredThresholds, thresholdShowAll, thresholdLimit]);

  const displayedOutlets = useMemo(() => {
    if (outletShowAll) return outlets;
    return outlets.slice(0, outletLimit);
  }, [outlets, outletShowAll, outletLimit]);

  const displayedAuditLogs = useMemo(() => {
    if (auditShowAll) return auditLogs;
    return auditLogs.slice(0, auditLimit);
  }, [auditLogs, auditShowAll, auditLimit]);

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-16 font-sans text-left">
      
      {/* ── Main Container matching Screenshot Dimensions ── */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* ── Main Grid Layout: Left Side Tabs (3 cols) + Right Content Panel (9 cols) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          
          {/* ── LEFT COLUMN: Floating Side Tabs Card (Matches Screenshot Exactly) ── */}
          <div className="lg:col-span-3"> 
            <div className="bg-white rounded-3xl border border-slate-100 p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] sticky top-6 space-y-1.5">
              
              {/* Tab 1: Inventory Thresholds */}
              <button
                onClick={() => setActiveSubTab('thresholds')}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold transition-all text-left cursor-pointer ${
                  activeSubTab === 'thresholds'
                    ? 'bg-[#FFF5F0] text-[#FF4C00] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <ListBulletIcon className={`h-5 w-5 flex-shrink-0 stroke-[2.2] ${activeSubTab === 'thresholds' ? 'text-[#FF4C00]' : 'text-slate-400'}`} />
                <span>Inventory Thresholds</span>
              </button>

              {/* Tab 2: General Settings (Active in Screenshot c3d179f0) */}
              <button
                onClick={() => setActiveSubTab('general')}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold transition-all text-left cursor-pointer ${
                  activeSubTab === 'general'
                    ? 'bg-[#FFF5F0] text-[#FF4C00] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Cog6ToothIcon className={`h-5 w-5 flex-shrink-0 stroke-[2.2] ${activeSubTab === 'general' ? 'text-[#FF4C00]' : 'text-slate-400'}`} />
                <span>General Settings</span>
              </button>

              {/* Tab 3: Payment Settings */}
              <button
                onClick={() => setActiveSubTab('payments')}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold transition-all text-left cursor-pointer ${
                  activeSubTab === 'payments'
                    ? 'bg-[#FFF5F0] text-[#FF4C00] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <CreditCardIcon className={`h-5 w-5 flex-shrink-0 stroke-[2.2] ${activeSubTab === 'payments' ? 'text-[#FF4C00]' : 'text-slate-400'}`} />
                <span>Payment Settings</span>
              </button>

              {/* Tab 4: Email Settings */}
              <button
                onClick={() => setActiveSubTab('alerts')}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold transition-all text-left cursor-pointer ${
                  activeSubTab === 'alerts'
                    ? 'bg-[#FFF5F0] text-[#FF4C00] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <EnvelopeIcon className={`h-5 w-5 flex-shrink-0 stroke-[2.2] ${activeSubTab === 'alerts' ? 'text-[#FF4C00]' : 'text-slate-400'}`} />
                <span>Email Settings</span>
              </button>

              {/* Tab 5: Security Settings */}
              <button
                onClick={() => setActiveSubTab('security')}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold transition-all text-left cursor-pointer ${
                  activeSubTab === 'security'
                    ? 'bg-[#FFF5F0] text-[#FF4C00] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <ShieldCheckIcon className={`h-5 w-5 flex-shrink-0 stroke-[2.2] ${activeSubTab === 'security' ? 'text-[#FF4C00]' : 'text-slate-400'}`} />
                <span>Security Settings</span>
              </button>

              {/* Tab 6: System Settings */}
              <button
                onClick={() => setActiveSubTab('system')}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13.5px] font-bold transition-all text-left cursor-pointer ${
                  activeSubTab === 'system'
                    ? 'bg-[#FFF5F0] text-[#FF4C00] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <ServerIcon className={`h-5 w-5 flex-shrink-0 stroke-[2.2] ${activeSubTab === 'system' ? 'text-[#FF4C00]' : 'text-slate-400'}`} />
                <span>System Settings</span>
              </button>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Content Panels ── */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* ================================================================
                SUBTAB: GENERAL SETTINGS (Exact Screenshot Match c3d179f0)
               ================================================================ */}
            {activeSubTab === 'general' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                
                {/* ── 1. Main General Settings Card Matching Screenshot ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Header with Title, Subtitle, and Store Status Toggle */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                      <h2 className="text-[22px] font-black text-slate-900 tracking-tight leading-tight">
                        General Settings
                      </h2>
                      <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
                        Configure store name, tax rates, delivery charges, and operating status.
                      </p>
                    </div>

                    {/* Store Status Toggle & Open/Closed Badge */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs font-black text-slate-800">Store Status:</span>
                      <button 
                        type="button"
                        onClick={() => {
                          setGeneral(prev => {
                            const updated = { ...prev, isOpen: !prev.isOpen };
                            try {
                              localStorage.setItem('slicesprint_admin_settings_general_v7', JSON.stringify(updated));
                            } catch (e) {}
                            setToast({
                              title: 'Store Status Updated',
                              message: `Store is now ${updated.isOpen ? 'OPEN' : 'CLOSED'} for online ordering.`
                            });
                            return updated;
                          });
                        }}
                        className={`h-6.5 w-12 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                          general.isOpen ? 'bg-[#FF4C00]' : 'bg-slate-200'
                        }`}
                      >
                        <div className={`h-5.5 w-5.5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                          general.isOpen ? 'translate-x-5.5' : 'translate-x-0'
                        }`} />
                      </button>
                      <span className={`text-[11px] font-black uppercase px-3 py-1 rounded-full tracking-wider ${
                        general.isOpen 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                          : 'bg-red-50 text-red-600 border border-red-100'
                      }`}>
                        {general.isOpen ? '● OPEN' : '● CLOSED'}
                      </span>
                    </div>
                  </div>

                  {/* Form: Exact Fields from Screenshot */}
                  <form onSubmit={handleSaveGeneral} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* STORE NAME */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          STORE NAME
                        </label>
                        <input 
                          type="text"
                          value={general.storeName}
                          onChange={(e) => setGeneral({ ...general, storeName: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                        />
                      </div>

                      {/* GST TAX RATE (%) */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          GST TAX RATE (%)
                        </label>
                        <input 
                          type="text"
                          value={general.taxRate}
                          onChange={(e) => setGeneral({ ...general, taxRate: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                        />
                      </div>

                      {/* CONTACT PHONE */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          CONTACT PHONE
                        </label>
                        <input 
                          type="text"
                          value={general.storePhone}
                          onChange={(e) => setGeneral({ ...general, storePhone: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                        />
                      </div>

                      {/* BASE DELIVERY CHARGE (₹) */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          BASE DELIVERY CHARGE (₹)
                        </label>
                        <input 
                          type="text"
                          value={general.deliveryCharge}
                          onChange={(e) => setGeneral({ ...general, deliveryCharge: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                        />
                      </div>

                      {/* STORE ADDRESS (Full Width Single-Row Styled Input) */}
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          STORE ADDRESS
                        </label>
                        <input 
                          type="text"
                          value={general.storeAddress}
                          onChange={(e) => setGeneral({ ...general, storeAddress: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                        />
                      </div>

                    </div>

                    {/* Bottom Right Orange Save Button (Matches Screenshot) */}
                    <div className="flex justify-end pt-4">
                      <button 
                        type="submit"
                        disabled={loadingAction !== null}
                        className="bg-[#FF4C00] hover:bg-[#e64400] text-white px-8 py-3.5 rounded-2xl text-xs font-black shadow-md shadow-orange-500/10 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        {loadingAction === 'general' && (
                          <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        )}
                        Save General Settings
                      </button>
                    </div>
                  </form>

                </div>

                {/* ── 2. Store Outlets & Delivery Zones (With Setted Limit Controls & Real Project Images) ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-[18px] font-black text-slate-900 tracking-tight">
                        Store Outlets & Delivery Zones
                      </h3>
                      <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
                        Active kitchen hubs, local coverage radius, and dispatch timings.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setToast({ title: 'New Outlet', message: 'New outlet onboarding form opened.' })}
                      className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-4 py-2 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer shadow-xs self-start sm:self-auto"
                    >
                      <PlusIcon className="w-4 h-4 stroke-[2.5]" />
                      Add Outlet
                    </button>
                  </div>

                  {/* Outlets Table */}
                  <div className="overflow-x-auto rounded-2xl border border-slate-100">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FAFBFD] border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-3.5 px-4">OUTLET / HUB</th>
                          <th className="py-3.5 px-4">DELIVERY ZONE</th>
                          <th className="py-3.5 px-4">PHONE NUMBER</th>
                          <th className="py-3.5 px-4 text-center">AVG DISPATCH</th>
                          <th className="py-3.5 px-4 text-center">STATUS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {displayedOutlets.map((outlet) => (
                          <tr key={outlet.id} className="hover:bg-slate-50/40 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={outlet.image}
                                  alt={outlet.name}
                                  className="w-9 h-9 min-w-9 rounded-full object-cover border border-slate-100 shadow-2xs"
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/images/Crust/Pan_Pizza.jpg';
                                  }}
                                />
                                <div>
                                  <span className="font-black text-xs text-slate-900 block leading-tight">{outlet.name}</span>
                                  <span className="text-[10px] font-semibold text-slate-400 truncate max-w-xs block mt-0.5">{outlet.address}</span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-bold text-slate-700">{outlet.zone}</td>
                            <td className="py-3.5 px-4 text-xs font-mono font-bold text-slate-600">{outlet.phone}</td>
                            <td className="py-3.5 px-4 text-center text-xs font-black text-slate-800">{outlet.deliveryTime}</td>
                            <td className="py-3.5 px-4 text-center">
                              <span className="inline-flex items-center justify-center px-3 py-0.5 text-[10px] font-black rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-wider">
                                ● {outlet.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Setted Limit Controls for Outlets */}
                  <div className="border-t border-slate-100 mt-5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        Showing <strong className="text-slate-800">{displayedOutlets.length}</strong> of{' '}
                        <strong className="text-slate-800">{outlets.length}</strong> outlets
                      </span>

                      {/* Limit Pill Chooser */}
                      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                        <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">LIMIT:</span>
                        {[3, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => { setOutletLimit(num); setOutletShowAll(false); }}
                            className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                              !outletShowAll && outletLimit === num
                                ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setOutletShowAll(true)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                            outletShowAll
                              ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    {/* View All Outlets Button */}
                    <button
                      type="button"
                      onClick={() => setOutletShowAll(prev => !prev)}
                      className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>{outletShowAll ? '< SHOW 3 OUTLETS' : 'VIEW ALL OUTLETS >'}</span>
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* ================================================================
                SUBTAB: INVENTORY THRESHOLD CONFIGURATION (Matches Screenshot Exactly)
               ================================================================ */}
            {activeSubTab === 'thresholds' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                
                {/* ── 1. Main Inventory Threshold Configuration Card ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Card Title & Search Input */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-[20px] font-black text-slate-900 tracking-tight leading-tight">
                        Inventory Threshold Configuration
                      </h2>
                      <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
                        Set minimum stock threshold for inventory items. Get alerts when stock goes below threshold.
                      </p>
                    </div>

                    {/* Quick Search Input with Icon */}
                    <div className="relative w-full sm:w-56 flex-shrink-0">
                      <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                        <MagnifyingGlassIcon className="h-4 w-4 stroke-[2.2]" />
                      </span>
                      <input
                        type="text"
                        placeholder="Search category..."
                        value={thresholdSearch}
                        onChange={(e) => setThresholdSearch(e.target.value)}
                        className="w-full text-xs font-bold pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Thresholds Table with Authentic Project Photos */}
                  <div className="overflow-x-auto rounded-2xl border border-slate-100">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FAFBFD] border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-4 px-5 w-1/4">CATEGORY</th>
                          <th className="py-4 px-5 w-5/12">CURRENT THRESHOLD</th>
                          <th className="py-4 px-5 text-center w-2/12">ALERT LEVEL</th>
                          <th className="py-4 px-5 text-center w-1/12">ACTION</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {displayedThresholds.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/40 transition-colors">
                            {/* Circular Category Photo & Name */}
                            <td className="py-4 px-5">
                              <div className="flex items-center gap-3.5">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-10 h-10 min-w-10 rounded-full object-cover border border-slate-100 shadow-2xs"
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/images/Crust/Pan_Pizza.jpg';
                                  }}
                                />
                                <div>
                                  <span className="font-black text-[14px] text-slate-900 block leading-tight">
                                    {item.name}
                                  </span>
                                  <span className="text-[11px] font-bold text-slate-400">
                                    Max {item.max} {item.unit}
                                  </span>
                                </div>
                              </div>
                            </td>

                            {/* Dual Synced Slider & Numeric Input Box */}
                            <td className="py-4 px-5">
                              <div className="flex items-center gap-4 max-w-sm">
                                <input 
                                  type="range" 
                                  min="0" 
                                  max={item.max} 
                                  value={item.threshold || 0} 
                                  onChange={(e) => handleSliderChange(item.id, e.target.value)}
                                  className="flex-1 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#FF4C00] focus:outline-none"
                                />
                                
                                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FAFBFD] border border-slate-200 rounded-xl w-[96px] justify-between focus-within:border-[#FF4C00] transition-all flex-shrink-0">
                                  <input 
                                    type="number" 
                                    min="0" 
                                    max={item.max} 
                                    value={item.threshold} 
                                    onChange={(e) => handleThresholdInputChange(item.id, e.target.value)}
                                    className="w-10 bg-transparent text-xs font-black text-slate-900 focus:outline-none text-center"
                                  />
                                  <span className="text-[10px] font-black uppercase text-slate-400 select-none">
                                    {item.unit.toUpperCase()}
                                  </span>
                                </div>
                              </div>
                            </td>

                            {/* Alert Level Pill */}
                            <td className="py-4 px-5 text-center">
                              <span className="inline-flex items-center justify-center px-4 py-1 text-xs font-black rounded-full select-none tracking-wide bg-[#FFF5F0] text-[#FF4C00]">
                                Below {item.threshold}
                              </span>
                            </td>

                            {/* Circular Action Edit Pencil Button */}
                            <td className="py-4 px-5 text-center">
                              <button
                                onClick={() => handleOpenEditModal(item)}
                                title={`Edit ${item.name} Threshold`}
                                className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-400 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 inline-flex items-center justify-center transition-all cursor-pointer active:scale-90"
                              >
                                <PencilIcon className="w-4 h-4 stroke-[2]" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Setted Limit Controls & "VIEW ALL THRESHOLDS >" Button */}
                  <div className="border-t border-slate-100 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        Showing <strong className="text-slate-800">{displayedThresholds.length}</strong> of{' '}
                        <strong className="text-slate-800">{filteredThresholds.length}</strong> categories
                      </span>

                      {/* Limit Pill Chooser */}
                      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                        <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">LIMIT:</span>
                        {[5, 10].map((num) => (
                          <button
                            key={num}
                            onClick={() => { setThresholdLimit(num); setThresholdShowAll(false); }}
                            className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                              !thresholdShowAll && thresholdLimit === num
                                ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <button
                          onClick={() => setThresholdShowAll(true)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                            thresholdShowAll
                              ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    {/* View All Thresholds Outline Pill Button */}
                    <button
                      type="button"
                      onClick={() => setThresholdShowAll(prev => !prev)}
                      className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>{thresholdShowAll ? '< SHOW 5 CATEGORIES' : 'VIEW ALL THRESHOLDS >'}</span>
                    </button>
                  </div>
                </div>

                {/* ── 2. Middle Row: Email Alerts, System Status & System Information ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Email Alerts Card */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[17px] font-black tracking-tight text-slate-900 mb-5">
                        Email Alerts
                      </h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center gap-3">
                          <div>
                            <span className="text-xs font-black text-slate-900 block">Low Stock Alerts</span>
                            <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">Get notified when stock is low</span>
                          </div>
                          <button 
                            onClick={() => handleToggleAlert('lowStockAlerts', 'Low Stock Alerts')}
                            className={`h-6 w-11 rounded-full p-0.5 transition-colors duration-200 flex-shrink-0 cursor-pointer ${
                              alerts.lowStockAlerts ? 'bg-[#FF4C00]' : 'bg-slate-200'
                            }`}
                          >
                            <div className={`h-5 w-5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                              alerts.lowStockAlerts ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>

                        <div className="flex justify-between items-center gap-3 pt-1 border-t border-slate-50">
                          <div>
                            <span className="text-xs font-black text-slate-900 block">Daily Sales Summary</span>
                            <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">Receive daily sales report</span>
                          </div>
                          <button 
                            onClick={() => handleToggleAlert('dailyDigest', 'Daily Sales Report')}
                            className={`h-6 w-11 rounded-full p-0.5 transition-colors duration-200 flex-shrink-0 cursor-pointer ${
                              alerts.dailyDigest ? 'bg-[#FF4C00]' : 'bg-slate-200'
                            }`}
                          >
                            <div className={`h-5 w-5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                              alerts.dailyDigest ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>

                        <div className="flex justify-between items-center gap-3 pt-1 border-t border-slate-50">
                          <div>
                            <span className="text-xs font-black text-slate-900 block">Order Notifications</span>
                            <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">Get notified for new orders</span>
                          </div>
                          <button 
                            onClick={() => handleToggleAlert('orderNotifications', 'Order Notifications')}
                            className={`h-6 w-11 rounded-full p-0.5 transition-colors duration-200 flex-shrink-0 cursor-pointer ${
                              alerts.orderNotifications ? 'bg-[#FF4C00]' : 'bg-slate-200'
                            }`}
                          >
                            <div className={`h-5 w-5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                              alerts.orderNotifications ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>

                        <div className="flex justify-between items-center gap-3 pt-1 border-t border-slate-50">
                          <div>
                            <span className="text-xs font-black text-slate-900 block">System Alerts</span>
                            <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">Important system notifications</span>
                          </div>
                          <button 
                            onClick={() => handleToggleAlert('systemAlerts', 'System Alerts')}
                            className={`h-6 w-11 rounded-full p-0.5 transition-colors duration-200 flex-shrink-0 cursor-pointer ${
                              alerts.systemAlerts ? 'bg-[#FF4C00]' : 'bg-slate-200'
                            }`}
                          >
                            <div className={`h-5 w-5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                              alerts.systemAlerts ? 'translate-x-5' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* System Status Card */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[17px] font-black tracking-tight text-slate-900 mb-5">
                        System Status
                      </h3>
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-600">Server Status</span>
                          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            OPERATIONAL
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-600">Database (MongoDB)</span>
                          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            CONNECTED
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-600">Payment Gateway</span>
                          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            OPERATIONAL
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-600">Email Service</span>
                          <span className="text-[10px] font-black text-[#FF8000] bg-[#FFF5E6] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            WARNING
                          </span>
                        </div>
                        
                        <div className="pt-2">
                          <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                            <span>Storage Usage</span>
                            <span className="text-[#FF4C00] font-black">68% Used</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
                            <div className="bg-[#FF4C00] h-full rounded-full" style={{ width: '68%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* System Information Card */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[17px] font-black tracking-tight text-slate-900 mb-5">
                        System Information
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-500">Application Version</span>
                          <span className="font-black text-slate-900">v2.4.1</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-500">Environment</span>
                          <span className="font-black text-slate-900">Production</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-500">Node Engine</span>
                          <span className="font-black text-slate-900">v18.20.1</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-500">Server Time</span>
                          <span className="font-black text-slate-900">18 May 2025 10:30 AM</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-500">Timezone</span>
                          <span className="font-black text-slate-900">Asia/Kolkata (IST)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* ── 3. Bottom Row: Stock Notifications, Cache Management & Auto Management ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Stock Notifications Card */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[17px] font-black tracking-tight text-slate-900">Stock Notifications</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5 mb-4">Recent low stock notifications</p>
                      
                      <div className="space-y-3 mb-5">
                        {notifications.slice(0, 3).map((notif) => (
                          <div key={notif.id} className="flex justify-between items-center py-1 border-b border-slate-50 pb-2 last:border-0">
                            <div>
                              <span className="text-xs font-black text-slate-800 block">{notif.item}</span>
                              <span className="text-[11px] font-semibold text-slate-400">{notif.detail}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap ml-2">{notif.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setIsNotificationsModalOpen(true)}
                      className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white w-full py-2.5 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer mt-auto shadow-xs"
                    >
                      <BellAlertIcon className="w-4 h-4 stroke-[2]" />
                      View All Notifications
                    </button>
                  </div>

                  {/* Cache Management Card */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[17px] font-black tracking-tight text-slate-900">Cache Management</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5 mb-4">Manage system cache</p>
                      
                      <div className="space-y-3 mb-5">
                        {[
                          { key: 'app', label: 'Clear Application Cache' },
                          { key: 'config', label: 'Clear Config Cache' },
                          { key: 'route', label: 'Clear Route Cache' },
                          { key: 'view', label: 'Clear View Cache' }
                        ].map((cache) => (
                          <div key={cache.key} className="flex justify-between items-center py-0.5">
                            <span className="text-xs font-bold text-slate-700">{cache.label}</span>
                            <button
                              onClick={() => handleClearCache(cache.key, cache.label.replace('Clear ', ''))}
                              disabled={loadingAction !== null}
                              className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-4 py-1 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center min-w-[64px] cursor-pointer shadow-2xs"
                            >
                              {loadingAction === cache.key ? (
                                <div className="h-3 w-3 border-2 border-[#FF4C00] border-t-transparent rounded-full animate-spin"></div>
                              ) : 'Clear'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Auto Management Card */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[17px] font-black tracking-tight text-slate-900">Auto Management</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5 mb-4">Configure automatic actions</p>
                      
                      <div className="space-y-3 mb-5">
                        {[
                          { action: 'Auto Email Suppliers' },
                          { action: 'Auto Pause Items' },
                          { action: 'Auto Hide Items' },
                          { action: 'Clear Expired Stock' }
                        ].map((rule, idx) => (
                          <div key={idx} className="flex justify-between items-center py-0.5">
                            <span className="text-xs font-bold text-slate-700">{rule.action}</span>
                            <button
                              type="button"
                              onClick={() => setToast({ title: `${rule.action} Configured`, message: 'Automation parameters saved.' })}
                              className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-4 py-1 rounded-xl text-xs font-black transition-all active:scale-95 min-w-[64px] cursor-pointer shadow-2xs"
                            >
                              Set Up
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setIsAutoRulesModalOpen(true)}
                      className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white w-full py-2.5 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer mt-auto shadow-xs"
                    >
                      <SparklesIcon className="w-4 h-4 stroke-[2]" />
                      Manage Auto Rules
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* ================================================================
                SUBTAB: PAYMENT SETTINGS (Exact Match to Screenshot 5cd21168)
               ================================================================ */}
            {activeSubTab === 'payments' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                
                {/* ── 1. Main Payment Settings Card (Matches Screenshot Line-by-Line) ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Top Header: Title, Subtitle, and Sandbox Test Mode Toggle */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 border-b border-slate-50 pb-5">
                    <div>
                      <h2 className="text-[22px] font-black text-slate-900 tracking-tight leading-tight">
                        Payment Settings
                      </h2>
                      <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
                        Configure active payment gateways, Razorpay merchant credentials, and UPI limits.
                      </p>
                    </div>

                    {/* Sandbox Test Mode Switch */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs font-black text-slate-800">Sandbox Test Mode:</span>
                      <button 
                        type="button"
                        onClick={() => {
                          setPayments(prev => {
                            const updated = { ...prev, testMode: !prev.testMode };
                            try {
                              localStorage.setItem('slicesprint_admin_settings_payments_v8', JSON.stringify(updated));
                            } catch (e) {}
                            setToast({
                              title: `Sandbox Mode ${updated.testMode ? 'Enabled' : 'Disabled'}`,
                              message: updated.testMode 
                                ? 'Transactions will run in mock test mode with simulated gateway.' 
                                : 'Live production mode active via Razorpay payment gateway.'
                            });
                            return updated;
                          });
                        }}
                        className={`h-6.5 w-12 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                          payments.testMode ? 'bg-[#FF4C00]' : 'bg-slate-200'
                        }`}
                      >
                        <div className={`h-5.5 w-5.5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                          payments.testMode ? 'translate-x-5.5' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>

                  {/* Form: Exact Fields from Screenshot */}
                  <form onSubmit={handleSavePayments} className="space-y-6">
                    
                    {/* Row 1: 3 Columns (Merchant UPI ID, Min. Free Delivery, Primary Currency) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                      
                      {/* MERCHANT UPI ID */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          MERCHANT UPI ID
                        </label>
                        <input 
                          type="text"
                          value={payments.upiId}
                          onChange={(e) => setPayments({ ...payments, upiId: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                          placeholder="slicesprint@okaxis"
                        />
                      </div>

                      {/* MIN. FREE DELIVERY (₹) */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          MIN. FREE DELIVERY (₹)
                        </label>
                        <input 
                          type="text"
                          value={payments.minFreeDelivery}
                          onChange={(e) => setPayments({ ...payments, minFreeDelivery: e.target.value })}
                          className="w-full text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                          placeholder="299"
                        />
                      </div>

                      {/* PRIMARY CURRENCY */}
                      <div>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2.5">
                          PRIMARY CURRENCY
                        </label>
                        <div className="relative">
                          <select 
                            value={payments.currency}
                            onChange={(e) => setPayments({ ...payments, currency: e.target.value })}
                            className="w-full text-xs font-bold px-4 py-3.5 pr-10 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs cursor-pointer appearance-none"
                          >
                            <option value="INR">INR (₹) Indian Rupee</option>
                            <option value="USD">USD ($) US Dollar</option>
                            <option value="EUR">EUR (€) Euro</option>
                            <option value="GBP">GBP (£) British Pound</option>
                          </select>
                          <ChevronDownIcon className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none stroke-[2.5]" />
                        </div>
                      </div>

                    </div>

                    {/* Row 2: ACCEPTED PAYMENT CHANNELS (4 Styled Cards with Custom Checkboxes) */}
                    <div>
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">
                        ACCEPTED PAYMENT CHANNELS
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        
                        {/* Channel 1: UPI Instant */}
                        <div 
                          onClick={() => setPayments(prev => ({ ...prev, enableUpi: !prev.enableUpi }))}
                          className="flex items-center gap-3.5 p-4 bg-[#FAFBFD] border border-slate-200 hover:border-slate-300 rounded-2xl cursor-pointer transition-all select-none shadow-2xs active:scale-[0.98]"
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                            payments.enableUpi ? 'bg-[#FF4C00] text-white shadow-2xs' : 'border-2 border-slate-300 bg-white'
                          }`}>
                            {payments.enableUpi && <CheckIcon className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-black text-slate-900">UPI Instant</span>
                        </div>

                        {/* Channel 2: Debit / Credit Card */}
                        <div 
                          onClick={() => setPayments(prev => ({ ...prev, enableCards: !prev.enableCards }))}
                          className="flex items-center gap-3.5 p-4 bg-[#FAFBFD] border border-slate-200 hover:border-slate-300 rounded-2xl cursor-pointer transition-all select-none shadow-2xs active:scale-[0.98]"
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                            payments.enableCards ? 'bg-[#FF4C00] text-white shadow-2xs' : 'border-2 border-slate-300 bg-white'
                          }`}>
                            {payments.enableCards && <CheckIcon className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-black text-slate-900">Debit / Credit Card</span>
                        </div>

                        {/* Channel 3: Net Banking */}
                        <div 
                          onClick={() => setPayments(prev => ({ ...prev, enableNetBanking: !prev.enableNetBanking }))}
                          className="flex items-center gap-3.5 p-4 bg-[#FAFBFD] border border-slate-200 hover:border-slate-300 rounded-2xl cursor-pointer transition-all select-none shadow-2xs active:scale-[0.98]"
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                            payments.enableNetBanking ? 'bg-[#FF4C00] text-white shadow-2xs' : 'border-2 border-slate-300 bg-white'
                          }`}>
                            {payments.enableNetBanking && <CheckIcon className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-black text-slate-900">Net Banking</span>
                        </div>

                        {/* Channel 4: Cash on Delivery */}
                        <div 
                          onClick={() => setPayments(prev => ({ ...prev, enableCod: !prev.enableCod }))}
                          className="flex items-center gap-3.5 p-4 bg-[#FAFBFD] border border-slate-200 hover:border-slate-300 rounded-2xl cursor-pointer transition-all select-none shadow-2xs active:scale-[0.98]"
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                            payments.enableCod ? 'bg-[#FF4C00] text-white shadow-2xs' : 'border-2 border-slate-300 bg-white'
                          }`}>
                            {payments.enableCod && <CheckIcon className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-black text-slate-900">Cash on Delivery</span>
                        </div>

                      </div>
                    </div>

                    {/* Row 3: Solid Orange Save Button at Bottom Right */}
                    <div className="flex justify-end pt-2">
                      <button 
                        type="submit"
                        disabled={loadingAction !== null}
                        className="bg-[#FF4C00] hover:bg-[#e64400] text-white px-7 py-3 rounded-2xl text-xs font-black shadow-md shadow-orange-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        {loadingAction === 'payments' && (
                          <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        )}
                        Save Payment Settings
                      </button>
                    </div>

                  </form>
                </div>

                {/* ── 2. Payment Gateway Operational Metrics ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">Today's Volume</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">₹48,250</span>
                      <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">↑ 14.2% vs yesterday</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF4C00] flex items-center justify-center">
                      <BanknotesIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">Gateway Status</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">99.98%</span>
                      <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">● Razorpay Live Node</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">UPI Instant Share</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">68.4%</span>
                      <span className="text-[10px] font-bold text-slate-400 block mt-0.5">Avg latency: 1.1s</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <CreditCardIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">Payout Cycle</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">T+1 Day</span>
                      <span className="text-[10px] font-bold text-slate-400 block mt-0.5">HDFC Merchant Acct</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <ClockIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>
                </div>

                {/* ── 3. Merchant Settlement & Gateway Transactions Table ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Table Header with Title & Filter Controls */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-[17px] font-black text-slate-900 tracking-tight">
                        Merchant Settlement & Gateway Transactions
                      </h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">
                        Real-time payment logs, webhook receipts, and gateway reconciliation.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Search Bar */}
                      <div className="relative">
                        <input
                          type="text"
                          value={paymentSearch}
                          onChange={(e) => setPaymentSearch(e.target.value)}
                          placeholder="Search transaction, customer..."
                          className="text-xs font-bold pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none w-48 sm:w-56"
                        />
                        <MagnifyingGlassIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 stroke-[2.5]" />
                      </div>

                      {/* Status Filter */}
                      <select
                        value={paymentStatusFilter}
                        onChange={(e) => setPaymentStatusFilter(e.target.value)}
                        className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Status</option>
                        <option value="settled">Settled</option>
                        <option value="pending">Pending</option>
                      </select>

                      {/* Export CSV Button */}
                      <button
                        type="button"
                        onClick={handleExportTransactions}
                        className="bg-slate-50 hover:bg-orange-50 hover:text-[#FF4C00] text-slate-700 border border-slate-200 hover:border-orange-200 px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <ArrowDownTrayIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Transactions Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-3 px-4">Transaction ID</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Order ID</th>
                          <th className="py-3 px-4">Payment Method</th>
                          <th className="py-3 px-4 text-right">Amount</th>
                          <th className="py-3 px-4 text-center">Gateway Status</th>
                          <th className="py-3 px-4">Date & Time</th>
                          <th className="py-3 px-4 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {displayedTransactions.length === 0 ? (
                          <tr>
                            <td colSpan="8" className="py-8 text-center text-xs font-bold text-slate-400">
                              No payment transactions match the filter criteria.
                            </td>
                          </tr>
                        ) : (
                          displayedTransactions.map((tx) => (
                            <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                              {/* Transaction ID */}
                              <td className="py-3.5 px-4 font-mono font-black text-xs text-slate-900">
                                {tx.id}
                              </td>

                              {/* Customer with Authentic Project Avatar */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={tx.avatar}
                                    alt={tx.customer}
                                    className="w-8 h-8 min-w-8 rounded-full object-cover border border-slate-100 shadow-2xs"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = '/images/Reviews/user_1.png';
                                    }}
                                  />
                                  <div>
                                    <span className="font-black text-xs text-slate-900 block leading-tight">{tx.customer}</span>
                                    <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">{tx.email}</span>
                                  </div>
                                </div>
                              </td>

                              {/* Order ID */}
                              <td className="py-3.5 px-4">
                                <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                                  {tx.orderId}
                                </span>
                              </td>

                              {/* Payment Method */}
                              <td className="py-3.5 px-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black ${
                                  tx.methodType === 'upi'
                                    ? 'bg-orange-50 text-[#FF4C00] border border-orange-100'
                                    : tx.methodType === 'card'
                                    ? 'bg-blue-50 text-blue-600 border border-blue-100'
                                    : tx.methodType === 'netbanking'
                                    ? 'bg-purple-50 text-purple-600 border border-purple-100'
                                    : 'bg-amber-50 text-amber-700 border border-amber-100'
                                }`}>
                                  ● {tx.method}
                                </span>
                              </td>

                              {/* Amount in Indian Rupees */}
                              <td className="py-3.5 px-4 text-right font-black text-xs text-slate-900">
                                ₹{tx.amount.toLocaleString()}
                              </td>

                              {/* Gateway Status */}
                              <td className="py-3.5 px-4 text-center">
                                <span className={`inline-flex items-center justify-center px-3 py-0.5 text-[10px] font-black rounded-full uppercase tracking-wider ${
                                  tx.status === 'Settled'
                                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                    : 'bg-amber-50 text-amber-600 border border-amber-100'
                                }`}>
                                  ● {tx.status}
                                </span>
                              </td>

                              {/* Date & Time */}
                              <td className="py-3.5 px-4 text-xs font-semibold text-slate-500 whitespace-nowrap">
                                <div>{tx.date}</div>
                                <div className="text-[10px] text-slate-400">{tx.time}</div>
                              </td>

                              {/* Action: View Receipt Modal */}
                              <td className="py-3.5 px-4 text-center">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedReceipt(tx);
                                    setIsReceiptModalOpen(true);
                                  }}
                                  title="View Transaction Receipt"
                                  className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 inline-flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-2xs"
                                >
                                  <EyeIcon className="w-4 h-4 stroke-[2]" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Setted Limit Controls for Transactions */}
                  <div className="border-t border-slate-100 mt-5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        Showing <strong className="text-slate-800">{displayedTransactions.length}</strong> of{' '}
                        <strong className="text-slate-800">{filteredTransactions.length}</strong> transactions
                      </span>

                      {/* Limit Pill Chooser: 4 | 8 | All */}
                      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                        <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">LIMIT:</span>
                        {[4, 8].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => { setPaymentLimit(num); setPaymentShowAll(false); }}
                            className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                              !paymentShowAll && paymentLimit === num
                                ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setPaymentShowAll(true)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                            paymentShowAll
                              ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    {/* View All Transactions Toggle Button */}
                    <button
                      type="button"
                      onClick={() => setPaymentShowAll(prev => !prev)}
                      className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>{paymentShowAll ? '< SHOW 4 TRANSACTIONS' : 'VIEW ALL TRANSACTIONS >'}</span>
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* ================================================================
                SUBTAB: EMAIL ALERTS & ROUTING (Exact Match to Screenshot b78fb410)
               ================================================================ */}
            {activeSubTab === 'alerts' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                
                {/* ── 1. Main Email Alerts & Routing Card (Matches Screenshot Line-by-Line) ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Header: Title and Subtitle */}
                  <div className="mb-8">
                    <h2 className="text-[22px] font-black text-slate-900 tracking-tight leading-tight">
                      Email Alerts & Routing
                    </h2>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
                      Configure automated notifications, recipient routing, and mail frequencies.
                    </p>
                  </div>

                  {/* ADMIN NOTIFICATIONS RECIPIENT LIST Input and Add Button */}
                  <div className="mb-8">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">
                      ADMIN NOTIFICATIONS RECIPIENT LIST
                    </label>
                    <form onSubmit={handleAddEmailRecipient} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <input 
                        type="email" 
                        value={newRecipientInput}
                        onChange={(e) => setNewRecipientInput(e.target.value)}
                        placeholder="e.g. notifications@slicesprint.com"
                        className="flex-1 text-xs font-bold px-4 py-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none transition-all text-slate-900 shadow-2xs"
                      />
                      <button 
                        type="submit"
                        className="bg-[#FF4C00] hover:bg-[#e64400] text-white px-7 py-3.5 rounded-2xl text-xs font-black shadow-md shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                      >
                        Add Email
                      </button>
                    </form>

                    {/* Active Recipient Tags Directory */}
                    {emailRecipients.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 mt-4">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mr-1">Active Subscribers:</span>
                        {emailRecipients.map((rec) => (
                          <span 
                            key={rec.id}
                            className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAFBFD] border border-slate-200 rounded-full text-xs font-bold text-slate-800 shadow-2xs transition-all hover:border-slate-300"
                          >
                            <img 
                              src={rec.avatar} 
                              alt={rec.name} 
                              className="w-4 h-4 rounded-full object-cover" 
                              onError={(e) => { e.target.onerror = null; e.target.src = '/images/Reviews/user_1.png'; }}
                            />
                            <span>{rec.email}</span>
                            <span className="text-[10px] text-slate-400 font-semibold hidden sm:inline">({rec.role})</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveEmailRecipient(rec.id, rec.email)}
                              title={`Remove ${rec.email}`}
                              className="text-slate-400 hover:text-red-500 ml-0.5 text-sm font-bold leading-none cursor-pointer"
                            >
                              &times;
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* NOTIFICATION FREQUENCY RULES Sub-card (Matches Screenshot Exactly) */}
                  <div className="border border-slate-100 rounded-3xl p-6 sm:p-7 bg-[#FAFBFD] space-y-6">
                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                      NOTIFICATION FREQUENCY RULES
                    </h4>

                    {/* Row 1: Low Stock Re-alert Interval */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <span className="text-sm font-black text-slate-900">
                        Low Stock Re-alert Interval
                      </span>
                      <div className="relative">
                        <select 
                          value={emailFrequencyRules.realertInterval}
                          onChange={(e) => {
                            const updated = { ...emailFrequencyRules, realertInterval: e.target.value };
                            setEmailFrequencyRules(updated);
                            try { localStorage.setItem('slicesprint_admin_email_rules_v8', JSON.stringify(updated)); } catch(e){}
                            setToast({ title: 'Re-alert Interval Updated', message: `Low stock alerts scheduled ${updated.realertInterval.toLowerCase()}.` });
                          }}
                          className="rounded-2xl border border-slate-200 bg-white px-5 py-2.5 pr-10 text-xs font-black text-slate-800 shadow-2xs cursor-pointer appearance-none focus:outline-none focus:border-[#FF4C00]"
                        >
                          <option value="Every 2 Hours">Every 2 Hours</option>
                          <option value="Every 4 Hours">Every 4 Hours</option>
                          <option value="Every 6 Hours">Every 6 Hours</option>
                          <option value="Once Daily">Once Daily</option>
                        </select>
                        <ChevronDownIcon className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none stroke-[2.5]" />
                      </div>
                    </div>

                    {/* Row 2: Daily Sales Summary Delivery Time */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-sm font-black text-slate-900">
                        Daily Sales Summary Delivery Time
                      </span>
                      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-black text-slate-800 shadow-2xs text-center inline-block">
                        {emailFrequencyRules.dailyDigestTime}
                      </div>
                    </div>

                    {/* Row 3: SMTP Server Status */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-sm font-black text-slate-900">
                        SMTP Server Status
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={handleTestSmtpConnection}
                          disabled={loadingAction === 'smtp_test'}
                          className="text-slate-400 hover:text-[#FF4C00] text-[11px] font-black underline cursor-pointer"
                        >
                          {loadingAction === 'smtp_test' ? 'Testing...' : 'Test Connection'}
                        </button>
                        <span className="bg-[#E6FBF2] text-[#059669] border border-[#A7F3D0] px-4 py-2 rounded-full text-xs font-black tracking-wider uppercase flex items-center gap-2 shadow-2xs select-none">
                          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                          CONNECTED
                        </span>
                      </div>
                    </div>

                  </div>

                </div>

                {/* ── 2. Email Server & Routing Operational Metrics ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">Emails Sent Today</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">142</span>
                      <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">● 100% In-Queue Delivered</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF4C00] flex items-center justify-center">
                      <EnvelopeIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">SMTP Server Node</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">Google SMTP</span>
                      <span className="text-[10px] font-bold text-slate-400 block mt-0.5">smtp.gmail.com:587</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">Deliverability Rate</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">99.8%</span>
                      <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">0 Hard Bounces</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <ShieldCheckIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">Next Scheduled Digest</span>
                      <span className="text-xl font-black text-slate-900 mt-0.5 block">09:00 PM</span>
                      <span className="text-[10px] font-bold text-slate-400 block mt-0.5">Automated Daily Report</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <ClockIcon className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>
                </div>

                {/* ── 3. Automated Notification Logs & Delivery Queue Table with Setted Limits ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Table Header with Search and Export CSV */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-[17px] font-black text-slate-900 tracking-tight">
                        Notification Logs & Delivery Queue
                      </h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">
                        Audit trail for inventory re-alerts, daily sales digests, and customer order triggers.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Search Bar */}
                      <div className="relative">
                        <input
                          type="text"
                          value={emailLogSearch}
                          onChange={(e) => setEmailLogSearch(e.target.value)}
                          placeholder="Search log, recipient, event..."
                          className="text-xs font-bold pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none w-48 sm:w-56"
                        />
                        <MagnifyingGlassIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 stroke-[2.5]" />
                      </div>

                      {/* Status Filter */}
                      <select
                        value={emailLogStatusFilter}
                        onChange={(e) => setEmailLogStatusFilter(e.target.value)}
                        className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Status</option>
                        <option value="delivered">Delivered</option>
                        <option value="queued">Queued</option>
                      </select>

                      {/* Export CSV Button */}
                      <button
                        type="button"
                        onClick={handleExportEmailLogs}
                        className="bg-slate-50 hover:bg-orange-50 hover:text-[#FF4C00] text-slate-700 border border-slate-200 hover:border-orange-200 px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <ArrowDownTrayIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Logs Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-3 px-4">Log ID</th>
                          <th className="py-3 px-4">Recipient</th>
                          <th className="py-3 px-4">Event Trigger / Subject</th>
                          <th className="py-3 px-4">Related Item</th>
                          <th className="py-3 px-4 text-center">Status</th>
                          <th className="py-3 px-4">Dispatch Time</th>
                          <th className="py-3 px-4 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {displayedEmailLogs.length === 0 ? (
                          <tr>
                            <td colSpan="7" className="py-8 text-center text-xs font-bold text-slate-400">
                              No email notification logs match the filter criteria.
                            </td>
                          </tr>
                        ) : (
                          displayedEmailLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                              {/* Log ID */}
                              <td className="py-3.5 px-4 font-mono font-black text-xs text-slate-900">
                                {log.id}
                              </td>

                              {/* Recipient with Authentic Avatar */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={log.avatar}
                                    alt={log.recipientName}
                                    className="w-8 h-8 min-w-8 rounded-full object-cover border border-slate-100 shadow-2xs"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = '/images/Reviews/user_1.png';
                                    }}
                                  />
                                  <div>
                                    <span className="font-black text-xs text-slate-900 block leading-tight">{log.recipientName}</span>
                                    <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">{log.recipient}</span>
                                  </div>
                                </div>
                              </td>

                              {/* Event / Subject */}
                              <td className="py-3.5 px-4 max-w-xs">
                                <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded-md bg-orange-50 text-[#FF4C00] uppercase tracking-wider mb-1">
                                  {log.event}
                                </span>
                                <p className="text-xs font-bold text-slate-800 line-clamp-1 leading-snug">{log.subject}</p>
                              </td>

                              {/* Related Dish / Ingredient Image */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2">
                                  <img 
                                    src={log.itemImg} 
                                    alt={log.item} 
                                    className="w-8 h-8 rounded-lg object-cover border border-slate-100 shadow-2xs flex-shrink-0"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                                    }}
                                  />
                                  <span className="text-xs font-bold text-slate-700 truncate max-w-[110px]">{log.item}</span>
                                </div>
                              </td>

                              {/* Delivery Status */}
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-flex items-center justify-center px-3 py-0.5 text-[10px] font-black rounded-full uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">
                                  ● {log.status}
                                </span>
                              </td>

                              {/* Dispatch Timestamp */}
                              <td className="py-3.5 px-4 text-xs font-semibold text-slate-500 whitespace-nowrap">
                                <div>{log.date}</div>
                                <div className="text-[10px] text-slate-400">{log.time}</div>
                              </td>

                              {/* Actions */}
                              <td className="py-3.5 px-4 text-center">
                                <div className="flex items-center justify-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedEmailPreview(log);
                                      setIsEmailPreviewModalOpen(true);
                                    }}
                                    title="Preview Email Message"
                                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 inline-flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-2xs"
                                  >
                                    <EyeIcon className="w-4 h-4 stroke-[2]" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSendTestEmail(log)}
                                    title="Resend / Test Dispatch"
                                    disabled={loadingAction === `test_send_${log.id}`}
                                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 inline-flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-2xs"
                                  >
                                    {loadingAction === `test_send_${log.id}` ? (
                                      <div className="w-3 h-3 border-2 border-[#FF4C00] border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                      <PaperAirplaneIcon className="w-3.5 h-3.5 stroke-[2]" />
                                    )}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Setted Limit Controls for Email Logs */}
                  <div className="border-t border-slate-100 mt-5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        Showing <strong className="text-slate-800">{displayedEmailLogs.length}</strong> of{' '}
                        <strong className="text-slate-800">{filteredEmailLogs.length}</strong> email logs
                      </span>

                      {/* Limit Pill Chooser: 4 | 8 | All */}
                      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                        <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">LIMIT:</span>
                        {[4, 8].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => { setEmailLogLimit(num); setEmailLogShowAll(false); }}
                            className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                              !emailLogShowAll && emailLogLimit === num
                                ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setEmailLogShowAll(true)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                            emailLogShowAll
                              ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    {/* View All Logs Toggle Button */}
                    <button
                      type="button"
                      onClick={() => setEmailLogShowAll(prev => !prev)}
                      className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>{emailLogShowAll ? '< SHOW 4 LOGS' : 'VIEW ALL LOGS >'}</span>
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* ================================================================
                SUBTAB: SECURITY SETTINGS & AUDIT LOGS
               ================================================================ */}
            {activeSubTab === 'security' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  <div className="mb-5 border-b border-slate-50 pb-4">
                    <h2 className="text-[19px] font-black text-slate-900 tracking-tight">Security & Access Controls</h2>
                    <p className="text-xs sm:text-sm font-semibold text-slate-400 mt-1">
                      Configure Two-Factor requirements, session constraints, and review admin actions history.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4 p-4 border border-orange-100 bg-[#FFF5F0]/60 rounded-2xl">
                      <div className="flex gap-3">
                        <LockClosedIcon className="h-5 w-5 text-[#FF4C00] flex-shrink-0" />
                        <div>
                          <span className="text-xs font-black text-slate-900 block">Two-Factor Authentication (2FA)</span>
                          <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">Authenticator app verification enforced on all admin sign-ins.</span>
                        </div>
                      </div>
                      <span className="bg-[#FFF0EB] text-[#FF4C00] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider select-none">
                        Enforced
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-4 pt-1">
                      <div>
                        <span className="text-xs font-black text-slate-900 block">Administrator Session Timeout</span>
                        <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">Auto log out inactive admin sessions after set timeframe.</span>
                      </div>
                      <select className="text-xs font-bold bg-[#FAFBFD] border border-slate-200 px-3.5 py-2 rounded-xl text-slate-700 cursor-pointer">
                        <option>15 Minutes</option>
                        <option>30 Minutes</option>
                        <option defaultValue>60 Minutes</option>
                        <option>120 Minutes</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* System Audit Logs with Setted Limits & Staff Avatars */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-[17px] font-black text-slate-900 tracking-tight">System Audit Logs</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">Trace history of configuration updates, cache clears, and session logins.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={handleExportAuditLogs}
                        className="border border-slate-200 hover:bg-slate-50 text-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowDownTrayIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                        Export CSV
                      </button>
                      <button 
                        onClick={() => setToast({ title: 'Audit Logs Refreshed', message: 'Retrieved latest administrative activities.' })}
                        className="bg-slate-50 hover:bg-slate-100 text-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowPathIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                        Refresh
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-100">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FAFBFD] border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-3 px-4">Action</th>
                          <th className="py-3 px-4">Admin User</th>
                          <th className="py-3 px-4">IP Address</th>
                          <th className="py-3 px-4 text-right">Date & Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {displayedAuditLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-slate-50/40 transition-colors">
                            <td className="py-3.5 px-4 text-xs font-black text-slate-800">{log.action}</td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <img
                                  src={log.avatar}
                                  alt={log.user}
                                  className="w-7 h-7 rounded-full object-cover border border-slate-100"
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/images/Reviews/user_1.png';
                                  }}
                                />
                                <div>
                                  <span className="text-xs font-black text-slate-900 block leading-tight">{log.user}</span>
                                  <span className="text-[10px] font-semibold text-slate-400">{log.email}</span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-mono text-slate-400">{log.ip}</td>
                            <td className="py-3.5 px-4 text-xs font-bold text-slate-500 text-right">{log.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Setted Limit Controls for Audit Logs */}
                  <div className="border-t border-slate-100 mt-4 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        Showing <strong className="text-slate-800">{displayedAuditLogs.length}</strong> of{' '}
                        <strong className="text-slate-800">{auditLogs.length}</strong> logs
                      </span>

                      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                        <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">LIMIT:</span>
                        {[5, 10].map((num) => (
                          <button
                            key={num}
                            onClick={() => { setAuditLimit(num); setAuditShowAll(false); }}
                            className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                              !auditShowAll && auditLimit === num
                                ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <button
                          onClick={() => setAuditShowAll(true)}
                          className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                            auditShowAll
                              ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => setAuditShowAll(!auditShowAll)}
                      className="px-3.5 py-1.5 border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/30 rounded-xl text-xs font-black tracking-wider uppercase transition-all cursor-pointer active:scale-95"
                    >
                      {auditShowAll ? '< SHOW LESS' : 'VIEW ALL AUDIT LOGS >'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================================
                SUBTAB: SYSTEM DIAGNOSTICS & TELEMETRY (Exact Match to Screenshot 81b1ec8f)
               ================================================================ */}
            {activeSubTab === 'system' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                
                {/* ── 1. Main System Diagnostics Card (Matches Screenshot Line-by-Line) ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Header: Title and Subtitle */}
                  <div className="mb-8">
                    <h2 className="text-[22px] font-black text-slate-900 tracking-tight leading-tight">
                      System Diagnostics
                    </h2>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-400 mt-1">
                      Real-time telemetry and resource usage statistics of the operational backend.
                    </p>
                  </div>

                  {/* 4 Telemetry Metric Cards Grid Matching Screenshot Exactly */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    
                    {/* Card 1: CPU LOAD */}
                    <div className="p-6 bg-[#FAFBFD] border border-slate-100 rounded-3xl flex flex-col justify-between shadow-2xs">
                      <div>
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-2">
                          CPU LOAD
                        </span>
                        <span className="text-3xl font-black text-slate-900 block mb-3">
                          1.2%
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-[11px] font-black text-emerald-600 uppercase tracking-wide">
                          OPERATIONAL
                        </span>
                      </div>
                    </div>

                    {/* Card 2: MEMORY USED */}
                    <div className="p-6 bg-[#FAFBFD] border border-slate-100 rounded-3xl flex flex-col justify-between shadow-2xs">
                      <div>
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-2">
                          MEMORY USED
                        </span>
                        <span className="text-3xl font-black text-slate-900 block mb-3">
                          324 MB
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                          OF 2048 MB MAX
                        </span>
                      </div>
                    </div>

                    {/* Card 3: PRIMARY DATABASE */}
                    <div className="p-6 bg-[#FAFBFD] border border-slate-100 rounded-3xl flex flex-col justify-between shadow-2xs">
                      <div>
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-2">
                          PRIMARY DATABASE
                        </span>
                        <span className="text-xl sm:text-[22px] font-black text-slate-900 leading-tight block mb-3">
                          MongoDB Cluster
                        </span>
                      </div>
                      <div>
                        <span className="bg-[#E6FBF2] text-[#059669] px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider inline-block">
                          CONNECTED
                        </span>
                      </div>
                    </div>

                    {/* Card 4: REDIS CACHE */}
                    <div className="p-6 bg-[#FAFBFD] border border-slate-100 rounded-3xl flex flex-col justify-between shadow-2xs">
                      <div>
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-2">
                          REDIS CACHE
                        </span>
                        <span className="text-xl sm:text-[22px] font-black text-slate-900 leading-tight block mb-3">
                          Active Store
                        </span>
                      </div>
                      <div>
                        <span className="bg-[#E6FBF2] text-[#059669] px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider inline-block">
                          ACTIVE
                        </span>
                      </div>
                    </div>

                  </div>

                </div>

                {/* ── 2. Row 2: Specification Profile & Pruning Triggers (Matches Screenshot Side-by-Side) ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Card: Specification Profile */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[19px] font-black text-slate-900 tracking-tight mb-6">
                        Specification Profile
                      </h3>
                      
                      <div className="space-y-4 text-xs font-semibold">
                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-500 font-bold">Node.js Engine</span>
                          <span className="font-black text-slate-900 text-sm">v18.20.1</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-500 font-bold">React Framework</span>
                          <span className="font-black text-slate-900 text-sm">v18.3.1</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-500 font-bold">Vite Bundler</span>
                          <span className="font-black text-slate-900 text-sm">v5.4.21</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-500 font-bold">Environment</span>
                          <span className="bg-[#E6FBF2] text-[#059669] px-3.5 py-1 rounded-md text-[11px] font-black tracking-wider uppercase">
                            PRODUCTION
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Card: Pruning Triggers */}
                  <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                      <h3 className="text-[19px] font-black text-slate-900 tracking-tight mb-6">
                        Pruning Triggers
                      </h3>

                      <div className="space-y-4">
                        {[
                          { key: 'app', label: 'Clear Application Cache' },
                          { key: 'config', label: 'Clear Config Cache' },
                          { key: 'route', label: 'Clear Route Cache' }
                        ].map((item) => (
                          <div key={item.key} className="flex justify-between items-center py-1">
                            <span className="text-xs font-bold text-slate-800">{item.label}</span>
                            <button 
                              type="button"
                              disabled={loadingAction === `cache_${item.key}`}
                              onClick={() => handleClearCache(`cache_${item.key}`, item.label.replace('Clear ', ''))}
                              className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-1.5 rounded-full text-xs font-black transition-all active:scale-95 shadow-2xs cursor-pointer min-w-[76px] flex items-center justify-center"
                            >
                              {loadingAction === `cache_${item.key}` ? (
                                <div className="w-3.5 h-3.5 border-2 border-[#FF4C00] border-t-transparent rounded-full animate-spin"></div>
                              ) : 'Clear'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* ── 3. Subsystem Health Probes & Diagnostic History Table with Setted Limits ── */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.02)]">
                  
                  {/* Table Header with Search and Export CSV */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-[17px] font-black text-slate-900 tracking-tight">
                        Subsystem Health Probes & Diagnostic History
                      </h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">
                        Automated backend telemetry monitoring, latency probes, and connection pools.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Search Bar */}
                      <div className="relative">
                        <input
                          type="text"
                          value={systemCheckSearch}
                          onChange={(e) => setSystemCheckSearch(e.target.value)}
                          placeholder="Search probe, subsystem..."
                          className="text-xs font-bold pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] focus:border-[#FF4C00] focus:outline-none w-48 sm:w-56"
                        />
                        <MagnifyingGlassIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 stroke-[2.5]" />
                      </div>

                      {/* Status Filter */}
                      <select
                        value={systemCheckStatusFilter}
                        onChange={(e) => setSystemCheckStatusFilter(e.target.value)}
                        className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Status</option>
                        <option value="operational">Operational</option>
                        <option value="optimized">Optimized</option>
                        <option value="synced">Synced</option>
                      </select>

                      {/* Export CSV Button */}
                      <button
                        type="button"
                        onClick={handleExportSystemChecks}
                        className="bg-slate-50 hover:bg-orange-50 hover:text-[#FF4C00] text-slate-700 border border-slate-200 hover:border-orange-200 px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <ArrowDownTrayIcon className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Health Probes Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="py-3 px-4">Probe ID</th>
                          <th className="py-3 px-4">Subsystem / Node</th>
                          <th className="py-3 px-4">Inspector</th>
                          <th className="py-3 px-4">Telemetry Metric</th>
                          <th className="py-3 px-4 text-center">Health Status</th>
                          <th className="py-3 px-4">Probe Timestamp</th>
                          <th className="py-3 px-4 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {displayedSystemChecks.length === 0 ? (
                          <tr>
                            <td colSpan="7" className="py-8 text-center text-xs font-bold text-slate-400">
                              No subsystem diagnostics match the filter criteria.
                            </td>
                          </tr>
                        ) : (
                          displayedSystemChecks.map((chk) => (
                            <tr key={chk.id} className="hover:bg-slate-50/70 transition-colors">
                              {/* Probe ID */}
                              <td className="py-3.5 px-4 font-mono font-black text-xs text-slate-900">
                                {chk.id}
                              </td>

                              {/* Subsystem / Node with Authentic Project Image */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={chk.image}
                                    alt={chk.subsystem}
                                    className="w-8 h-8 rounded-xl object-cover border border-slate-100 shadow-2xs flex-shrink-0"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                                    }}
                                  />
                                  <span className="font-black text-xs text-slate-900 block leading-tight">
                                    {chk.subsystem}
                                  </span>
                                </div>
                              </td>

                              {/* Inspector with Project Avatar */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2">
                                  <img
                                    src={chk.avatar}
                                    alt={chk.inspector}
                                    className="w-7 h-7 rounded-full object-cover border border-slate-100 shadow-2xs"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = '/images/Reviews/user_1.png';
                                    }}
                                  />
                                  <div>
                                    <span className="font-bold text-xs text-slate-900 block leading-tight">{chk.inspector}</span>
                                    <span className="text-[10px] text-slate-400 block">{chk.email}</span>
                                  </div>
                                </div>
                              </td>

                              {/* Telemetry Metric */}
                              <td className="py-3.5 px-4 text-xs font-bold text-slate-700">
                                {chk.metric}
                              </td>

                              {/* Status Badge */}
                              <td className="py-3.5 px-4 text-center">
                                <span className={`inline-flex items-center justify-center px-3 py-0.5 text-[10px] font-black rounded-full uppercase tracking-wider ${
                                  chk.status === 'Operational'
                                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                    : chk.status === 'Optimized'
                                    ? 'bg-blue-50 text-blue-600 border border-blue-100'
                                    : 'bg-purple-50 text-purple-600 border border-purple-100'
                                }`}>
                                  ● {chk.status}
                                </span>
                              </td>

                              {/* Probe Timestamp */}
                              <td className="py-3.5 px-4 text-xs font-semibold text-slate-500 whitespace-nowrap">
                                <div>{chk.date}</div>
                                <div className="text-[10px] text-slate-400">{chk.time}</div>
                              </td>

                              {/* Action Buttons */}
                              <td className="py-3.5 px-4 text-center">
                                <div className="flex items-center justify-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedTrace(chk);
                                      setIsTraceModalOpen(true);
                                    }}
                                    title="View Telemetry Trace"
                                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 inline-flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-2xs"
                                  >
                                    <EyeIcon className="w-4 h-4 stroke-[2]" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRunDiagnosticProbe(chk)}
                                    title="Re-run Diagnostic Probe"
                                    disabled={loadingAction === `probe_${chk.id}`}
                                    className="w-8 h-8 rounded-full bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-[#FF4C00] border border-slate-200 hover:border-orange-200 inline-flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-2xs"
                                  >
                                    {loadingAction === `probe_${chk.id}` ? (
                                      <div className="w-3 h-3 border-2 border-[#FF4C00] border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                      <ArrowPathIcon className="w-3.5 h-3.5 stroke-[2]" />
                                    )}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Setted Limit Controls for Health Probes */}
                  <div className="border-t border-slate-100 mt-5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        Showing <strong className="text-slate-800">{displayedSystemChecks.length}</strong> of{' '}
                        <strong className="text-slate-800">{filteredSystemChecks.length}</strong> diagnostic checks
                      </span>

                      {/* Limit Pill Chooser: 4 | 8 | All */}
                      <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 text-xs font-bold">
                        <span className="text-[10px] uppercase font-black text-slate-400 px-1.5">LIMIT:</span>
                        {[4, 8].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => { setSystemCheckLimit(num); setSystemCheckShowAll(false); }}
                            className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                              !systemCheckShowAll && systemCheckLimit === num
                                ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setSystemCheckShowAll(true)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${
                            systemCheckShowAll
                              ? 'bg-[#FF4C00] text-white font-black shadow-xs'
                              : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    {/* View All Checks Toggle Button */}
                    <button
                      type="button"
                      onClick={() => setSystemCheckShowAll(prev => !prev)}
                      className="border-2 border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 bg-white px-7 py-2 rounded-full text-xs font-black tracking-wider uppercase transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>{systemCheckShowAll ? '< SHOW 4 CHECKS' : 'VIEW ALL CHECKS >'}</span>
                    </button>
                  </div>

                </div>

              </div>
            )}

          </div>

        </div>
      </div>

      {/* ========================================================
          EDIT MODAL: Edit Threshold - [Category Name]
         ======================================================== */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.15)] text-left animate-in fade-in zoom-in-95 duration-200 relative">
            
            {/* Header with Circular Project Image */}
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-3">
                <img 
                  src={editingItem.image} 
                  alt={editingItem.name} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-100" 
                />
                <div>
                  <h3 className="text-[16px] font-black tracking-tight text-slate-900">
                    Edit {editingItem.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-400">Stock threshold & alerts</p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-[24px] font-light leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>
            
            {/* Form */}
            <form onSubmit={handleSaveThreshold} className="space-y-4">
              
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  Current Threshold
                </label>
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl select-none">
                  <span className="text-xs font-black text-slate-500">{editingItem.threshold}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase">{editingItem.unit}</span>
                </div>
              </div>
              
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  Alert When Stock Below
                </label>
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAFBFD] border border-slate-200 rounded-2xl focus-within:border-[#FF4C00] transition-all">
                  <input 
                    type="number"
                    required
                    min="0"
                    max={editingItem.max}
                    value={modalThreshold}
                    onChange={(e) => setModalThreshold(e.target.value)}
                    className="w-full bg-transparent text-xs font-black text-slate-900 focus:outline-none"
                  />
                  <span className="text-[10px] font-black text-slate-400 uppercase select-none">{editingItem.unit}</span>
                </div>
                <p className="text-[11px] font-semibold text-slate-400 mt-1 leading-tight">
                  You will be notified when stock quantity falls below this value.
                </p>
              </div>

              {/* Email Notification Toggle */}
              <div className="flex items-center justify-between py-2 border-t border-b border-slate-50 my-2">
                <span className="text-xs font-black text-slate-800">Email Notification</span>
                <button 
                  type="button"
                  onClick={() => setModalEmailNotification(!modalEmailNotification)}
                  className={`h-5.5 w-10 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                    modalEmailNotification ? 'bg-[#FF4C00]' : 'bg-slate-200'
                  }`}
                >
                  <div className={`h-4.5 w-4.5 rounded-full bg-white transition-transform duration-200 shadow-sm ${
                    modalEmailNotification ? 'translate-x-4.5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Tag Input for Notify Emails */}
              {modalEmailNotification && (
                <div>
                  <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                    Notify These Emails
                  </label>
                  
                  <div className="flex flex-wrap gap-1.5 items-center p-2 rounded-2xl border border-slate-200 bg-[#FAFBFD] relative">
                    {modalNotifyEmails.map((email) => (
                      <span key={email} className="flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold text-slate-700 bg-slate-200/60 rounded-lg select-none">
                        <span>{email}</span>
                        <button 
                          type="button"
                          onClick={() => handleRemoveEmailTag(email)} 
                          className="text-slate-400 hover:text-red-500 font-black cursor-pointer leading-none"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                    
                    <input 
                      type="text"
                      placeholder={modalNotifyEmails.length === 0 ? "Type email and press Enter..." : "+ add email"}
                      value={modalEmailInput}
                      onChange={(e) => setModalEmailInput(e.target.value)}
                      onKeyDown={handleAddEmailTag}
                      className="flex-1 min-w-[120px] text-xs font-bold bg-transparent outline-none py-1 text-slate-800"
                    />
                  </div>
                </div>
              )}

              {/* Footer Buttons */}
              <div className="flex gap-2 justify-end pt-3 border-t border-slate-50 mt-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50/20 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-[#FF4C00] hover:bg-[#e64400] text-white px-5 py-2 rounded-xl text-xs font-black shadow-xs active:scale-95 transition-all cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          NOTIFICATIONS FEED MODAL (View All Notifications)
         ======================================================== */}
      {isNotificationsModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.15)] text-left animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF4C00] flex items-center justify-center">
                  <BellAlertIcon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">All Stock Notifications</h3>
                  <p className="text-xs font-semibold text-slate-400">Real-time alerts and replenishment logs</p>
                </div>
              </div>
              <button 
                onClick={() => setIsNotificationsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl font-light cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {notifications.map((notif) => (
                <div key={notif.id} className="p-3.5 rounded-2xl bg-[#FAFBFD] border border-slate-100 flex items-start justify-between gap-3">
                  <div>
                    <h5 className="text-xs font-black text-slate-900 leading-tight">{notif.item}</h5>
                    <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{notif.detail}</p>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 whitespace-nowrap bg-white px-2 py-0.5 rounded-md border border-slate-100">
                    {notif.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setIsNotificationsModalOpen(false)}
                className="bg-[#FF4C00] text-white px-5 py-2 rounded-xl text-xs font-black cursor-pointer shadow-xs active:scale-95"
              >
                Close Feed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          AUTO RULES CONFIGURATION MODAL
         ======================================================== */}
      {isAutoRulesModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.15)] text-left animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF4C00] flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Manage Automation Rules</h3>
                  <p className="text-xs font-semibold text-slate-400">Configure self-executing inventory policies</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAutoRulesModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl font-light cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Auto Email Suppliers', desc: 'Sends email to registered suppliers when stock drops below threshold' },
                { title: 'Auto Pause Out of Stock Items', desc: 'Temporarily flags dishes as out-of-stock on the public menu' },
                { title: 'Auto Hide Expired Ingredients', desc: 'Automatically disallows expired batches from order preparation' },
                { title: 'Daily Inventory Cleanup', desc: 'Auto-purges zero quantity scratch records after 30 days' }
              ].map((rule, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAFBFD] border border-slate-100">
                  <div>
                    <h5 className="text-xs font-black text-slate-900 leading-tight">{rule.title}</h5>
                    <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{rule.desc}</p>
                  </div>
                  <input 
                    type="checkbox" 
                    defaultChecked={idx < 2} 
                    className="h-4 w-4 accent-[#FF4C00] rounded cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => setIsAutoRulesModalOpen(false)}
                className="border border-[#FF4C00] text-[#FF4C00] px-4 py-2 rounded-xl text-xs font-black cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsAutoRulesModalOpen(false);
                  setToast({ title: 'Rules Saved', message: 'Automation policies updated and active.' });
                }}
                className="bg-[#FF4C00] text-white px-5 py-2 rounded-xl text-xs font-black cursor-pointer shadow-xs active:scale-95"
              >
                Save Rules
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TRANSACTION RECEIPT MODAL
         ======================================================== */}
      {isReceiptModalOpen && selectedReceipt && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.15)] text-left animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
              <div>
                <span className="text-[10px] font-black uppercase text-[#FF4C00] tracking-widest block">SLICESPRINT OFFICIAL RECEIPT</span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">{selectedReceipt.id}</h3>
                <span className="text-xs font-semibold text-slate-400">Order Ref: {selectedReceipt.orderId}</span>
              </div>
              <button 
                onClick={() => setIsReceiptModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl font-light cursor-pointer leading-none"
              >
                &times;
              </button>
            </div>

            {/* Customer & Payment Gateway Summary */}
            <div className="bg-[#FAFBFD] border border-slate-100 rounded-2xl p-4 mb-4 space-y-3">
              <div className="flex items-center gap-3">
                <img 
                  src={selectedReceipt.avatar} 
                  alt={selectedReceipt.customer} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/Reviews/user_1.png';
                  }}
                />
                <div>
                  <h4 className="text-xs font-black text-slate-900">{selectedReceipt.customer}</h4>
                  <span className="text-[11px] font-semibold text-slate-400 block">{selectedReceipt.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/60 text-xs">
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Method</span>
                  <span className="font-black text-slate-800">{selectedReceipt.method}</span>
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Gateway</span>
                  <span className="font-black text-slate-800">{selectedReceipt.gateway}</span>
                </div>
                <div className="col-span-2 pt-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Reference / RRN</span>
                  <span className="font-mono text-[11px] font-bold text-slate-600 truncate block">{selectedReceipt.reference}</span>
                </div>
              </div>
            </div>

            {/* Ordered Dish Snapshot */}
            <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl mb-4 shadow-2xs">
              <img 
                src={selectedReceipt.itemImg} 
                alt={selectedReceipt.items}
                className="w-12 h-12 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                }}
              />
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-black text-slate-900 truncate">{selectedReceipt.items}</h5>
                <span className="text-[10px] font-semibold text-slate-400 block">{selectedReceipt.date} • {selectedReceipt.time}</span>
              </div>
            </div>

            {/* Price Breakdown in Indian Rupees */}
            <div className="space-y-1.5 border-t border-slate-100 pt-3 pb-4 text-xs">
              <div className="flex justify-between text-slate-500 font-semibold">
                <span>Subtotal</span>
                <span>₹{(selectedReceipt.amount - 39 - Math.round(selectedReceipt.amount * 0.18)).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-semibold">
                <span>GST (18%)</span>
                <span>₹{Math.round(selectedReceipt.amount * 0.18).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-semibold">
                <span>Base Delivery Fee</span>
                <span>₹39</span>
              </div>
              <div className="flex justify-between text-slate-900 font-black text-sm pt-2 border-t border-slate-100">
                <span>Total Amount Paid</span>
                <span className="text-[#FF4C00]">₹{selectedReceipt.amount.toLocaleString()}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="border border-slate-200 hover:border-slate-300 text-slate-700 px-4 py-2 rounded-xl text-xs font-black cursor-pointer active:scale-95"
              >
                Print Receipt
              </button>
              <button
                type="button"
                onClick={() => setIsReceiptModalOpen(false)}
                className="bg-[#FF4C00] text-white px-5 py-2 rounded-xl text-xs font-black cursor-pointer shadow-xs active:scale-95"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          EMAIL PREVIEW MODAL
         ======================================================== */}
      {isEmailPreviewModalOpen && selectedEmailPreview && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.15)] text-left animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF4C00] flex items-center justify-center flex-shrink-0">
                  <EnvelopeIcon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#FF4C00] tracking-widest block">SLICESPRINT EMAIL DISPATCH</span>
                  <h3 className="text-base font-black text-slate-900 leading-tight mt-0.5">{selectedEmailPreview.event}</h3>
                </div>
              </div>
              <button 
                onClick={() => setIsEmailPreviewModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl font-light cursor-pointer leading-none"
              >
                &times;
              </button>
            </div>

            {/* Email Metadata */}
            <div className="bg-[#FAFBFD] border border-slate-100 rounded-2xl p-4 mb-4 space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider w-16 flex-shrink-0 pt-0.5">Subject:</span>
                <span className="font-black text-slate-900 flex-1 leading-snug">{selectedEmailPreview.subject}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider w-16 flex-shrink-0">Recipient:</span>
                <div className="flex items-center gap-2">
                  <img 
                    src={selectedEmailPreview.avatar} 
                    alt={selectedEmailPreview.recipientName}
                    className="w-5 h-5 rounded-full object-cover border border-slate-200"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/images/Reviews/user_1.png'; }}
                  />
                  <span className="font-bold text-slate-800">{selectedEmailPreview.recipientName}</span>
                  <span className="text-slate-400 text-[11px]">&lt;{selectedEmailPreview.recipient}&gt;</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider w-16 flex-shrink-0">Date/Time:</span>
                <span className="font-bold text-slate-600">{selectedEmailPreview.date} at {selectedEmailPreview.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider w-16 flex-shrink-0">SMTP Code:</span>
                <span className="font-mono text-[11px] font-black text-emerald-600">{selectedEmailPreview.smtpCode}</span>
              </div>
            </div>

            {/* Simulated HTML Email Container */}
            <div className="border border-slate-200/80 rounded-2xl p-5 bg-white shadow-2xs mb-5 space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-lg bg-[#FF4C00] text-white flex items-center justify-center font-black text-xs">🍕</span>
                  <span className="text-sm font-black tracking-tight text-slate-900">SliceSprint Alerts</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400">Bengaluru Flagship Hub</span>
              </div>

              <div className="flex items-start gap-3.5 pt-1">
                <img 
                  src={selectedEmailPreview.itemImg} 
                  alt={selectedEmailPreview.item}
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-100 shadow-2xs flex-shrink-0"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-black text-slate-900">{selectedEmailPreview.item}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1 font-medium">
                    {selectedEmailPreview.bodyText}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-medium">
                Automated email generated by SliceSprint Core Engine. To adjust frequencies, visit Admin &gt; Settings &gt; Email Alerts & Routing.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  handleSendTestEmail(selectedEmailPreview);
                }}
                disabled={loadingAction === `test_send_${selectedEmailPreview.id}`}
                className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50 px-4 py-2 rounded-xl text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1.5"
              >
                <PaperAirplaneIcon className="w-3.5 h-3.5 stroke-[2]" />
                <span>Send Test Email</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEmailPreviewModalOpen(false)}
                className="bg-[#FF4C00] hover:bg-[#e64400] text-white px-5 py-2 rounded-xl text-xs font-black cursor-pointer shadow-xs active:scale-95 transition-all"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          SYSTEM DIAGNOSTIC TRACE MODAL
         ======================================================== */}
      {isTraceModalOpen && selectedTrace && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 border border-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.15)] text-left animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF4C00] flex items-center justify-center flex-shrink-0">
                  <ServerIcon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#FF4C00] tracking-widest block">SUBSYSTEM TELEMETRY TRACE</span>
                  <h3 className="text-base font-black text-slate-900 leading-tight mt-0.5">{selectedTrace.subsystem}</h3>
                  <span className="text-xs font-semibold text-slate-400">Probe Ref: {selectedTrace.id}</span>
                </div>
              </div>
              <button 
                onClick={() => setIsTraceModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-2xl font-light cursor-pointer leading-none"
              >
                &times;
              </button>
            </div>

            {/* Subsystem & Inspector Card */}
            <div className="bg-[#FAFBFD] border border-slate-100 rounded-2xl p-4 mb-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img 
                    src={selectedTrace.image} 
                    alt={selectedTrace.subsystem}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg'; }}
                  />
                  <div>
                    <h4 className="text-xs font-black text-slate-900">{selectedTrace.subsystem}</h4>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{selectedTrace.subsystemType} layer</span>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  selectedTrace.status === 'Operational'
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    : 'bg-blue-50 text-blue-600 border border-blue-100'
                }`}>
                  ● {selectedTrace.status}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200/60 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Inspected By</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <img 
                      src={selectedTrace.avatar} 
                      alt={selectedTrace.inspector}
                      className="w-4 h-4 rounded-full object-cover" 
                      onError={(e) => { e.target.onerror = null; e.target.src = '/images/Reviews/user_1.png'; }}
                    />
                    <span className="font-bold text-slate-800 text-[11px]">{selectedTrace.inspector}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Timestamp</span>
                  <span className="font-bold text-slate-800 text-[11px] block mt-0.5">{selectedTrace.date} {selectedTrace.time}</span>
                </div>
              </div>
            </div>

            {/* Telemetry Detail Description */}
            <div className="p-4 bg-white border border-slate-100 rounded-2xl mb-4 shadow-2xs space-y-1.5">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Live Telemetry Diagnostics</span>
              <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                {selectedTrace.details}
              </p>
              <div className="pt-2 flex items-center justify-between text-[11px] font-black text-slate-900">
                <span>Key Metric:</span>
                <span className="text-[#FF4C00] font-mono">{selectedTrace.metric}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleRunDiagnosticProbe(selectedTrace)}
                disabled={loadingAction === `probe_${selectedTrace.id}`}
                className="border border-[#FF4C00] text-[#FF4C00] hover:bg-orange-50 px-4 py-2 rounded-xl text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1.5"
              >
                {loadingAction === `probe_${selectedTrace.id}` ? (
                  <div className="w-3 h-3 border-2 border-[#FF4C00] border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ArrowPathIcon className="w-3.5 h-3.5 stroke-[2]" />
                )}
                <span>Re-probe Subsystem</span>
              </button>
              <button
                type="button"
                onClick={() => setIsTraceModalOpen(false)}
                className="bg-[#FF4C00] hover:bg-[#e64400] text-white px-5 py-2 rounded-xl text-xs font-black cursor-pointer shadow-xs active:scale-95 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          SUCCESS TOAST ALERT
         ======================================================== */}
      {toast && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3.5 bg-white border border-emerald-200 rounded-3xl px-5 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.08)] max-w-sm w-[90%] sm:w-full animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0 text-emerald-600">
            <CheckCircleIcon className="w-5 h-5 stroke-[2.5]" />
          </div>
          
          <div className="text-left flex-1 min-w-0">
            <h4 className="text-xs font-black text-slate-900 leading-tight">{toast.title}</h4>
            <p className="text-[11px] font-semibold text-slate-400 mt-0.5 truncate leading-tight">{toast.message}</p>
          </div>
          
          <button 
            onClick={() => setToast(null)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-full cursor-pointer transition-colors"
          >
            <XMarkIcon className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}

    </div>
  );
};

export default AdminSettingsPage;
