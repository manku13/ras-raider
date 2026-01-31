import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Award, Clock, MapPin, Users, Coffee, Leaf, Sparkles } from 'lucide-react';
import ScrollReveal, { StaggerContainer, StaggerItem } from '@/components/ScrollReveal';

const timeline = [
  {
    year: '2020',
    title: 'The Beginning',
    description: 'Started as a small juice cart near Wright Town, serving fresh juices to college students.',
  },
  {
    year: '2021',
    title: 'Kunafa Dreams',
    description: 'Introduced authentic Middle Eastern kunafa, becoming an instant hit in Jabalpur.',
  },
  {
    year: '2022',
    title: 'Our Café Opens',
    description: 'Opened our flagship café with expanded menu, cozy seating, and a dream realized.',
  },
  {
    year: '2023',
    title: 'Community Favorite',
    description: 'Recognized as "Best Dessert Spot" by local food bloggers. Grew our family.',
  },
  {
    year: '2024',
    title: 'Growing Strong',
    description: 'Expanded menu, hosted pop-ups, and became a hub for the local foodie community.',
  },
];

const team = [
  {
    name: 'Amit Verma',
    role: 'Founder & Head Chef',
    bio: 'Passionate about bringing authentic Middle Eastern flavors to Jabalpur.',
    emoji: '👨‍🍳',
  },
  {
    name: 'Priya Sharma',
    role: 'Juice Specialist',
    bio: 'Creates our signature juice blends with fresh, local ingredients.',
    emoji: '🍊',
  },
  {
    name: 'Rahul Jain',
    role: 'Operations',
    bio: 'Ensures every customer leaves with a smile and full stomach.',
    emoji: '😊',
  },
];

const values = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'We source locally and squeeze fresh every day. No concentrates, ever.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every dish is crafted with care, just like homemade food should be.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We\'re more than a café — we\'re a gathering place for friends and families.',
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-b from-slate to-slate-light text-cream relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-citrus blur-3xl" />
          <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-fresh blur-3xl" />
        </div>
        
        <div className="container-custom relative z-10">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-citrus/20 text-citrus text-sm font-medium mb-6">
              <Sparkles size={16} />
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              From a <span className="gradient-text">Juice Cart</span> to Your Favorite Café
            </h1>
            <p className="text-cream/70 text-lg md:text-xl leading-relaxed">
              What started as a passion for fresh juices in the streets of Jabalpur 
              has grown into a beloved destination for authentic flavors and warm hospitality.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding" aria-label="Our values">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Stand For
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="p-6 md:p-8 rounded-2xl bg-card border border-border text-center group hover:border-citrus/30 transition-colors"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-citrus/20 to-fresh/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                    <value.icon className="text-citrus" size={32} />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted/30" aria-label="Our journey">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-muted-foreground text-lg">
              From humble beginnings to where we are today
            </p>
          </ScrollReveal>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

            {timeline.map((item, index) => (
              <ScrollReveal
                key={index}
                delay={index * 0.1}
                direction={index % 2 === 0 ? 'left' : 'right'}
              >
                <div className={`relative flex items-start gap-6 mb-8 md:mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-citrus border-4 border-background md:-translate-x-1/2 z-10" />
                  
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                  }`}>
                    <div className="p-5 rounded-2xl bg-card border border-border hover:border-citrus/30 transition-colors">
                      <span className="inline-block px-3 py-1 rounded-full bg-citrus/10 text-citrus text-sm font-medium mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding" aria-label="Our team">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet the Team
            </h2>
            <p className="text-muted-foreground text-lg">
              The passionate people behind every sip and bite
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="p-6 rounded-2xl bg-card border border-border text-center group"
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-citrus/20 to-fresh/10 flex items-center justify-center mx-auto mb-4 text-4xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {member.emoji}
                  </motion.div>
                  <h3 className="font-display font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-citrus text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Stats / Awards */}
      <section className="py-16 bg-slate text-cream">
        <div className="container-custom">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StaggerItem>
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="font-display text-4xl md:text-5xl font-bold text-citrus mb-2">50+</p>
                <p className="text-cream/70">Menu Items</p>
              </motion.div>
            </StaggerItem>
            <StaggerItem>
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="font-display text-4xl md:text-5xl font-bold text-citrus mb-2">10K+</p>
                <p className="text-cream/70">Happy Customers</p>
              </motion.div>
            </StaggerItem>
            <StaggerItem>
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="font-display text-4xl md:text-5xl font-bold text-citrus mb-2">4.8</p>
                <p className="text-cream/70">Google Rating</p>
              </motion.div>
            </StaggerItem>
            <StaggerItem>
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="font-display text-4xl md:text-5xl font-bold text-citrus mb-2">5+</p>
                <p className="text-cream/70">Years of Love</p>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-citrus to-citrus-dark text-primary-foreground">
        <div className="container-custom text-center">
          <ScrollReveal>
            <Award className="mx-auto mb-6" size={48} />
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Come Experience the Difference
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
              Whether it's your first visit or your hundredth, we're always excited to serve you.
            </p>
            <Link to="/contact">
              <motion.button
                className="px-8 py-4 rounded-full bg-cream text-slate font-semibold hover:bg-cream-dark transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Visit Us Today
              </motion.button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
