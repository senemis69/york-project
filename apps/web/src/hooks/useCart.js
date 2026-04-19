
import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useCart = (userId) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    if (!userId) {
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartItems(localCart);
      setLoading(false);
      return;
    }

    try {
      const items = await pb.collection('cart_items').getFullList({
        expand: 'productId',
        filter: `userId = "${userId}"`,
        $autoCancel: false
      });
      setCartItems(items);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity, size, color) => {
    if (!userId) {
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existingIndex = localCart.findIndex(
        item => item.productId === productId && item.size === size && item.color === color
      );

      if (existingIndex >= 0) {
        localCart[existingIndex].quantity += quantity;
      } else {
        localCart.push({ productId, quantity, size, color, id: Date.now().toString() });
      }

      localStorage.setItem('cart', JSON.stringify(localCart));
      setCartItems(localCart);
      return;
    }

    try {
      const existing = cartItems.find(
        item => item.productId === productId && item.size === size && item.color === color
      );

      if (existing) {
        await pb.collection('cart_items').update(existing.id, {
          quantity: existing.quantity + quantity
        }, { $autoCancel: false });
      } else {
        await pb.collection('cart_items').create({
          userId,
          productId,
          quantity,
          size,
          color
        }, { $autoCancel: false });
      }

      await fetchCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (!userId) {
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      const index = localCart.findIndex(item => item.id === itemId);
      if (index >= 0) {
        localCart[index].quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(localCart));
        setCartItems(localCart);
      }
      return;
    }

    try {
      await pb.collection('cart_items').update(itemId, { quantity }, { $autoCancel: false });
      await fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
      throw error;
    }
  };

  const removeFromCart = async (itemId) => {
    if (!userId) {
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      const filtered = localCart.filter(item => item.id !== itemId);
      localStorage.setItem('cart', JSON.stringify(filtered));
      setCartItems(filtered);
      return;
    }

    try {
      await pb.collection('cart_items').delete(itemId, { $autoCancel: false });
      await fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  };

  const clearCart = async () => {
    if (!userId) {
      localStorage.removeItem('cart');
      setCartItems([]);
      return;
    }

    try {
      const items = await pb.collection('cart_items').getFullList({
        filter: `userId = "${userId}"`,
        $autoCancel: false
      });

      for (const item of items) {
        await pb.collection('cart_items').delete(item.id, { $autoCancel: false });
      }

      setCartItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchCart();
  }, [userId]);

  return {
    cartItems,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart: fetchCart
  };
};
