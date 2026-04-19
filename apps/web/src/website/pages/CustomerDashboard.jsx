import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Package, User, Settings } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useOrders } from '@/hooks/useOrders';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { currentUser } = useAuth();
  const { orders, loading } = useOrders(currentUser?.id);

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
      processing: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
      shipped: 'bg-purple-500/10 text-purple-700 border-purple-500/20',
      delivered: 'bg-green-500/10 text-green-700 border-green-500/20',
      cancelled: 'bg-red-500/10 text-red-700 border-red-500/20'
    };
    return colors[status] || colors.pending;
  };

  return (
    <>
      <Helmet>
        <title>Dashboard</title>
        <meta name="description" content="Manage your orders, profile, and account settings at Distor Baju Streetwear." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground leading-tight" style={{ letterSpacing: '-0.02em' }}>
              Dashboard
            </h1>

            <Tabs defaultValue="orders" className="space-y-6">
              <TabsList className="bg-muted">
                <TabsTrigger value="orders" className="data-[state=active]:bg-background">
                  <Package className="w-4 h-4 mr-2" />
                  Orders
                </TabsTrigger>
                <TabsTrigger value="profile" className="data-[state=active]:bg-background">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="settings" className="data-[state=active]:bg-background">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </TabsTrigger>
              </TabsList>

              <TabsContent value="orders">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-card-foreground">Order history</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="h-24 bg-muted rounded-lg animate-pulse"></div>
                        ))}
                      </div>
                    ) : orders.length > 0 ? (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <Link key={order.id} to={`/order/${order.id}`}>
                            <div className="p-4 border border-border rounded-lg hover:border-primary transition-all duration-200 cursor-pointer">
                              
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <p className="font-semibold text-card-foreground">Order #{order.id.slice(0, 8)}</p>
                                  <p className="text-sm text-card-foreground/70">
                                    {new Date(order.created).toLocaleDateString()}
                                  </p>
                                </div>
                                <Badge className={getStatusColor(order.status)}>
                                  {order.status}
                                </Badge>
                              </div>

                              <div className="flex justify-between items-center">
                                <p className="text-sm text-card-foreground/70">
                                  {order.items?.length || 0} items
                                </p>
                                <p className="font-semibold text-card-foreground">
                                  ${order.total.toFixed(2)}
                                </p>
                              </div>

                              {/* ? TAMBAHAN TRACKING (TANPA UBAH YANG LAIN) */}
                              {order.trackingNumber && (
                                <div className="mt-2">
                                  <p className="text-sm text-green-600">
                                    Resi: {order.trackingNumber}
                                  </p>

                                  <a
                                    href={`https://cekresi.com/?noresi=${order.trackingNumber}`}
                                    target="_blank"
                                    className="text-blue-500 underline text-sm"
                                  >
                                    Lacak Paket
                                  </a>
                                </div>
                              )}

                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-card-foreground/70">No orders yet</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-card-foreground">Profile information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-card-foreground/70 mb-1">Name</p>
                      <p className="font-medium text-card-foreground">{currentUser?.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-card-foreground/70 mb-1">Email</p>
                      <p className="font-medium text-card-foreground">{currentUser?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-card-foreground/70 mb-1">Member since</p>
                      <p className="font-medium text-card-foreground">
                        {new Date(currentUser?.created).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-card-foreground">Account settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-card-foreground/70">Account settings coming soon</p>
                  </CardContent>
                </Card>
              </TabsContent>

            </Tabs>
          </motion.div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default CustomerDashboard;