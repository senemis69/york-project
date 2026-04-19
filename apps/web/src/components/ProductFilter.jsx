import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { ChevronDown } from 'lucide-react';

const ProductFilter = ({ onFilterChange }) => {
  const [categories, setCategories] = useState([]);

  const [openSections, setOpenSections] = useState([
    'category',
    'stock',
    'price',
    'size'
  ]);

  const [filters, setFilters] = useState({
    category: '',
    price: null,
    size: [],
    stock: 'all',
    search: '' // 🔥 penting
  });

  useEffect(() => {
  let mounted = true;

  const fetchCategories = async () => {
    try {
      const results = await pb.collection('categories').getFullList({
        $autoCancel: false
      });

      if (mounted) {
        setCategories(results);
      }
    } catch (err) {
      console.error("Category error:", err);
    }
  };

  fetchCategories();

  return () => {
    mounted = false;
  };
}, []);

  const updateFilter = (newFilter) => {
    const updated = { ...filters, ...newFilter };
    setFilters(updated);

    onFilterChange({
      category: updated.category,
      minPrice: updated.price?.min,
      maxPrice: updated.price?.max,
      size: updated.size,
      stock: updated.stock,
      search: updated.search // 🔥 FIX WAJIB
    });
  };

  const toggleCategory = (id) => {
    updateFilter({
      category: filters.category === id ? '' : id
    });
  };

  const toggleSize = (size) => {
    let updatedSizes;

    if (filters.size.includes(size)) {
      updatedSizes = filters.size.filter(s => s !== size);
    } else {
      updatedSizes = [...filters.size, size];
    }

    updateFilter({ size: updatedSizes });
  };

  const toggleSection = (name) => {
    if (openSections.includes(name)) {
      setOpenSections(openSections.filter(s => s !== name));
    } else {
      setOpenSections([...openSections, name]);
    }
  };

  const Section = ({ title, name, children }) => (
    <div className="border-b pb-3">
      <button
        onClick={() => toggleSection(name)}
        className="flex justify-between w-full mb-2 text-[11px] uppercase tracking-widest"
      >
        {title}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            openSections.includes(name) ? 'rotate-180' : ''
          }`}
        />
      </button>

      {openSections.includes(name) && children}
    </div>
  );

  return (
    <div className="w-full lg:w-[260px] border border-gray-200 rounded-md p-4 text-[11px] space-y-5">

      {/* 🔥 SEARCH FIX */}
      <input
        type="text"
        placeholder="Cari"
        value={filters.search}
        onChange={(e) => updateFilter({ search: e.target.value })}
        className="w-full border px-3 py-2 text-[11px]"
      />

      {/* CATEGORY */}
      <Section title="Kategori" name="category">
        {categories.map(cat => (
          <label key={cat.id} className="flex items-center gap-2 cursor-pointer">

            <div className="relative w-[14px] h-[14px] border border-black flex items-center justify-center">
              <input
                type="checkbox"
                checked={filters.category === cat.id}
                onChange={() => toggleCategory(cat.id)}
                className="absolute opacity-0 w-full h-full"
              />
              {filters.category === cat.id && (
                <div className="w-[8px] h-[8px] bg-black"></div>
              )}
            </div>

            {cat.name}
          </label>
        ))}
      </Section>

      {/* STOCK */}
      <Section title="Ketersediaan" name="stock">

        <label className="flex items-center gap-2 cursor-pointer">
          <div className="relative w-[16px] h-[16px] border border-black flex items-center justify-center">

            <input
              type="radio"
              name="stock"
              checked={filters.stock === 'all'}
              onChange={() => updateFilter({ stock: 'all' })}
              className="absolute opacity-0 w-full h-full"
            />

            {filters.stock === 'all' && (
              <div className="w-[8px] h-[8px] bg-black rounded-full"></div>
            )}

          </div>
          Semua
        </label>

        <label className="flex items-center gap-2 cursor-pointer mt-2">
          <div className="relative w-[16px] h-[16px] border border-black flex items-center justify-center">

            <input
              type="radio"
              name="stock"
              checked={filters.stock === 'available'}
              onChange={() => updateFilter({ stock: 'available' })}
              className="absolute opacity-0 w-full h-full"
            />

            {filters.stock === 'available' && (
              <div className="w-[8px] h-[8px] bg-black rounded-full"></div>
            )}

          </div>
          Ada Stok
        </label>

      </Section>

      {/* PRICE */}
      <Section title="Harga" name="price">
        {[
          { label: 'Di bawah Rp 170.000', value: { min: 0, max: 170000 } },
          { label: 'Rp 170.000 - Rp 340.000', value: { min: 170000, max: 340000 } },
          { label: 'Rp 340.000 - Rp 500.000', value: { min: 340000, max: 500000 } },
        ].map((p, i) => (
          <label key={i} className="flex items-center gap-2 mt-2 cursor-pointer">

            <div className="relative w-[16px] h-[16px] border border-black flex items-center justify-center">

              <input
                type="radio"
                checked={filters.price?.max === p.value.max}
                onChange={() => updateFilter({ price: p.value })}
                className="absolute opacity-0 w-full h-full"
              />

              {filters.price?.max === p.value.max && (
                <div className="w-[8px] h-[8px] bg-black rounded-full"></div>
              )}

            </div>

            {p.label}
          </label>
        ))}
      </Section>

      {/* SIZE */}
      <Section title="Size" name="size">
        <div className="flex gap-2 flex-wrap">
          {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-2 py-1 border ${
                filters.size.includes(size)
                  ? 'bg-black text-white'
                  : ''
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </Section>

    </div>
  );
};

export default ProductFilter;