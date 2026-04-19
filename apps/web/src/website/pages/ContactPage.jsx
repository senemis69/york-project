
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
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

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      toast.success('Pesan berhasil dikirim. Kami akan segera menghubungi Anda.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitting(false);
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Kontak Kami | YORK.</title>
        <meta name="description" content="Hubungi YORK. Streetwear. Kami siap membantu dengan pertanyaan tentang produk, pesanan, atau kolaborasi." />
      </Helmet>

      <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
        <Header />

        <main className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col"
              >
                <span className="font-playfair font-bold text-4xl tracking-widest text-foreground block mb-12">
                  YORK.
                </span>
                
                <h1 className="text-5xl md:text-6xl font-playfair text-foreground mb-8 leading-tight">
                  Hubungi Kami
                </h1>
                
                <p className="text-lg text-muted-foreground font-sans mb-12 max-w-md leading-relaxed">
                  Baik Anda memiliki pertanyaan tentang koleksi kami, ukuran, atau pesanan terbaru, tim kami siap membantu Anda.
                </p>

                <div className="space-y-8 mb-16">
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0 group-hover:border-primary transition-colors">
                      <Mail className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl mb-1">Email</h3>
                      <a href="mailto:yorkbrand2026@gmail.com" className="font-sans text-muted-foreground hover:text-foreground transition-colors">
                        yorkbrand2026@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0 group-hover:border-primary transition-colors">
                      <Phone className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl mb-1">Telepon / WhatsApp</h3>
                      <a href="https://wa.me/6285770542251" target="_blank" rel="noopener noreferrer" className="font-sans text-muted-foreground hover:text-foreground transition-colors">
                        085770542251
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 border border-border flex items-center justify-center shrink-0 group-hover:border-primary transition-colors">
                      <MapPin className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl mb-1">Lokasi</h3>
                      <a href="https://maps.app.goo.gl/p5pVzci3WrjXvtzJ9" target="_blank" rel="noopener noreferrer" className="font-sans text-muted-foreground hover:text-foreground transition-colors">
                        Kabupaten Tangerang, Banten
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-border">
                  <h3 className="font-playfair text-xl mb-6">Media Sosial Kami</h3>
                  <div className="flex gap-6">
                    <a href="https://www.instagram.com/york_wear/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="Instagram">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="https://www.tiktok.com/@york.id2026" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="TikTok">
                      <TikTokIcon className="w-5 h-5" />
                    </a>
                    <a href="https://shopee.co.id/york.brand" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="Shopee">
                      <ShopeeIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-accent p-8 md:p-12">
                  <h2 className="text-3xl font-playfair mb-8">Kirim Pesan</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs uppercase tracking-widest font-medium text-foreground">Nama Lengkap</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background border-border h-12 rounded-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-xs uppercase tracking-widest font-medium text-foreground">Alamat Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background border-border h-12 rounded-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-xs uppercase tracking-widest font-medium text-foreground">Subjek</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="bg-background border-border h-12 rounded-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-xs uppercase tracking-widest font-medium text-foreground">Pesan</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="bg-background border-border rounded-none resize-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 text-foreground"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-14 bg-primary text-primary-foreground uppercase tracking-widest text-sm font-medium hover:bg-primary/90 transition-all duration-300 rounded-none mt-4"
                    >
                      {submitting ? 'Mengirim...' : 'Kirim Pertanyaan'}
                    </Button>
                  </form>
                </div>
              </motion.div>
            </div>

            {/* Map Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-24"
            >
   <div className="w-full h-[500px] bg-accent relative overflow-hidden border border-border">
  <iframe 
    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3966.8368998638066!2d106.57485799999999!3d-6.152593000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMDknMDkuMyJTIDEwNsKwMzQnMjkuNSJF!5e0!3m2!1sid!2sid!4v1775185646371!5m2!1sid!2sid"
    className="w-full h-full"
    style={{ border: 0, filter: 'grayscale(100%) contrast(1.2)' }}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Lokasi YORK."
  />
</div>
            </motion.div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
