import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, UtensilsCrossed, GlassWater, Cake } from 'lucide-react';
import Hero from '@/components/Hero';
import ScrollReveal, { StaggerContainer, StaggerItem } from '@/components/ScrollReveal';
import { useQuery } from '@tanstack/react-query';
import { fetchMenu } from '@/utils/fetchers';

const features = [
  {
    icon: GlassWater,
    title: 'Fresh Juices',
    description: 'Squeezed daily from handpicked fruits',
  },
  {
    icon: Cake,
    title: 'Authentic Kunafa',
    description: 'Traditional Middle Eastern desserts',
  },
  {
    icon: UtensilsCrossed,
    title: 'Savory Wraps',
    description: 'Shawarma, falafel, and more',
  },
];

const testimonials = [
  {
    name: 'Priya S.',
    text: 'Best kunafa in Jabalpur! The cheese pull is unreal 🧀',
    rating: 5,
  },
  {
    name: 'Rahul M.',
    text: 'Their fresh juices are my post-gym ritual. Love the Green Detox!',
    rating: 5,
  },
  {
    name: 'Sneha K.',
    text: 'Cozy vibes, great music, and amazing food. My new favorite spot!',
    rating: 5,
  },
];

export default function Index() {
  const { data: menuData } = useQuery({
    queryKey: ['menu'],
    queryFn: fetchMenu,
  });

  const popularItems = menuData?.items.filter(item => item.isPopular).slice(0, 3) || [];

  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="section-padding bg-background" aria-label="Our specialties">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-12 md:mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-citrus/10 text-citrus text-sm font-medium mb-4">
              <Sparkles size={16} />
              What We Offer
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Crafted with <span className="gradient-text">Love & Freshness</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From sunrise juices to evening desserts, we've got your cravings covered.
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="group p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-citrus/30 transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-citrus/20 to-fresh/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="text-citrus" size={28} />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="section-padding bg-muted/30" aria-label="Popular items">
        <div className="container-custom">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fresh/10 text-fresh text-sm font-medium mb-4">
                <Star size={16} fill="currentColor" />
                Fan Favorites
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Most Loved Items
              </h2>
            </div>
            <Link to="/menu" className="group">
              <motion.span
                className="inline-flex items-center gap-2 text-citrus font-medium hover:gap-3 transition-all"
                whileHover={{ x: 5 }}
              >
                View Full Menu
                <ArrowRight size={18} />
              </motion.span>
            </Link>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {popularItems.map((item) => (
              <StaggerItem key={item.id}>
                <motion.div
                  className="menu-card overflow-hidden"
                  whileHover={{ y: -8 }}
                >
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-citrus text-primary-foreground text-xs font-medium">
                        <Star size={12} fill="currentColor" />
                        Popular
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="font-display font-semibold text-lg">{item.name}</h3>
                      <span className="font-display font-bold text-citrus">
                        {item.currency}{item.price}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-slate text-cream" aria-label="Customer reviews">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-cream/70 text-lg">
              Don't just take our word for it
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="p-6 rounded-2xl bg-cream/5 border border-cream/10"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={18} className="text-citrus" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-cream/80 mb-4 text-lg">"{testimonial.text}"</p>
                  <p className="font-medium text-cream">{testimonial.name}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-citrus to-citrus-dark text-primary-foreground" aria-label="Call to action">
        <div className="container-custom text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Taste the Freshness?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
              Visit us today or explore our menu online. Fresh juices, authentic kunafa, 
              and warm hospitality await you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu">
                <motion.button
                  className="px-8 py-4 rounded-full bg-cream text-slate font-semibold hover:bg-cream-dark transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Menu
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  className="px-8 py-4 rounded-full border-2 border-cream/30 text-cream font-semibold hover:bg-cream/10 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Directions
                </motion.button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
