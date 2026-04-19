import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, MapPin, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useOrder } from '@/hooks/useOrders';

const OrderDetailPage = () => {
  const { id } = useParams();
  const { order, loading } = useOrder(id);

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

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading order...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Order not found</h2>
            <Link to="/dashboard">
              <Button>Back to dashboard</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Order #${order.id.slice(0, 8)} - Distor Baju Streetwear`}</title>
        <meta name="description" content="View your order details and tracking information." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Link to="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors duration-200 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to dashboard
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold mb-2 text-foreground">Order #{order.id.slice(0, 8)}</h1>
                <p className="text-muted-foreground">
                  Placed on {new Date(order.created).toLocaleDateString()}
                </p>
              </div>
              <Badge className={getStatusColor(order.status)}>
                {order.status}
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-card-foreground">
                      <Package className="w-5 h-5 mr-2" />
                      Order items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {order.items?.map((item, index) => (
                      <div key={index} className="flex justify-between items-start pb-4 border-b border-border last:border-0">
                        <div>
                          <p className="font-semibold text-card-foreground">{item.name}</p>
                          <p className="text-sm text-card-foreground/70">
                            {item.size && `Size: ${item.size}`}
                            {item.size && item.color && ' • '}
                            {item.color && `Color: ${item.color}`}
                          </p>
                          <p className="text-sm text-card-foreground/70">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-card-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-card-foreground">
                      <MapPin className="w-5 h-5 mr-2" />
                      Shipping address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {order.shippingAddress && (
                      <div className="text-sm text-card-foreground/80 space-y-1">
                        <p className="font-semibold text-card-foreground">{order.shippingAddress.name}</p>
                        <p>{order.shippingAddress.address}</p>
                        <p>
                          {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                        </p>
                        <p>{order.shippingAddress.phone}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-card-foreground">Order summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between text-card-foreground/70">
                      <span>Subtotal</span>
                      <span>${order.subtotal?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div className="flex justify-between text-card-foreground/70">
                      <span>Tax</span>
                      <span>${order.tax?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-bold text-lg text-card-foreground">
                      <span>Total</span>
                      <span>${order.total.toFixed(2)}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-card-foreground">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Payment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-card-foreground/70 capitalize">
                      {order.paymentMethod || 'Not specified'}
                    </p>
                  </CardContent>
                </Card>

                {/* ? TAMBAHAN RESI TANPA MENGUBAH APA PUN */}
                {order.trackingNumber && (
                  <Card className="bg-card">
                    <CardHeader>
                      <CardTitle className="text-card-foreground">
                        <path d= "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path>
                      Nomor Resi
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-green-600 font-semibold">
                        {order.trackingNumber}
                      </p>
                    </CardContent>
                  </Card>
                )}

              </div>
            </div>
          </motion.div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default OrderDetailPage;