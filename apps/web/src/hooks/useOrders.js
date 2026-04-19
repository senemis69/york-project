import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useOrders = (userId) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
  if (!userId) {
    console.log('? No userId');
    setLoading(false);
    return;
  }

  console.log('?? Fetching orders for userId:', userId);

  setLoading(true);
  setError(null);

  try {
    const results = await pb.collection('orders').getFullList({
      sort: '-created',
      expand: 'userId',
      $autoCancel: false
    });

    console.log('? Orders found:', results);

    setOrders(results);
  } catch (err) {
    console.error('? Error fetching orders:', err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchOrders();
  }, [userId]);

  return { orders, loading, error, refetch: fetchOrders };
};

export const useOrder = (orderId) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;

      setLoading(true);
      setError(null);

      try {
        const result = await pb.collection('orders').getOne(orderId, {
          expand: 'userId,user',
          $autoCancel: false
        });

        console.log('?? Order detail:', result);

        setOrder(result);
        setLoading(false);
      } catch (err) {
        console.error('? Error fetching order:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  return { order, loading, error };
};