import React, { useEffect, useState } from 'react';
import { FaShoppingCart, FaUsers, FaBox, FaRupeeSign, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { getDashboardStats, getRecentOrders } from '../api/dashboardApi';
import { getProducts } from '../api/productApi';
import { toastUtils } from '../utils/toast';

const DEFAULT_IMAGE_PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48cmVjdCB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNFNUU3RUIiLz48dGV4dCB4PSIyNSIgeT0iMjgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgSGVsdmV0aWNhLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOThBMzVBIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj5JTUw8L3RleHQ+PC9zdmc+';

const Dashboard = () => {
  const [statsData, setStatsData] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, ordersRes, productsRes] = await Promise.all([
        getDashboardStats(),
        getRecentOrders(),
        getProducts(),
      ]);

      setStatsData(statsRes.data);
      setRecentOrders(ordersRes.data);
      setTopProducts(
        productsRes.data
          .slice()
          .sort((a, b) => (b.stock || 0) - (a.stock || 0))
          .slice(0, 4)
      );
      setError(null);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      const errorMsg = err.response?.data?.message || 'Unable to load dashboard data.';
      setError(errorMsg);
      toastUtils.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Placed':
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  const stats = statsData
    ? [
        {
          title: 'Total Revenue',
          value: `₹${statsData.totalRevenue?.toLocaleString() || 0}`,
          change: '+',
          isPositive: true,
          icon: FaRupeeSign,
          color: 'blue',
        },
        {
          title: 'Total Orders',
          value: statsData.totalOrders || 0,
          change: '+',
          isPositive: true,
          icon: FaShoppingCart,
          color: 'green',
        },
        {
          title: 'Total Products',
          value: statsData.totalProducts || 0,
          change: '+',
          isPositive: true,
          icon: FaBox,
          color: 'purple',
        },
        {
          title: 'Total Customers',
          value: statsData.totalUsers || 0,
          change: '+',
          isPositive: true,
          icon: FaUsers,
          color: 'orange',
        },
      ]
    : [];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                <stat.icon className={`text-2xl text-${stat.color}-600`} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-semibold ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.isPositive ? <FaArrowUp /> : <FaArrowDown />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-600">Order ID</th>
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-600">Customer</th>
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-600">Product</th>
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-600">Amount</th>
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm font-medium text-gray-800">{`#${order._id.slice(-6).toUpperCase()}`}</td>
                    <td className="py-3 px-2 text-sm text-gray-600">{order.user?.name || 'User'}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <img
                          src={order.items?.[0]?.product?.images?.[0] || DEFAULT_IMAGE_PLACEHOLDER}
                          alt={order.items?.[0]?.product?.name || 'Product'}
                          className="w-8 h-8 rounded object-cover"
                        />
                        <span className="text-sm text-gray-600">{order.items?.[0]?.product?.name || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm font-semibold text-gray-800">₹{order.totalAmount}</td>
                    <td className="py-3 px-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top Products</h2>
          <div className="space-y-4">
            {topProducts.map((product) => (
              <div key={product._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex items-center gap-3 flex-1">
                  <img
                    src={product.images?.[0] || DEFAULT_IMAGE_PLACEHOLDER}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{product.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Stock: {product.stock}</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-blue-600">₹{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
