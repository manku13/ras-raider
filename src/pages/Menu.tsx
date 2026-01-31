import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Grid, List, Download, Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchMenu } from '@/utils/fetchers';
import MenuCard from '@/components/MenuCard';
import ScrollReveal, { StaggerContainer, StaggerItem } from '@/components/ScrollReveal';

type ViewMode = 'grid' | 'table';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: menuData, isLoading } = useQuery({
    queryKey: ['menu'],
    queryFn: fetchMenu,
  });

  const categories = useMemo(() => {
    if (!menuData) return [];
    return [
      { id: 'all', name: 'All Items', icon: '✨' },
      ...menuData.categories,
    ];
  }, [menuData]);

  const filteredItems = useMemo(() => {
    if (!menuData) return [];
    
    let items = menuData.items;
    
    // Filter by category
    if (activeCategory !== 'all') {
      items = items.filter(item => item.category === activeCategory);
    }
    
    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.ingredients.some(ing => ing.toLowerCase().includes(query))
      );
    }
    
    return items;
  }, [menuData, activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-muted to-background">
        <div className="container-custom">
          <ScrollReveal className="text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Our <span className="gradient-text">Menu</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Fresh juices, authentic kunafa, and savory wraps — crafted with love daily.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="py-6 border-b border-border sticky top-16 md:top-20 bg-background/95 backdrop-blur z-30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                    activeCategory === category.id
                      ? 'bg-citrus text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{category.icon}</span>
                  {category.name}
                </motion.button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search menu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-full bg-muted border-0 text-sm focus:outline-none focus:ring-2 focus:ring-citrus/30 w-48"
                  aria-label="Search menu items"
                />
              </div>

              {/* View Toggle */}
              <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-muted">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-full transition-colors ${
                    viewMode === 'grid' ? 'bg-card shadow-sm' : 'hover:bg-card/50'
                  }`}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2 rounded-full transition-colors ${
                    viewMode === 'table' ? 'bg-card shadow-sm' : 'hover:bg-card/50'
                  }`}
                  aria-label="Table view"
                  aria-pressed={viewMode === 'table'}
                >
                  <List size={18} />
                </button>
              </div>

              {/* Download PDF */}
              {/* TODO: Replace with actual PDF download */}
              <motion.a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('PDF download coming soon!');
                }}
                className="btn-outline flex items-center gap-2 px-4 py-2 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={16} />
                <span className="hidden sm:inline">Download PDF</span>
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding" aria-label="Menu items">
        <div className="container-custom">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-square bg-muted rounded-2xl mb-4" />
                  <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                No items found matching "{searchQuery}"
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="text-citrus hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + searchQuery}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <MenuCard item={item} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
            /* Table View - Accessibility Friendly */
            <div className="overflow-x-auto">
              <table className="w-full border-collapse" role="table">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-display font-semibold">Item</th>
                    <th className="text-left py-4 px-4 font-display font-semibold hidden md:table-cell">Category</th>
                    <th className="text-left py-4 px-4 font-display font-semibold">Ingredients</th>
                    <th className="text-right py-4 px-4 font-display font-semibold">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr 
                      key={item.id} 
                      className="border-b border-border hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt=""
                            className="w-12 h-12 rounded-lg object-cover hidden sm:block"
                          />
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden md:table-cell">
                        <span className="capitalize text-sm">{item.category}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-muted-foreground">
                          {item.ingredients.slice(0, 3).join(', ')}
                          {item.ingredients.length > 3 && '...'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="font-display font-bold text-citrus">
                          {item.currency}{item.price}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
