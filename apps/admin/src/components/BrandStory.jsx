
import React from 'react';
import { motion } from 'framer-motion';

const BrandStory = () => {
  return (
    <section className="relative py-32 bg-secondary text-secondary-foreground overflow-hidden">
      {/* Atmospheric Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1677142086803-fc3f4238bf6d?q=80&w=2000&auto=format&fit=crop" 
          alt="Hutan Cemara Kuno (Ancient Yew Forest)" 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/60 to-secondary/90"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-secondary-foreground/60 mb-6 block">
            Warisan & Filosofi
          </span>
          
          <h2 className="text-5xl md:text-7xl font-playfair mb-12 leading-tight text-white">
            Eborakon.<br/>
            <span className="text-3xl md:text-5xl text-white/70 italic">Tempat Pohon Cemara Tumbuh.</span>
          </h2>

          <div className="space-y-8 text-lg md:text-xl font-sans text-white/80 leading-relaxed max-w-3xl mx-auto text-justify md:text-center">
            <p>
              Nama YORK. berakar dari bahasa Keltik kuno, <em>Eborakon</em>, yang kemudian diadaptasi oleh kekaisaran Romawi menjadi <em>Eboracum</em>. Makna sejatinya adalah "tempat di mana pohon cemara (yew) tumbuh".
            </p>
            <p>
              Dalam mitologi kuno, Pohon Yew (<em>Taxus baccata</em>) dihormati sebagai tetua hutan. Ia adalah simbol paradoks yang indah: melambangkan umur panjang dan keabadian, sekaligus kematian dan kelahiran kembali. Akar dan cabangnya menyatu, menciptakan siklus kehidupan yang tak pernah putus.
            </p>
            <p className="text-white font-medium text-xl md:text-2xl font-playfair pt-8 border-t border-white/20">
              "YORK. lahir dari filosofi ini. Kami menciptakan pakaian yang melampaui waktu, merayakan siklus kehidupan jalanan, dan berdiri kokoh melawan arus tren yang fana."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStory;
