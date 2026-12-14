const mongoose = require('mongoose');
const Order = require('../models/Order');
const Menu = require('../models/Menu');
const { successResponse } = require('../utils/responseFormatter');
const asyncHandler = require('../middleware/asyncHandler');
const ApiError = require('../utils/ApiError');
const { deductStockForOrder } = require('../services/inventoryDeductionService');
const logger = require('../utils/logger');

exports.createOrder = asyncHandler(async (req, res) => {
  const { items, totalAmount, deliveryAddress, notes, paymentMethod } = req.body;
  
  if (!items || items.length === 0) {
    throw new ApiError(400, 'Order items cannot be empty');
  }

  const cleanedAddress = {
    street: deliveryAddress?.street || 'MG Road',
    city: deliveryAddress?.city || 'Bengaluru',
    state: deliveryAddress?.state || 'Karnataka',
    zipCode: deliveryAddress?.zipCode || '560001',
    phone: deliveryAddress?.phone || req.user?.phone || '',
    label: deliveryAddress?.label || 'Home'
  };

  // Sanitize items: resolve mock pizzaIds to real Menu ObjectId if possible
  const sanitizedItems = await Promise.all(items.map(async (item) => {
    const cleaned = {
      ...item,
      quantity: Number(item.quantity) || 1,
      price: Number(item.price) || 0,
    };

    if (cleaned.pizzaId && !mongoose.Types.ObjectId.isValid(cleaned.pizzaId)) {
      if (cleaned.name) {
        const found = await Menu.findOne({
          name: { $regex: new RegExp(`^${cleaned.name.trim()}$`, 'i') }
        });
        if (found) {
          cleaned.pizzaId = found._id;
        }
      }
    }

    if (cleaned.isCustom && cleaned.pizzaConfig) {
      const cfg = { ...cleaned.pizzaConfig };
      if (Array.isArray(cfg.veggies)) {
        cfg.veggies = cfg.veggies.filter(v => Boolean(v) && mongoose.Types.ObjectId.isValid(v));
      }
      if (Array.isArray(cfg.meat)) {
        cfg.meat = cfg.meat.filter(m => Boolean(m) && mongoose.Types.ObjectId.isValid(m));
      }
      cleaned.pizzaConfig = cfg;
    }

    return cleaned;
  }));

  const calculatedTotal = totalAmount || sanitizedItems.reduce((sum, it) => sum + (it.price * it.quantity), 0);

  const order = await Order.create({
    user: req.user._id,
    items: sanitizedItems,
    totalAmount: calculatedTotal,
    deliveryAddress: cleanedAddress,
    notes: notes || '',
    paymentMethod: paymentMethod || 'COD',
    status: 'ORDER_RECEIVED',
    paymentStatus: paymentMethod === 'ONLINE' ? 'PAID' : 'PENDING'
  });

  // Deduct inventory stock
  try {
    await deductStockForOrder(order);
  } catch (err) {
    logger.warn('Inventory deduction notice on createOrder: ' + err.message);
  }

  // Real-time broadcast to admin
  try {
    const io = req.app.get('io') || global.io;
    if (io) {
      io.to('admin_room').emit('order_created', order);
      io.to('admin_room').emit('admin_order_update', { orderId: order._id, status: order.status, order });
    }
  } catch (socketErr) {
    logger.warn('Socket broadcast notice on createOrder: ' + socketErr.message);
  }

  successResponse(res, 201, 'Order created successfully', order);
});

exports.getMyOrders = asyncHandler(async (req, res) => {
  if (!req.user || !req.user._id) {
    throw new ApiError(401, 'Not authorized, please log in again');
  }

  let orders = [];
  try {
    orders = await Order.find({ user: req.user._id })
      .populate('user', 'name email')
      .populate({
        path: 'items.pizzaId',
        select: 'name image description category basePrice'
      })
      .populate({
        path: 'items.pizzaConfig.base items.pizzaConfig.sauce items.pizzaConfig.cheese items.pizzaConfig.veggies items.pizzaConfig.meat',
        select: 'name category extraPrice'
      })
      .sort('-createdAt');
  } catch (popErr) {
    logger.warn('Populate warning in getMyOrders, falling back to basic query: ' + popErr.message);
    orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  }

  // Real-time auto-progression: automatically advance order status based on elapsed time
  const now = Date.now();
  for (const ord of orders) {
    if (ord.status && ord.status !== 'CANCELLED' && ord.status !== 'DELIVERED') {
      const elapsedMinutes = (now - new Date(ord.createdAt || now).getTime()) / (60 * 1000);
      let targetStatus = null;
      if (elapsedMinutes >= 30) {
        targetStatus = 'DELIVERED';
      } else if (elapsedMinutes >= 15 && ord.status !== 'SENT_TO_DELIVERY') {
        targetStatus = 'SENT_TO_DELIVERY';
      } else if (elapsedMinutes >= 5 && ord.status === 'ORDER_RECEIVED') {
        targetStatus = 'IN_KITCHEN';
      }

      if (targetStatus && targetStatus !== ord.status) {
        ord.status = targetStatus;
        Order.findByIdAndUpdate(ord._id, { status: targetStatus }).exec().catch(err => {
          logger.warn('Error auto-advancing order status: ' + err.message);
        });
      }
    }
  }

  successResponse(res, 200, 'Orders fetched', orders);
});

