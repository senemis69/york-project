import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, ArrowLeft } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SizeColorSelector from '@/components/SizeColorSelector.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import { useProduct, useProducts } from '@/hooks/useProducts';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import { cn } from '@/lib/utils';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { product, loading } = useProduct(id);
  const { products: allProducts } = useProducts({});
  const { cart } = useAuth();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // 🔥 SYNC IMAGE DENGAN PB
  const images =
    product?.images && product.images.length > 0
      ? product.images.map(img =>
          pb.files.getURL(product, img)
        )
      : ["https://via.placeholder.com/600x800?text=YORK"];

  // 🔥 RESET INDEX SETIAP GANTI PRODUCT
  useEffect(() => {
    setSelectedImageIndex(0);
  }, [product]);

  const handleAddToCart = async () => {
    if (!selectedSize && product?.sizes) {
      toast.error('Silakan pilih ukuran');
      return;
    }
    if (!selectedColor && product?.colors?.length > 0) {
      toast.error('Silakan pilih warna');
      return;
    }

    try {
      await cart.addToCart(
        product.id,
        quantity,
        selectedSize || product?.sizes || 'M',
        selectedColor || product?.colors?.[0] || 'Black'
      );
      toast.success('Ditambahkan ke keranjang');
    } catch {
      toast.error('Gagal menambahkan ke keranjang');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) return null;

  // RELATED PRODUCTS (TANPA CUSTOM IMAGE)
  const related = allProducts
    .filter(p => 
      p.id !== product.id &&
      p.expand?.category?.name === product.expand?.category?.name
    )
    .slice(0, 4);

  return (
    <>
      <Helmet>
        <title>{`${product.name} | YORK.`}</title>
      </Helmet>

      <Header />

      <main className="pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6">

          <Link to="/shop" className="inline-flex items-center text-sm mb-12">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Link>

          <div className="grid lg:grid-cols-2 gap-16">

            {/* IMAGE */}
            <div>
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={images[selectedImageIndex]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-4 gap-2 mt-4">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    className={cn(
                      "border",
                      selectedImageIndex === i ? "border-black" : "border-gray-300"
                    )}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* INFO */}
            <div>
              <h1 className="text-3xl mb-4">{product.name}</h1>
              <p className="mb-6">Rp {product.price}</p>

              <SizeColorSelector
                sizes={product.sizes || []}
                colors={product.colors || []}
                selectedSize={selectedSize}
                selectedColor={selectedColor}
                onSizeChange={setSelectedSize}
                onColorChange={setSelectedColor}
              />

              <div className="flex gap-4 mt-6">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                  <Minus />
                </button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>
                  <Plus />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="mt-6 w-full bg-black text-white py-3"
              >
                Tambah ke Keranjang
              </button>
            </div>

          </div>

          {/* RELATED */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProductDetailPage;