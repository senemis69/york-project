import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import ProductFilter from '@/components/ProductFilter.jsx';
import { useProducts } from '@/hooks/useProducts';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

/* FILTER BAR */
const FilterBar = ({ filters, onClear }) => {
  return (
    <div className="flex justify-between items-center mb-6 text-[11px]">
      <div className="flex items-center gap-2">

        {filters.minPrice && (
          <div className="border px-2 py-[2px]">
            Rp {filters.minPrice.toLocaleString()} - Rp {filters.maxPrice?.toLocaleString()}
          </div>
        )}

        {filters.size?.length > 0 && (
          <div className="border px-2 py-[2px]">
            {filters.size.join(', ')}
          </div>
        )}

        {(filters.minPrice || filters.size?.length) && (
          <button onClick={onClear} className="underline ml-2">
            Hapus Filter
          </button>
        )}

      </div>

      <div className="flex items-center gap-2 border px-2 py-[2px]">
        <span>urutan :</span>
        <select className="bg-transparent outline-none text-[11px]">
          <option>Terbaru</option>
        </select>
      </div>
    </div>
  );
};

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-32 text-center">
    <div className="text-4xl mb-4">📦</div>
    <div className="text-sm font-medium">Produk tidak ditemukan</div>
    <div className="text-xs text-gray-500 mt-1">
      Silakan ubah filter
    </div>
  </div>
);

const ShopPage = () => {
  const [filters, setFilters] = useState({});
  const [showFilter, setShowFilter] = useState(false);
  const { products = [], loading } = useProducts(filters);
  const { cart } = useAuth();

 const filteredProducts = products;
  const clearFilters = () => {
    setFilters({});
  };

  const handleAddToCart = async (productId, quantity, size, color) => {
    try {
      await cart.addToCart(productId, quantity, size, color);
      toast.success('Ditambahkan ke keranjang');
    } catch {
      toast.error('Gagal menambahkan');
    }
  };

  return (
    <>
      <Helmet>
        <title>Koleksi | YORK</title>
      </Helmet>

      <Header />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* HEADER */}
          <div className="text-center mb-14">
            <h1 className="text-[20px] font-medium tracking-wide">Koleksi</h1>
            <p className="text-xs text-gray-500 mt-2">
              Eksplorasi desain dengan identitas kuat dan estetika modern.
            </p>
          </div>

          {/* INFO */}
          <div className="flex justify-between mb-6 text-[11px] text-gray-500">
            {loading ? 'Memuat...' : `${filteredProducts.length} PRODUK`}
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12">

            {/* DESKTOP FILTER */}
            <div className="hidden lg:block">
              <ProductFilter onFilterChange={setFilters} />
            </div>

            {/* RIGHT SIDE */}
            <div>

              <FilterBar filters={filters} onClear={clearFilters} />

              {/* BUTTON MOBILE */}
              <button
                onClick={() => setShowFilter(true)}
                className="lg:hidden mb-4 border px-4 py-2 text-[11px]"
              >
                Filter
              </button>

              {loading ? (
                <div className="text-center py-20 text-xs text-gray-500">
                  Memuat produk...
                </div>
              ) : filteredProducts.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-14">
                  {filteredProducts.map(product => (
                    <motion.div key={product.id}>
                      <ProductCard
                        product={product}
                        onAddToCart={handleAddToCart}
                      />
                    </motion.div>
                  ))}
                </div>
              )}

            </div>
          </div>

          {/* 🔥 MOBILE FILTER POPUP (DI LUAR!) */}
          {showFilter && (
            <div className="fixed inset-0 z-[999] bg-black/40 flex">

              <div className="bg-white w-[85%] max-w-sm h-full p-4 overflow-y-auto">

                <div className="flex justify-between mb-4">
                  <span className="text-sm font-medium">Filter</span>
                  <button onClick={() => setShowFilter(false)}>✕</button>
                </div>

                <ProductFilter
                  key={showFilter}
                  onFilterChange={(f) => {
                    setFilters(f);
                  }}
                />

              </div>

              <div className="flex-1" onClick={() => setShowFilter(false)} />

            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
};

export default ShopPage;
