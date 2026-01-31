import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { fetchTodaysSpecial } from '@/utils/fetchers';
import { useQuery } from '@tanstack/react-query';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const { data: todaysSpecial } = useQuery({
    queryKey: ['todaysSpecial'],
    queryFn: fetchTodaysSpecial,
  });

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate via-slate-light to-slate" />
        
        {/* Decorative Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF7A18' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Bokeh Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="bokeh bokeh-1 top-1/4 -left-20" />
        <div className="bokeh bokeh-2 top-1/2 right-0" />
        <div className="bokeh bokeh-3 bottom-20 left-1/3" />
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 container-custom py-32 md:py-40"
        style={{ opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-citrus/20 text-citrus mb-6"
            >
              <Sparkles size={16} />
              <span className="text-sm font-medium">Fresh Daily in Jabalpur</span>
            </motion.div>

            <motion.h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-cream leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Fresh Juices &{' '}
              <span className="gradient-text">Authentic Kunafa</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-cream/70 max-w-xl mx-auto lg:mx-0 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Where every sip tells a story and every bite takes you to the 
              streets of the Middle East. Welcome to Rasrider Café.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link to="/menu">
                <motion.button
                  className="btn-citrus flex items-center justify-center gap-2 w-full sm:w-auto"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Menu
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  className="btn-outline border-cream/30 text-cream hover:bg-cream hover:text-slate w-full sm:w-auto"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Visit Us
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Juice Bottle / Visual */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Decorative Circle */}
            <div className="absolute w-80 h-80 xl:w-96 xl:h-96 rounded-full bg-gradient-to-br from-citrus/30 to-fresh/20 blur-3xl" />
            
            {/* Main Visual Container */}
            <div className="relative w-72 h-72 xl:w-80 xl:h-80 rounded-full bg-gradient-to-br from-citrus to-citrus-dark p-1">
              <div className="w-full h-full rounded-full bg-slate flex items-center justify-center overflow-hidden">
                {/* Placeholder for juice bottle image */}
                <div className="text-center p-8">
                  <span className="text-7xl xl:text-8xl">🍊</span>
                  <p className="text-cream/60 text-sm mt-4 font-medium">Fresh & Natural</p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 right-0 w-20 h-20 rounded-2xl bg-fresh/90 backdrop-blur flex items-center justify-center text-3xl shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              🥬
            </motion.div>
            <motion.div
              className="absolute bottom-8 -left-8 w-16 h-16 rounded-2xl bg-citrus/90 backdrop-blur flex items-center justify-center text-2xl shadow-lg"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              🍋
            </motion.div>
          </motion.div>
        </div>

        {/* Today's Special Card */}
        {todaysSpecial && (
          <motion.div
            className="mt-12 lg:mt-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="glass-card max-w-md mx-auto lg:mx-0 p-6 bg-white/10">
              <div className="flex items-center gap-2 text-citrus mb-2">
                <Sparkles size={16} />
                <span className="text-sm font-medium">Today's Special</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-cream mb-2">
                {todaysSpecial.name}
              </h3>
              <p className="text-cream/60 text-sm mb-3">{todaysSpecial.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-citrus">
                    {todaysSpecial.currency}{todaysSpecial.price}
                  </span>
                  <span className="text-sm text-cream/40 line-through">
                    {todaysSpecial.currency}{todaysSpecial.originalPrice}
                  </span>
                </div>
                <span className="text-xs text-fresh font-medium">{todaysSpecial.validUntil}</span>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-cream/60"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
