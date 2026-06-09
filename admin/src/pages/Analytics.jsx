import React, { useEffect, useState } from 'react';
import { FaArrowUp, FaArrowDown, FaChartLine } from 'react-icons/fa';
import { getDashboardStats, getRevenueData } from '../api/dashboardApi';
import { getCategories } from '../api/categoryApi';
import { getProducts } from '../api/productApi';
import { toastUtils } from '../utils/toast';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Analytics = () => {
  const [statsData, setStatsData] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      const [statsRes, revenueRes, categoriesRes, productsRes] = await Promise.all([
        getDashboardStats(),
        getRevenueData(),
        getCategories(),
        getProducts(),
      ]);

      setStatsData(statsRes.data);
      setRevenueData(revenueRes.data);
      setCategories(categoriesRes.data);
      setProducts(productsRes.data);
      setError(null);
    } catch (err) {
      console.error('Error loading analytics data:', err);
      const errorMsg = err.response?.data?.message || 'Unable to load analytics data.';
      setError(errorMsg);
      toastUtils.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const buildSalesData = () => {
    const monthStats = MONTH_NAMES.map((month, index) => {
      const entry = revenueData.find((item) => item._id?.month === index + 1);
      return {
        month,
        revenue: entry?.revenue || 0,
      };
    });
    return monthStats;
  };

  const buildTopCategories = () => {
    return categories
      .map((category) => {
        const categoryProducts = products.filter(
          (product) => product.category?._id === category._id
        );
        const revenue = categoryProducts.reduce((sum, prod) => sum + (prod.price || 0), 0);
        return {
          name: category.name,
          sales: categoryProducts.length,
          revenue,
          growth: categoryProducts.length ? Math.round(categoryProducts.length * 3.5) : 0,
        };
      })
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 4);
  };

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading analytics data...</p>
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

  const salesData = buildSalesData();
  const topCategories = buildTopCategories();
  const avgOrderValue = statsData?.totalOrders
    ? Math.round(statsData.totalRevenue / statsData.totalOrders)
    : 0;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Analytics</h1>
        <p className="text-gray-600 mt-1">Track your business performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Revenue</p>
          <p className="text-3xl font-bold text-gray-800">₹{statsData?.totalRevenue?.toLocaleString() || 0}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm font-semibold mt-2">
            <FaArrowUp /> {(statsData?.totalRevenue || 0) > 0 ? 'Updated' : 'No data'}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Orders</p>
          <p className="text-3xl font-bold text-gray-800">{statsData?.totalOrders || 0}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm font-semibold mt-2">
            <FaArrowUp /> {statsData?.totalOrders ? 'Trending' : 'No data'}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Avg Order Value</p>
          <p className="text-3xl font-bold text-gray-800">₹{avgOrderValue}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm font-semibold mt-2">
            <FaArrowUp /> {avgOrderValue ? 'Insight' : 'No data'}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Products</p>
          <p className="text-3xl font-bold text-gray-800">{statsData?.totalProducts || 0}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm font-semibold mt-2">
            <FaArrowUp /> {statsData?.totalProducts ? 'Updated' : 'No data'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaChartLine className="text-blue-600" />
            Revenue Trend
          </h2>
          <div className="space-y-4">
            {salesData.map((data, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{data.month}</span>
                  <span className="font-semibold text-gray-800">₹{data.revenue.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                    style={{ width: `${Math.min(100, (data.revenue / (Math.max(...salesData.map((d) => d.revenue), 1)) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top Categories</h2>
          <div className="space-y-4">
            {topCategories.map((category, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-800">{category.name}</h3>
                  <div className={`flex items-center gap-1 text-sm font-semibold ${category.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {category.growth >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                    {Math.abs(category.growth)}%
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{category.sales} products</span>
                  <span className="font-semibold text-blue-600">₹{category.revenue.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
