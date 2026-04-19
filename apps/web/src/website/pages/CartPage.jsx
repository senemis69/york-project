
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const CartPage = () => {
  const { cart, currentUser } = useAuth();

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    try {
      await cart.updateQuantity(itemId, newQuantity);
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await cart.removeFromCart(itemId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const calculateSubtotal = () => {
    return cart.cartItems.reduce((total, item) => {
      const product = item.expand?.productId || item.product;
      const price = product?.price || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (cart.loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading cart...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Shopping cart - Distor Baju Streetwear</title>
        <meta name="description" content="Review your shopping cart and proceed to checkout for your Distor Baju Streetwear order." />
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
              Shopping cart
            </h1>

            {cart.cartItems.length === 0 ? (
              <Card className="text-center py-16 bg-card">
                <CardContent>
                  <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h2 className="text-2xl font-semibold mb-2 text-card-foreground">Your cart is empty</h2>
                  <p className="text-card-foreground/70 mb-6">Start shopping to add items to your cart</p>
                  <Link to="/shop">
                    <Button className="transition-all duration-200 active:scale-[0.98]">
                      Continue shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cart.cartItems.map((item) => {
                    const product = item.expand?.productId || item.product;
                    const imageUrl = product?.images?.[0]
                      ? pb.files.getUrl(product, product.images[0], { thumb: '200x200' })
                      : 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200';

                    return (
                      <Card key={item.id} className="bg-card">
                        <CardContent className="p-6">
                          <div className="flex gap-6">
                            <img
                              src={imageUrl}
                              alt={product?.name || 'Product'}
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-2 text-card-foreground">
                                {product?.name || 'Product'}
                              </h3>
                              <div className="text-sm text-card-foreground/70 space-y-1">
                                {item.size && <p>Size: {item.size}</p>}
                                {item.color && <p>Color: {item.color}</p>}
                                <p className="font-semibold text-card-foreground">
                                  ${(product?.price || 0).toFixed(2)}
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end justify-between">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRemove(item.id)}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                              >
                                <Trash2 className="w-5 h-5" />
                              </Button>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="h-8 w-8 transition-all duration-200 active:scale-[0.98]"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>
                                <span className="w-8 text-center font-medium text-card-foreground">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                  className="h-8 w-8 transition-all duration-200 active:scale-[0.98]"
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                <div className="lg:col-span-1">
                  <Card className="bg-card sticky top-24">
                    <CardContent className="p-6 space-y-4">
                      <h2 className="text-xl font-bold text-card-foreground">Order summary</h2>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-card-foreground/70">
                          <span>Subtotal</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-card-foreground/70">
                          <span>Tax (10%)</span>
                          <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-border pt-2 flex justify-between font-bold text-lg text-card-foreground">
                          <span>Total</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                      </div>
                      <Link to={currentUser ? "/checkout" : "/login"}>
                        <Button className="w-full transition-all duration-200 active:scale-[0.98]">
                          {currentUser ? 'Proceed to checkout' : 'Login to checkout'}
                        </Button>
                      </Link>
                      <Link to="/shop">
                        <Button variant="outline" className="w-full transition-all duration-200 active:scale-[0.98]">
                          Continue shopping
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default CartPage;
