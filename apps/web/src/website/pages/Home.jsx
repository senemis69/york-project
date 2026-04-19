
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import BrandStory from '@/components/BrandStory.jsx';
import { useProducts } from '@/hooks/useProducts';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

const HomePage = () => {
  const { products, loading } = useProducts({ featured: true });
  const { cart } = useAuth();

  const handleAddToCart = async (productId, quantity, size, color) => {
    try {
      await cart.addToCart(productId, quantity, size, color);
      toast.success('Ditambahkan ke keranjang');
    } catch (error) {
      toast.error('Gagal menambahkan ke keranjang');
    }
  };

  return (
    <>
      <Helmet>
        <title>YORK.</title>
        <meta name="description" content="Temukan koleksi streetwear premium YORK. Desain berani, pengerjaan mewah, dan gaya urban autentik." />
      </Helmet>

      <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(hero.png)',
            }}
          >
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full mt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-white/80 text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-sans">
                Build In Silence
              </h2>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-playfair text-white mb-10 leading-tight text-balance mx-auto max-w-5xl tracking-tight">
                YORK.
              </h1>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link to="/shop">
                  <button className="bg-white text-black px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-white/90 transition-all duration-300 min-w-[200px]">
                    Jelajahi Koleksi
                  </button>
                </Link>
                <Link to="/about">
                  <button className="bg-transparent border border-white text-white px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-white hover:text-black transition-all duration-300 min-w-[200px]">
                    Cerita Kami
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
            >
              <div>
                <h2 className="text-4xl md:text-5xl font-playfair text-foreground mb-4">
                  Koleksi Pilihan
                </h2>
                <p className="text-muted-foreground font-sans max-w-md">
                  Karya kurasi yang mendefinisikan persimpangan antara kemewahan dan budaya urban.
                </p>
              </div>
              <Link to="/shop" className="text-sm uppercase tracking-widest border-b border-foreground pb-1 hover:text-muted-foreground hover:border-muted-foreground transition-colors">
                Lihat Semua
              </Link>
            </motion.div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <div className="aspect-[3/4] bg-accent animate-pulse"></div>
                    <div className="h-4 bg-accent w-1/2 mx-auto animate-pulse"></div>
                    <div className="h-4 bg-accent w-1/4 mx-auto animate-pulse"></div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.slice(0, 4).map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <ProductCard product={product} onAddToCart={handleAddToCart} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground font-sans">Tidak ada produk pilihan saat ini.</p>
              </div>
            )}
          </div>
        </section>

        {/* Brand Story Section */}
        <BrandStory />

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
