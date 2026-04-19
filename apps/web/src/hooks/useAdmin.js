import { useState } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ===============================
  // ? PRODUCTS
  // ===============================
  const createProduct = async (productData) => {
    setLoading(true);
    setError(null);

    try {
      // ?? TAMBAHAN FIX (TIDAK HAPUS APA PUN)
      if (productData instanceof FormData) {
        const result = await pb.collection('products').create(productData);
        setLoading(false);
        return result;
      }

      const formData = new FormData();

      Object.keys(productData).forEach(key => {
        if (key === 'images' && productData[key]) {
          productData[key].forEach(file => {
            formData.append('images', file);
          });
        } else if (key === 'colors' && Array.isArray(productData[key])) {
          productData[key].forEach(color => {
            formData.append('colors', color);
          });
        } else {
          if (productData[key] !== undefined && productData[key] !== null) {
            formData.append(key, productData[key]);
          }
        }
      });

      const result = await pb.collection('products').create(formData);
      setLoading(false);
      return result;

    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const updateProduct = async (id, productData) => {
    setLoading(true);
    setError(null);

    try {
      // ?? FIX UTAMA (INI YANG BIKIN BERES)
      if (productData instanceof FormData) {
        const result = await pb.collection('products').update(id, productData);
        setLoading(false);
        return result;
      }

      const formData = new FormData();

      Object.keys(productData).forEach(key => {
        if (key === 'images' && productData[key]) {
          productData[key].forEach(file => {
            if (file instanceof File) {
              formData.append('images', file);
            }
          });
        } else if (key === 'colors' && Array.isArray(productData[key])) {
          productData[key].forEach(color => {
            formData.append('colors', color);
          });
        } else {
          if (productData[key] !== undefined && productData[key] !== null) {
            formData.append(key, productData[key]);
          }
        }
      });

      const result = await pb.collection('products').update(id, formData);
      setLoading(false);
      return result;

    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    setError(null);

    try {
      await pb.collection('products').delete(id);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  // ===============================
  // ? ORDERS (PRO)
  // ===============================

  const getOrdersPaginated = async (page = 1, perPage = 10) => {
    setLoading(true);
    setError(null);

    try {
      const result = await pb.collection('orders').getList(page, perPage, {
        expand: 'userId',
        sort: '-created'
      });

      setLoading(false);

      return {
        items: result.items,
        totalPages: result.totalPages,
        totalItems: result.totalItems,
        page: result.page
      };

    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const result = await pb.collection('orders').update(orderId, { status });
      return result;
    } catch (err) {
      throw err;
    }
  };

  const getCustomersPaginated = async (page = 1, perPage = 10) => {
    setLoading(true);
    setError(null);

    try {
      const result = await pb.collection('users').getList(page, perPage, {
        sort: '-created'
      });

      setLoading(false);

      return {
        items: result.items,
        totalPages: result.totalPages,
        totalItems: result.totalItems,
        page: result.page
      };

    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const getProductsPaginated = async (page = 1, perPage = 10) => {
    setLoading(true);
    setError(null);

    try {
      const result = await pb.collection('products').getList(page, perPage, {
        sort: '-created'
      });

      setLoading(false);

      return {
        items: result.items,
        totalPages: result.totalPages,
        totalItems: result.totalItems,
        page: result.page
      };

    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const getAllOrders = async () => {
    return pb.collection('orders').getFullList({ expand: 'userId' });
  };

  const getAllCustomers = async () => {
    return pb.collection('users').getFullList();
  };

  const getAllProducts = async () => {
    return pb.collection('products').getFullList();
  };

  return {
    loading,
    error,

    createProduct,
    updateProduct,
    deleteProduct,

    updateOrderStatus,
    getOrdersPaginated,

    getCustomersPaginated,

    getProductsPaginated,

    getAllOrders,
    getAllCustomers,
    getAllProducts
  };
};