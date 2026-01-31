import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Instagram, Clock, Calendar, Users, Mail, ExternalLink } from 'lucide-react';
import ScrollReveal, { StaggerContainer, StaggerItem } from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import NewsletterSignup from '@/components/NewsletterSignup';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    content: '123, Wright Town Main Road, Near City Center Mall, Jabalpur, MP 482001',
    action: {
      label: 'Get Directions',
      url: 'https://maps.google.com/?q=Rasrider+Cafe+Jabalpur',
    },
  },
  {
    icon: Phone,
    title: 'Call Us',
    content: '+91 98765 43210',
    action: {
      label: 'Call Now',
      url: 'tel:+919876543210',
    },
  },
  {
    icon: Instagram,
    title: 'Follow Us',
    content: '@rasrider1',
    action: {
      label: 'View Instagram',
      url: 'https://instagram.com/rasrider1',
    },
  },
];

const openingHours = [
  { day: 'Monday - Friday', hours: '9:00 AM - 10:00 PM' },
  { day: 'Saturday - Sunday', hours: '10:00 AM - 11:00 PM' },
];

export default function Contact() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-muted to-background">
        <div className="container-custom">
          <ScrollReveal className="text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Questions, feedback, or just want to say hi? We'd love to hear from you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <ScrollReveal direction="left">
              <div className="bg-card rounded-3xl p-6 md:p-8 border border-border">
                <h2 className="font-display text-2xl font-bold mb-2">Send us a Message</h2>
                <p className="text-muted-foreground mb-6">
                  Fill out the form and we'll get back to you shortly.
                </p>
                <ContactForm />
              </div>
            </ScrollReveal>

            {/* Contact Info & Map */}
            <div className="space-y-6">
              {/* Contact Cards */}
              <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {contactInfo.map((info, index) => (
                  <StaggerItem key={index}>
                    <motion.div
                      className="p-5 rounded-2xl bg-card border border-border group hover:border-citrus/30 transition-colors"
                      whileHover={{ y: -3 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-citrus/10 flex items-center justify-center flex-shrink-0 group-hover:bg-citrus/20 transition-colors">
                          <info.icon className="text-citrus" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display font-semibold mb-1">{info.title}</h3>
                          <p className="text-muted-foreground text-sm mb-2">{info.content}</p>
                          <a
                            href={info.action.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-citrus text-sm font-medium hover:gap-2 transition-all"
                          >
                            {info.action.label}
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Map Placeholder */}
              <ScrollReveal delay={0.2}>
                <div className="rounded-2xl overflow-hidden border border-border">
                  {/* TODO: Replace with actual Google Maps embed */}
                  <a
                    href="https://maps.google.com/?q=Rasrider+Cafe+Jabalpur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative aspect-video bg-muted group"
                    aria-label="Open location in Google Maps"
                  >
                    {/* Static map placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate/90">
                      <div className="text-center text-cream p-6">
                        <MapPin className="mx-auto mb-3 text-citrus" size={40} />
                        <p className="font-display font-semibold mb-2">Find Us on Maps</p>
                        <p className="text-cream/60 text-sm mb-4">Wright Town, Jabalpur</p>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-citrus text-primary-foreground text-sm font-medium group-hover:bg-citrus-light transition-colors">
                          Get Directions
                          <ExternalLink size={14} />
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              </ScrollReveal>

              {/* Opening Hours */}
              <ScrollReveal delay={0.3}>
                <div className="p-5 rounded-2xl bg-gradient-to-br from-fresh/10 to-citrus/5 border border-fresh/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="text-fresh" size={24} />
                    <h3 className="font-display font-semibold text-lg">Opening Hours</h3>
                  </div>
                  <ul className="space-y-2">
                    {openingHours.map((item, index) => (
                      <li key={index} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.day}</span>
                        <span className="font-medium">{item.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Booking & Events Section */}
      <section className="section-padding bg-muted/30" aria-label="Bookings and events">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Book & Events
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Planning a party or want to book for a group? We've got you covered.
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Table Booking */}
            <StaggerItem>
              <motion.div
                className="p-6 md:p-8 rounded-2xl bg-card border border-border h-full"
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-citrus/10 flex items-center justify-center mb-5">
                  <Calendar className="text-citrus" size={28} />
                </div>
                <h3 className="font-display font-semibold text-xl mb-3">Table Booking</h3>
                <p className="text-muted-foreground mb-5">
                  Reserve your spot for a guaranteed seat. Walk-ins welcome too!
                </p>
                {/* TODO: Implement actual booking modal/form */}
                <motion.button
                  onClick={() => alert('Booking feature coming soon! Call us at +91 98765 43210 to reserve.')}
                  className="btn-citrus w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book a Table
                </motion.button>
              </motion.div>
            </StaggerItem>

            {/* Events */}
            <StaggerItem>
              <motion.div
                className="p-6 md:p-8 rounded-2xl bg-card border border-border h-full"
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-fresh/10 flex items-center justify-center mb-5">
                  <Users className="text-fresh" size={28} />
                </div>
                <h3 className="font-display font-semibold text-xl mb-3">Private Events</h3>
                <p className="text-muted-foreground mb-5">
                  Host birthday parties, corporate meets, or intimate gatherings with us.
                </p>
                {/* TODO: Implement event inquiry */}
                <motion.button
                  onClick={() => alert('Event inquiries: Call us at +91 98765 43210 or message on Instagram @rasrider1')}
                  className="btn-fresh w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Inquire for Events
                </motion.button>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding" aria-label="Newsletter signup">
        <div className="container-custom max-w-xl mx-auto">
          <ScrollReveal>
            <NewsletterSignup />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
