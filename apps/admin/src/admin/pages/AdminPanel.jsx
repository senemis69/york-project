/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign
} from 'lucide-react';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAdmin } from '@/hooks/useAdmin';
import pb from '@/lib/pocketbaseClient';
import AdminLayout from "@/components/AdminLayout";

const AdminPanel = () => {
  const { getAllOrders, getAllCustomers } = useAdmin();

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalCustomers: 0
  });

  const [latestOrders, setLatestOrders] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ PINDAH KE ATAS (FIX ERROR)
  const fetchStats = async () => {
    try {
      const [orders, customers, products] = await Promise.all([
        getAllOrders(),
        getAllCustomers(),
        pb.collection('products').getFullList()
      ]);

      const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

      const sortedOrders = [...orders].sort(
        (a, b) => new Date(b.created) - new Date(a.created)
      );

      setLatestOrders(sortedOrders.slice(0, 5));

      const grouped = {};

      orders.forEach((o) => {
        const date = new Date(o.created).toLocaleDateString();

        if (!grouped[date]) {
          grouped[date] = 0;
        }

        grouped[date] += o.total || 0;
      });

      const chartFormatted = Object.keys(grouped).map((date) => ({
        date,
        total: grouped[date]
      }));

      setChartData(chartFormatted);

      setStats({
        totalOrders: orders.length,
        totalRevenue: revenue,
        totalProducts: products.length,
        totalCustomers: customers.length
      });

      setLoading(false);

    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
  fetchStats();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  const statCards = useMemo(() => ([
    {
      title: 'Revenue',
      value: `Rp ${stats.totalRevenue.toLocaleString("id-ID")}`,
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: 'text-blue-600'
    },
    {
      title: 'Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'text-purple-600'
    },
    {
      title: 'Customers',
      value: stats.totalCustomers,
      icon: Users,
      color: 'text-orange-600'
    }
  ]), [stats]);

  return (
    <AdminLayout>
      <Helmet>
        <title>Admin Dashboard</title>
      </Helmet>

      <div className="p-4 md:p-6">

        <h1 className="text-2xl md:text-3xl font-bold mb-6">
          Dashboard
        </h1>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg animate-pulse"></div>
            ))}
          </div>
        ) : (
          <>
            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-10">
              {statCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-4 md:p-6">
                      <stat.icon className={`w-5 h-5 md:w-6 md:h-6 mb-2 md:mb-3 ${stat.color}`} />
                      <p className="text-xs md:text-sm text-gray-500">
                        {stat.title}
                      </p>
                      <h2 className="text-lg md:text-2xl font-bold break-words">
                        {stat.value}
                      </h2>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* CHART + LATEST */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-10">

              {/* CHART */}
              <Card>
                <CardContent className="p-4 md:p-6">
                  <h2 className="font-bold mb-4 text-sm md:text-base">
                    Revenue Trend
                  </h2>

                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={chartData}>
                      <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="total"
                        stroke="#6366f1"
                        strokeWidth={3}
                      />
                    </LineChart>
                  </ResponsiveContainer>

                </CardContent>
              </Card>

              {/* LATEST ORDERS */}
              <Card>
                <CardContent className="p-4 md:p-6">
                  <h2 className="font-bold mb-4 text-sm md:text-base">
                    Latest Orders
                  </h2>

                  <div className="space-y-3">
                    {latestOrders.map((o) => (
                      <div
                        key={o.id}
                        className="flex justify-between items-center border-b pb-2 gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-sm md:text-base truncate">
                            #{o.id.slice(0, 6)}
                          </p>
                          <p className="text-xs md:text-sm text-gray-500">
                            {new Date(o.created).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="font-semibold text-sm md:text-base whitespace-nowrap">
                          Rp {o.total?.toLocaleString("id-ID")}
                        </div>
                      </div>
                    ))}
                  </div>

                </CardContent>
              </Card>

            </div>

            {/* QUICK NAV */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">

              <Link to="/admin/products">
                <Card className="hover:shadow-lg transition cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center text-sm md:text-base">
                      <Package className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Products
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-500">
                    Manage products
                  </CardContent>
                </Card>
              </Link>

              <Link to="/admin/orders">
                <Card className="hover:shadow-lg transition cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center text-sm md:text-base">
                      <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Orders
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-500">
                    Manage orders
                  </CardContent>
                </Card>
              </Link>

              <Link to="/admin/customers">
                <Card className="hover:shadow-lg transition cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center text-sm md:text-base">
                      <Users className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Customers
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-500">
                    Manage customers
                  </CardContent>
                </Card>
              </Link>

            </div>
          </>
        )}

      </div>

    </AdminLayout>
  );
};

export default AdminPanel;