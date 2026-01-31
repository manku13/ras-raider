import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Phone, MapPin, Clock, Heart } from 'lucide-react';

const quickLinks = [
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-slate text-cream" role="contentinfo">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-citrus to-citrus-dark flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground font-display">R</span>
              </div>
              <span className="font-display font-bold text-xl text-cream">
                Rasrider<span className="text-citrus">.</span>
              </span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed mb-4">
              Fresh juices and authentic kunafa in the heart of Jabalpur. 
              Where every sip and bite tells a story.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/rasrider1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/70 hover:bg-citrus hover:text-cream transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="tel:+919876543210"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/70 hover:bg-citrus hover:text-cream transition-all duration-300"
                aria-label="Call us"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream/70 hover:text-citrus transition-colors text-sm inline-block py-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Visit Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <MapPin size={18} className="text-citrus flex-shrink-0 mt-0.5" />
                <span>
                  123, Wright Town Main Road,<br />
                  Near City Center Mall,<br />
                  Jabalpur, MP 482001
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/70">
                <Phone size={18} className="text-citrus flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-citrus transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/70">
                <Instagram size={18} className="text-citrus flex-shrink-0" />
                <a 
                  href="https://instagram.com/rasrider1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-citrus transition-colors"
                >
                  @rasrider1
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-sm text-cream/70">
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-citrus" />
                <span>Mon - Fri: 9:00 AM - 10:00 PM</span>
              </li>
              <li className="pl-6">Sat - Sun: 10:00 AM - 11:00 PM</li>
            </ul>
            <div className="mt-4 p-3 rounded-lg bg-cream/5 border border-cream/10">
              <p className="text-xs text-cream/60">
                🍊 Fresh juices available till 9 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream/60">
          <p>
            © {new Date().getFullYear()} Rasrider Café. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart size={14} className="text-citrus" /> in Jabalpur
          </p>
        </div>
      </div>

      {/* JSON-LD Schema for Local Business SEO */}
      {/* TODO: Update with real business data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "Rasrider Café",
          "image": "https://rasridercafe.com/og-image.jpg",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123, Wright Town Main Road",
            "addressLocality": "Jabalpur",
            "addressRegion": "Madhya Pradesh",
            "postalCode": "482001",
            "addressCountry": "IN"
          },
          "telephone": "+91-98765-43210",
          "url": "https://rasridercafe.com",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "22:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Saturday", "Sunday"],
              "opens": "10:00",
              "closes": "23:00"
            }
          ],
          "servesCuisine": ["Middle Eastern", "Beverages", "Desserts"],
          "priceRange": "₹₹"
        })
      }} />
    </footer>
  );
}
