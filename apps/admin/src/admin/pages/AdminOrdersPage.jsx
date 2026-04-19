import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useAdmin } from '@/hooks/useAdmin';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import AdminLayout from "@/components/AdminLayout";

const AdminOrdersPage = () => {
  const { getAllOrders, updateOrderStatus } = useAdmin();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    fetchOrders();

    pb.collection('orders').subscribe('*', () => {
      fetchOrders();
    });

    return () => {
      pb.collection('orders').unsubscribe('*');
    };
  }, []);

  const fetchOrders = async () => {
    try {
      const results = await getAllOrders();
      setOrders(results);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
      paid: 'bg-green-500/10 text-green-700 border-green-500/20',
      shipped: 'bg-purple-500/10 text-purple-700 border-purple-500/20',
      delivered: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
      cancelled: 'bg-red-500/10 text-red-700 border-red-500/20'
    };
    return colors[status] || colors.pending;
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const email = o.expand?.userId?.email || "";

      const matchSearch =
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        email.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        filterStatus === "all" || o.status === filterStatus;

      return matchSearch && matchStatus;
    });
  }, [orders, search, filterStatus]);

  return (
    <AdminLayout>
      <Helmet>
        <title>Manage orders - Admin panel</title>
      </Helmet>

      <div className="p-4 md:p-6">

        <Link to="/admin" className="inline-flex items-center mb-6 text-sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Link>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

          <h1 className="text-2xl md:text-3xl font-bold mb-6">Orders</h1>

          <div className="flex flex-col md:flex-row gap-3 md:gap-4 mb-6">
            <input
              type="text"
              placeholder="Search order / email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border px-3 py-2 rounded w-full text-sm md:text-base"
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border px-3 py-2 rounded text-sm md:text-base w-full md:w-auto"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {loading ? (
            <div className="space-y-3">
              <div className="h-20 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-20 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-20 bg-gray-200 animate-pulse rounded"></div>
            </div>
          ) : filteredOrders.length > 0 ? (

            <div className="space-y-4">

              {filteredOrders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-4 md:p-6">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                      {/* LEFT */}
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 min-w-0">

                        <div className="font-medium text-sm md:text-base">
                          #{order.id.slice(0, 6)}
                        </div>

                        <div className="text-sm md:text-base truncate max-w-[120px]">
                          {order.expand?.userId?.name || "-"}
                        </div>

                        <div className="text-sm md:text-base">
                          {new Date(order.created).toLocaleDateString()}
                        </div>

                      </div>

                      {/* RIGHT */}
                      <div className="flex items-center justify-between md:justify-end gap-3 md:gap-6">

                        <div className="font-semibold text-sm md:text-base whitespace-nowrap">
                          Rp {order.total?.toLocaleString("id-ID")}
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>

                          <Select
                            value={order.status}
                            onValueChange={(value) =>
                              handleStatusChange(order.id, value)
                            }
                          >
                            <SelectTrigger className="w-[100px] h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>

                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="paid">Paid</SelectItem>
                              <SelectItem value="shipped">Shipped</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Link to={`/admin/order/${order.id}`}>
                          <button className="text-blue-500 hover:underline text-sm whitespace-nowrap">
                            Detail
                          </button>
                        </Link>

                      </div>

                    </div>

                  </CardContent>
                </Card>
              ))}

            </div>

          ) : (
            <p className="text-sm text-gray-500">No orders found</p>
          )}

        </motion.div>

      </div>

    </AdminLayout>
  );
};

export default AdminOrdersPage;