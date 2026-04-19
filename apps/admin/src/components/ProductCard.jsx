import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import pb from "@/lib/pocketbaseClient";

const formatPrice = (price) => {
return new Intl.NumberFormat("id-ID", {
style: "currency",
currency: "IDR"
}).format(price);
};

const ProductCard = ({ product, onAddToCart }) => {

// 🔥 IMAGE LOGIC (FIX TOTAL)
let primaryImage = null;
let secondaryImage = null;

if (product.images && product.images.length > 0) {
  primaryImage = pb.files.getURL(product, product.images[0]);
secondaryImage = product.images[1]
  ? pb.files.getURL(product, product.images[1])
  : null;
}

if (!primaryImage) {
  primaryImage = "https://via.placeholder.com/600x800?text=YORK";
}

return (
<Link to={`/product/${product.id}`} className="group block">
<div className="text-left px-1 space-y-1"></div>
  <div className="relative overflow-hidden bg-[#f7f7f7] aspect-[3/4] mb-3">

    {/* IMAGE */}
    <img
      src={primaryImage}
      alt={product.name}
      className={`w-full h-full object-cover transition duration-700 ease-out ${
        secondaryImage
          ? 'group-hover:opacity-0'
          : 'group-hover:scale-105'
      }`}
    />

    {secondaryImage && (
      <img
        src={secondaryImage}
        alt="alternate"
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition duration-700 ease-out group-hover:opacity-100"
      />
    )}

    {/* OVERLAY */}
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition duration-500" />

    {/* BADGE */}
    {product.featured && (
      <div className="absolute top-3 left-3 z-10">
        <span className="bg-black text-white px-2 py-1 text-[10px] tracking-widest uppercase">
          Featured
        </span>
      </div>
    )}

    {/* QUICK ADD */}
    <div className="absolute bottom-0 left-0 right-0 opacity-100 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition duration-300">
      <button
        className="w-full bg-white text-black py-2 text-[11px] tracking-widest hover:bg-black hover:text-white transition"
        onClick={(e) => {
          e.preventDefault();
          if (onAddToCart && product.stock > 0) {
            onAddToCart(
              product.id,
              1,
              product.sizes?.[0] || 'M',
              product.colors?.[0] || 'Black'
            );
          }
        }}
      >
        {product.stock === 0 ? 'Habis' : 'Tambah'}
      </button>
    </div>

  </div>

  {/* TEXT */}
  <div className="text-left px-1">

    {product.expand?.category && (
      <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-400 mb-1">
        {product.expand.category.name}
      </p>
    )}

    <h3 className="text-[12px] md:text-sm leading-tight line-clamp-2">
      {product.name}
    </h3>

    <p className="text-[11px] md:text-[13px] text-black mt-1">
      {formatPrice(product.price)}
    </p>

  </div>

</Link>

);
};

export default ProductCard;
