import { motion } from 'framer-motion';
import WatchCard, { Watch } from './WatchCard';

import watch1 from '@/assets/watch-1.jpg';
import watch2 from '@/assets/watch-2.jpg';
import watch3 from '@/assets/watch-3.jpg';
import watch4 from '@/assets/watch-4.jpg';

// Demo data - in production this would come from the database
export const featuredWatches: Watch[] = [
  {
    id: '1',
    brand: 'Chronos',
    model: 'Prestige Chronograph',
    price: 4899,
    image: watch1,
    strapType: 'Stainless Steel',
    dialColor: 'Black',
    waterResistant: '100m',
    gender: 'men',
    stock: 12,
    isNew: true,
  },
  {
    id: '2',
    brand: 'Chronos',
    model: 'Heritage Rose Gold',
    price: 3299,
    originalPrice: 3999,
    image: watch2,
    strapType: 'Leather',
    dialColor: 'Champagne',
    waterResistant: '50m',
    gender: 'unisex',
    stock: 5,
  },
  {
    id: '3',
    brand: 'Chronos',
    model: 'Midnight Eclipse',
    price: 2499,
    image: watch3,
    strapType: 'Mesh',
    dialColor: 'Black',
    waterResistant: '30m',
    gender: 'men',
    stock: 18,
    isNew: true,
  },
  {
    id: '4',
    brand: 'Chronos',
    model: 'Diamond Elegance',
    price: 5999,
    image: watch4,
    strapType: 'Gold',
    dialColor: 'White',
    waterResistant: '50m',
    gender: 'women',
    stock: 3,
  },
];

const FeaturedCollection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Curated Selection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Featured Timepieces
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground"
          >
            Discover our most sought-after pieces, each one a masterwork of 
            horological excellence and timeless design.
          </motion.p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredWatches.map((watch, index) => (
            <WatchCard key={watch.id} watch={watch} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
