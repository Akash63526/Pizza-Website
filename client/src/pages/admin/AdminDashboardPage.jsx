import React, { useState, useEffect } from 'react';
import StatsCard from '../../components/admin/StatsCard';
import { 
  UsersIcon, 
  CurrencyDollarIcon, 
  ShoppingBagIcon, 
  ArchiveBoxIcon, 
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { adminApi } from '../../api/adminApi';
import { orderApi } from '../../api/orderApi';
import { inventoryApi } from '../../api/inventoryApi';
import { connectSocket, getSocket } from '../../services/socketService';
import { Link } from 'react-router-dom';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    lowStockCount: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockList, setLowStockList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const fetchDashboardData = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [statsRes, ordersRes, invRes] = await Promise.allSettled([
        adminApi.getDashboardStats(),
        orderApi.getAllOrders(),
        inventoryApi.getAllInventory()
      ]);

      if (statsRes.status === 'fulfilled' && statsRes.value?.data) {
        setStats(statsRes.value.data);
      }

      if (ordersRes.status === 'fulfilled') {
        const orderData = Array.isArray(ordersRes.value) ? ordersRes.value : (ordersRes.value?.data || []);
        setRecentOrders(orderData.slice(0, 5));
      }

      if (invRes.status === 'fulfilled') {
        const invData = invRes.value?.data || [];
        const low = invData.filter(i => Number(i.stock) <= Number(i.threshold));
        setLowStockList(low.slice(0, 4));
      }

      setLastRefreshed(new Date());
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData(false);

    // 8-second live polling
    const interval = setInterval(() => {
      if (!document.hidden) {
        fetchDashboardData(true);
      }
    }, 8000);

    // Socket live listener
    let socket;
    try {
      socket = getSocket() || connectSocket();
      if (socket) {
        socket.emit('join_admin_room');
        const handleUpdate = () => {
          fetchDashboardData(true);
        };
        socket.on('inventory_updated', handleUpdate);
        socket.on('admin_order_update', handleUpdate);
        socket.on('order_created', handleUpdate);
        socket.on('order_paid', handleUpdate);
      }
    } catch (sErr) {
      console.warn('Socket note in AdminDashboard:', sErr);
    }

    return () => {
      clearInterval(interval);
      if (socket) {
        socket.off('inventory_updated');
        socket.off('admin_order_update');
        socket.off('order_created');
        socket.off('order_paid');
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Dashboard Overview</h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Sync
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Real-time business telemetry and operations monitor &bull; Last updated {lastRefreshed.toLocaleTimeString()}
          </p>
        </div>

        <button
          onClick={() => fetchDashboardData(false)}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-xs cursor-pointer transition-all active:scale-95"
        >
          <ArrowPathIcon className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-orange-500' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Revenue" 
          value={`₹${(stats.totalRevenue || 0).toLocaleString('en-IN')}`} 
          icon={<CurrencyDollarIcon className="w-6 h-6 text-emerald-600" />} 
          trend="Real-time" 
          isPositive={true} 
        />
        <StatsCard 
          title="Total Orders" 
          value={String(stats.totalOrders || 0)} 
          icon={<ShoppingBagIcon className="w-6 h-6 text-orange-600" />} 
          trend="All time" 
          isPositive={true} 
        />
        <StatsCard 
          title="Total Users" 
          value={String(stats.totalUsers || 0)} 
          icon={<UsersIcon className="w-6 h-6 text-blue-600" />} 
          trend="Registered" 
          isPositive={true} 
        />
        <StatsCard 
          title="Low Stock Items" 
          value={String(stats.lowStockCount || 0)} 
          icon={<ArchiveBoxIcon className="w-6 h-6 text-red-600" />} 
          trend={stats.lowStockCount > 0 ? "Action Required" : "All Stocked"} 
          isPositive={stats.lowStockCount === 0} 
        />
      </div>

      {/* Two-Column Telemetry: Recent Live Orders & Inventory Watch */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-5">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <ShoppingBagIcon className="w-4 h-4 text-orange-500" />
              Live Orders
            </h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-orange-600 hover:text-orange-700">
              View All &rarr;
            </Link>
          </div>

          <div className="mt-4 divide-y divide-gray-50">
            {recentOrders.length === 0 ? (
              <p className="text-xs text-gray-400 py-6 text-center">No orders yet.</p>
            ) : (
              recentOrders.map((ord) => {
                const idDisplay = ord._id ? `SS_${ord._id.toString().slice(-6).toUpperCase()}` : 'Order';
                const dateStr = ord.createdAt ? new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
                return (
                  <div key={ord._id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-gray-800">{idDisplay}</span>
                      <span className="text-gray-400 ml-2">&bull; {dateStr}</span>
                      <p className="text-gray-500 truncate max-w-[200px]">
                        {ord.items?.map(it => `${it.quantity}x ${it.name || 'Pizza'}`).join(', ') || 'Items'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-900">₹{ord.totalAmount}</span>
                      <div className="mt-0.5">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          ord.status === 'DELIVERED' ? 'bg-emerald-50 text-emerald-700' :
                          ord.status === 'CANCELLED' ? 'bg-red-50 text-red-700' :
                          'bg-amber-50 text-amber-700'
                        }`}>
                          {ord.status}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Low Stock Watch */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-5">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <ArchiveBoxIcon className="w-4 h-4 text-red-500" />
              Inventory Stock Watch
            </h2>
            <Link to="/admin/inventory" className="text-xs font-semibold text-orange-600 hover:text-orange-700">
              Manage Inventory &rarr;
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {lowStockList.length === 0 ? (
              <div className="py-6 text-center text-xs text-emerald-600 font-medium flex flex-col items-center gap-1">
                <CheckCircleIcon className="w-6 h-6 text-emerald-500" />
                All inventory levels are currently above reorder thresholds!
              </div>
            ) : (
              lowStockList.map((item) => (
                <div key={item._id} className="p-3 bg-red-50/50 rounded-xl border border-red-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ExclamationTriangleIcon className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-gray-900">{item.itemName}</p>
                      <p className="text-[11px] text-gray-500">{item.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-red-600">{item.stock} in stock</span>
                    <p className="text-[10px] text-gray-400">Threshold: {item.threshold}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