exports.getOrderById = asyncHandler(async (req, res) => {
  let order;
  try {
    order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate({
        path: 'items.pizzaId',
        select: 'name image description category basePrice'
      })
      .populate({
        path: 'items.pizzaConfig.base items.pizzaConfig.sauce items.pizzaConfig.cheese items.pizzaConfig.veggies items.pizzaConfig.meat',
        select: 'name category extraPrice'
      });
  } catch (popErr) {
    logger.warn('Populate warning in getOrderById: ' + popErr.message);
    order = await Order.findById(req.params.id).populate('user', 'name email');
  }
  
  if (!order) throw new ApiError(404, 'Order not found');
  
  const orderUserId = order.user?._id || order.user;
  if (orderUserId && orderUserId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to view this order');
  }

  // Auto-progress status if applicable
  if (order.status && order.status !== 'CANCELLED' && order.status !== 'DELIVERED') {
    const elapsedMinutes = (Date.now() - new Date(order.createdAt || Date.now()).getTime()) / (60 * 1000);
    let targetStatus = null;
    if (elapsedMinutes >= 30) {
      targetStatus = 'DELIVERED';
    } else if (elapsedMinutes >= 15 && order.status !== 'SENT_TO_DELIVERY') {
      targetStatus = 'SENT_TO_DELIVERY';
    } else if (elapsedMinutes >= 5 && order.status === 'ORDER_RECEIVED') {
      targetStatus = 'IN_KITCHEN';
    }

    if (targetStatus && targetStatus !== order.status) {
      order.status = targetStatus;
      Order.findByIdAndUpdate(order._id, { status: targetStatus }).exec().catch(err => {
        logger.warn('Error auto-advancing order status: ' + err.message);
      });
    }
  }
  
  successResponse(res, 200, 'Order fetched', order);
});

exports.getAllOrders = asyncHandler(async (req, res) => {
  let orders = [];
  try {
    orders = await Order.find()
      .populate('user', 'name email')
      .populate({
        path: 'items.pizzaId',
        select: 'name image description category basePrice'
      })
      .sort('-createdAt');
  } catch (popErr) {
    logger.warn('Populate warning in getAllOrders, falling back: ' + popErr.message);
    orders = await Order.find().populate('user', 'name email').sort('-createdAt');
  }

  // Real-time auto-progression for admin view
  const now = Date.now();
  for (const ord of orders) {
    if (ord.status && ord.status !== 'CANCELLED' && ord.status !== 'DELIVERED') {
      const elapsedMinutes = (now - new Date(ord.createdAt || now).getTime()) / (60 * 1000);
      let targetStatus = null;
      if (elapsedMinutes >= 30) {
        targetStatus = 'DELIVERED';
      } else if (elapsedMinutes >= 15 && ord.status !== 'SENT_TO_DELIVERY') {
        targetStatus = 'SENT_TO_DELIVERY';
      } else if (elapsedMinutes >= 5 && ord.status === 'ORDER_RECEIVED') {
        targetStatus = 'IN_KITCHEN';
      }

      if (targetStatus && targetStatus !== ord.status) {
        ord.status = targetStatus;
        Order.findByIdAndUpdate(ord._id, { status: targetStatus }).exec().catch(err => {
          logger.warn('Error auto-advancing order status in getAllOrders: ' + err.message);
        });
      }
    }
  }

  successResponse(res, 200, 'All orders fetched', orders);
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  
  if (!order) throw new ApiError(404, 'Order not found');

  // Real-time notification to user and admin
  try {
    const io = req.app.get('io') || global.io;
    if (io) {
      if (order.user) {
        io.to(`user_${order.user}`).emit('order_status_update', { orderId: order._id, status });
      }
      io.to('admin_room').emit('admin_order_update', { orderId: order._id, status, order });
    }
  } catch (socketErr) {
    logger.warn('Socket emit notice on updateOrderStatus: ' + socketErr.message);
  }
  
  successResponse(res, 200, 'Order status updated', order);
});
