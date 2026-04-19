
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, Instagram } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import CartIcon from '@/components/CartIcon.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { cn } from '@/lib/utils';

// Custom SVG Icons for TikTok and Shopee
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

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentUser, logout, isAdmin } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Toko', path: '/shop' },
    { name: 'Tentang', path: '/about' },
    { name: 'Kontak', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 bg-black text-white",
        scrolled ? "py-3 shadow-md" : "py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex-1">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-white hover:text-white/70 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <Link to="/" className="flex-1 md:flex-none flex justify-center md:justify-start">
            <span className="font-playfair font-bold text-2xl tracking-widest text-white">
              YORK.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center flex-1 space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm uppercase tracking-widest transition-all duration-300 relative group py-2",
                  isActive(link.path) ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left transition-transform duration-300",
                  isActive(link.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )} />
              </Link>
            ))}
          </nav>

          {/* Actions & Socials */}
          <div className="flex items-center justify-end flex-1 space-x-5">
            <div className="hidden lg:flex items-center space-x-4 mr-4 border-r border-white/20 pr-6">
              <a href="https://www.instagram.com/york_wear/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.tiktok.com/@york.id2026" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="TikTok">
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a href="https://shopee.co.id/york.brand" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Shopee">
                <ShopeeIcon className="w-4 h-4" />
              </a>
            </div>

            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="text-white hover:text-white/70 transition-colors" aria-label="User Menu">
                    <User className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-none border-border">
                  <DropdownMenuItem asChild className="cursor-pointer rounded-none focus:bg-accent">
                    <Link to="/dashboard" className="font-sans">Dasbor</Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild className="cursor-pointer rounded-none focus:bg-accent">
                      <Link to="/admin" className="font-sans">Panel Admin</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={logout} className="cursor-pointer rounded-none text-destructive focus:bg-destructive/10">
                    <LogOut className="w-4 h-4 mr-2" />
                    <span className="font-sans">Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login" className="hidden md:block text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                Masuk
              </Link>
            )}
            <div className="text-white hover:text-white/70 transition-colors">
              <CartIcon />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 bg-black z-40 transition-transform duration-500 ease-in-out md:hidden pt-24",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <nav className="flex flex-col items-center space-y-8 p-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "font-playfair text-3xl transition-colors",
                isActive(link.path) ? "text-white" : "text-white/50 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="flex items-center space-x-6 mt-4">
            <a href="https://www.instagram.com/york_wear/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="https://www.tiktok.com/@york.id2026" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              <TikTokIcon className="w-6 h-6" />
            </a>
            <a href="https://shopee.co.id/york.brand" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              <ShopeeIcon className="w-6 h-6" />
            </a>
          </div>

          <div className="w-12 h-[1px] bg-white/20 my-4" />
          
          {currentUser ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-white/70 hover:text-white"
              >
                Dasbor
              </Link>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="text-sm uppercase tracking-widest text-white/70 hover:text-white"
              >
                Keluar
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white">
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
