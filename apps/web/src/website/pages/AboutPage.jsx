
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Users, Sparkles } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BrandStory from '@/components/BrandStory.jsx';

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Autentisitas',
      description: 'Kami menciptakan desain yang mencerminkan budaya jalanan sejati dan ekspresi individu.'
    },
    {
      icon: Sparkles,
      title: 'Kualitas',
      description: 'Setiap karya dibuat dengan material premium dan perhatian penuh pada detail.'
    },
    {
      icon: Users,
      title: 'Komunitas',
      description: 'Membangun komunitas global individu kreatif yang berani tampil beda.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Tentang Kami - YORK.</title>
        <meta name="description" content="Pelajari misi YORK. Streetwear untuk menciptakan pakaian jalanan yang autentik dan berani untuk generasi modern. Temukan cerita dan nilai-nilai kami." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <div className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-24"
            >
              <h1 className="text-5xl md:text-7xl font-playfair mb-6 text-foreground leading-tight">
                Cerita Kami
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-sans">
                Lahir dari jalanan, dirancang untuk mereka yang menolak untuk membaur.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="/hero.png"
                  alt="Budaya Streetwear"
                  className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <h2 className="text-4xl font-playfair text-foreground">Awal Mula</h2>
                <div className="space-y-6 text-lg text-foreground/80 font-sans leading-relaxed">
                  <p>
                    YORK. didirikan oleh sekelompok desainer dan penggemar budaya jalanan. Kami melihat adanya celah di pasar untuk pakaian jalanan autentik yang benar-benar mewakili semangat berani dan kreatif dari kaum muda urban.
                  </p>
                  <p>
                    Apa yang dimulai sebagai koleksi kecil kaus grafis telah berkembang menjadi merek gaya hidup penuh, tetapi misi inti kami tetap sama: menciptakan pakaian yang membantu orang mengekspresikan identitas unik mereka dan menonjol dari keramaian.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Integrated Brand Story Section */}
        <BrandStory />

        <div className="py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-24"
            >
              <h2 className="text-4xl md:text-5xl font-playfair text-center mb-16 text-foreground">Nilai-Nilai Kami</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center p-10 border border-border hover:border-primary transition-colors duration-300 group"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent mb-8 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <value.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-playfair mb-4 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground font-sans leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
