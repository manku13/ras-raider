import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Leaf, Star, Check } from 'lucide-react';
import { addToCart } from '@/utils/fetchers';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  description: string;
  ingredients: string[];
  image: string;
  isPopular?: boolean;
  isVegan?: boolean;
}

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    addToCart(item.id);
    setIsAdded(true);
    
    // Reset after animation
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.article
      className="menu-card group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.isPopular && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-citrus text-primary-foreground text-xs font-medium">
              <Star size={12} fill="currentColor" />
              Popular
            </span>
          )}
          {item.isVegan && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-fresh text-secondary-foreground text-xs font-medium">
              <Leaf size={12} />
              Vegan
            </span>
          )}
        </div>

        {/* Quick Add Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-slate/80 via-slate/20 to-transparent flex items-end justify-center pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            onClick={handleAddToCart}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
              isAdded 
                ? 'bg-fresh text-secondary-foreground' 
                : 'bg-citrus text-primary-foreground hover:bg-citrus-light'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={isAdded ? 'Added to cart' : `Add ${item.name} to cart`}
          >
            {isAdded ? (
              <>
                <Check size={18} />
                Added!
              </>
            ) : (
              <>
                <Plus size={18} />
                Add to Cart
              </>
            )}
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-citrus transition-colors">
            {item.name}
          </h3>
          <span className="font-display font-bold text-lg text-citrus whitespace-nowrap">
            {item.currency}{item.price}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Ingredients */}
        <div className="flex flex-wrap gap-1">
          {item.ingredients.slice(0, 3).map((ingredient) => (
            <span
              key={ingredient}
              className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs"
            >
              {ingredient}
            </span>
          ))}
          {item.ingredients.length > 3 && (
            <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">
              +{item.ingredients.length - 3} more
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
