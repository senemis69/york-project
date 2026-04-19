import { useState, useEffect, useCallback } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useProducts = (filters = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let filterQuery = [];

      if (filters?.minPrice !== undefined) {
        filterQuery.push(`price >= ${filters.minPrice}`);
      }

      if (filters?.maxPrice !== undefined) {
        filterQuery.push(`price <= ${filters.maxPrice}`);
      }

      if (filters?.search) {
        filterQuery.push(`name ~ "${filters.search}"`);
      }

      if (filters?.featured === true) {
        filterQuery.push(`featured = true`);
      }

      if (filters?.category) {
        filterQuery.push(`category = "${filters.category}"`);
      }

      const options = {
        expand: 'category'
      };

      if (filterQuery.length > 0) {
        options.filter = filterQuery.join(' && ');
      }

      if (filters?.sort) {
        options.sort = filters.sort;
      }

      const res = await pb.collection('products').getList(1, 50, options);

      const items = Array.isArray(res?.items) ? res.items : [];

      console.log("FILTERS:", filters);
      console.log("QUERY:", options.filter);
      console.log("RESULT:", items);

      setProducts(items);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err?.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]); // ?? FIX PALING PENTING

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
};

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);

      try {
        const result = await pb.collection('products').getOne(id, {
          expand: 'category'
        });

        setProduct(result);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err?.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading, error };
};