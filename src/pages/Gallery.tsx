import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Filter } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchGallery } from '@/utils/fetchers';
import LightboxModal from '@/components/LightboxModal';
import ScrollReveal from '@/components/ScrollReveal';

const filterCategories = [
  { id: 'all', name: 'All' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'food', name: 'Food' },
  { id: 'ambiance', name: 'Ambiance' },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { data: galleryData, isLoading } = useQuery({
    queryKey: ['gallery'],
    queryFn: fetchGallery,
  });

  const filteredImages = useMemo(() => {
    if (!galleryData) return [];
    if (activeFilter === 'all') return galleryData.images;
    return galleryData.images.filter(img => img.category === activeFilter);
  }, [galleryData, activeFilter]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-muted to-background">
        <div className="container-custom">
          <ScrollReveal className="text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Our <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-6">
              A visual feast of fresh juices, authentic kunafa, and cozy café moments.
            </p>
            {galleryData && (
              <a
                href={galleryData.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-medium hover:opacity-90 transition-opacity"
              >
                <Instagram size={20} />
                Follow {galleryData.instagramHandle}
              </a>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="py-6 border-b border-border sticky top-16 md:top-20 bg-background/95 backdrop-blur z-30">
        <div className="container-custom">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <Filter size={18} className="text-muted-foreground flex-shrink-0" />
            {filterCategories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  activeFilter === category.id
                    ? 'bg-citrus text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid - Masonry Style */}
      <section className="section-padding" aria-label="Photo gallery">
        <div className="container-custom">
          {isLoading ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-muted rounded-2xl mb-4"
                  style={{ height: `${200 + (i % 3) * 100}px` }}
                />
              ))}
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                No images found in this category.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="text-citrus hover:underline"
              >
                View all images
              </button>
            </div>
          ) : (
            <motion.div 
              className="columns-1 sm:columns-2 lg:columns-3 gap-4"
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {filteredImages.map((image, index) => (
                <motion.button
                  key={image.id}
                  className="relative group w-full mb-4 rounded-2xl overflow-hidden break-inside-avoid focus-ring"
                  onClick={() => openLightbox(index)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.01 }}
                  aria-label={`View ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    style={{
                      // Create varied heights for masonry effect
                      aspectRatio: index % 3 === 0 ? '4/5' : index % 3 === 1 ? '1/1' : '3/4',
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-left">
                      <p className="text-cream font-medium text-lg">{image.caption}</p>
                      <span className="text-cream/60 text-sm capitalize">{image.category}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container-custom text-center">
          <ScrollReveal>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Follow Our Journey
            </h2>
            <p className="text-muted-foreground mb-6">
              Tag us in your posts and get featured!
            </p>
            {galleryData && (
              <a
                href={galleryData.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-citrus inline-flex items-center gap-2"
              >
                <Instagram size={20} />
                {galleryData.instagramHandle}
              </a>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        images={filteredImages}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </main>
  );
}
