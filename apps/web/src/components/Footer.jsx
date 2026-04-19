
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

const TikTokIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const ShopeeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M8.3 5.9h7.4c.4 0 .7.3.7.7v1.5h-8.8V6.6c0-.4.3-.7.7-.7zm11.6 3.7v10.3c0 .8-.6 1.4-1.4 1.4H5.5c-.8 0-1.4-.6-1.4-1.4V9.6c0-.8.6-1.4 1.4-1.4h1.4V6.6c0-1.5 1.2-2.7 2.7-2.7h4.8c1.5 0 2.7 1.2 2.7 2.7v1.6h1.4c.8 0 1.4.6 1.4 1.4zm-7.9 7.5c-2.4 0-4.1-1.1-4.1-2.8 0-1.3 1-2.2 2.6-2.5l2.4-.4c.6-.1.9-.3.9-.6 0-.4-.5-.7-1.3-.7-1 0-1.8.3-2.4.8l-.8-1.4c.9-.7 2.1-1 3.4-1 2.2 0 3.8 1 3.8 2.7 0 1.2-.9 2.1-2.5 2.4l-2.4.4c-.6.1-.9.3-.9.6 0 .5.6.8 1.5.8 1.1 0 2.1-.4 2.8-1l.8 1.4c-1 .8-2.3 1.3-3.8 1.3z"/>
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Berhasil berlangganan buletin YORK.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <span className="font-playfair font-bold text-3xl tracking-widest text-white block mb-6">
              YORK.
            </span>
            <p className="font-sans text-white/60 text-sm leading-relaxed mb-6">
              Eborakon. Tempat pohon cemara tumbuh. Menciptakan pakaian yang melampaui waktu, merayakan siklus kehidupan jalanan, dan berdiri kokoh melawan arus tren yang fana.
            </p>
            <div className="flex items-center space-x-5">
              <a href="https://www.instagram.com/york_wear/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://www.tiktok.com/@york.id2026" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="TikTok">
                <TikTokIcon className="w-5 h-5" />
              </a>
              <a href="https://shopee.co.id/york.brand" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Shopee">
                <ShopeeIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-lg mb-6">Kontak</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:yorkbrand2026@gmail.com" className="flex items-start gap-3 font-sans text-sm text-white/60 hover:text-white transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 group-hover:text-white" />
                  <span>yorkbrand2026@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/6285814201068" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 font-sans text-sm text-white/60 hover:text-white transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 group-hover:text-white" />
                  <span>085814201068</span>
                </a>
              </li>
              <li>
                <a href="https://maps.app.goo.gl/p5pVzci3WrjXvtzJ9" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 font-sans text-sm text-white/60 hover:text-white transition-colors group">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 group-hover:text-white" />
                  <span>Kabupaten Tangerang, Banten</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg mb-6">Jelajahi</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/shop" className="font-sans text-sm text-white/60 hover:text-white transition-colors">
                  Koleksi Terbaru
                </Link>
              </li>
              <li>
                <Link to="/shop" className="font-sans text-sm text-white/60 hover:text-white transition-colors">
                  Semua Produk
                </Link>
              </li>
              <li>
                <Link to="/about" className="font-sans text-sm text-white/60 hover:text-white transition-colors">
                  Cerita Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-playfair text-lg mb-6">Buletin</h3>
            <p className="font-sans text-sm text-white/60 mb-6">
              Berlangganan untuk menerima pembaruan, akses ke penawaran eksklusif, dan rilis terbaru.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Alamat email Anda"
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
              />
              <button 
                type="submit" 
                className="absolute right-0 top-1/2 -translate-y-1/2 text-xs uppercase tracking-widest font-medium hover:text-white/70 transition-colors"
              >
                Daftar
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-white/40">
            © {new Date().getFullYear()} YORK. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-6">
            <span className="font-sans text-xs text-white/40 hover:text-white transition-colors cursor-pointer">
              Kebijakan Privasi
            </span>
            <span className="font-sans text-xs text-white/40 hover:text-white transition-colors cursor-pointer">
              Syarat & Ketentuan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
