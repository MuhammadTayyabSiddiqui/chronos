import { motion } from 'framer-motion';
import { ShoppingBag, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

export interface Watch {
  id: string;
  brand: string;
  model: string;
  price: number;
  originalPrice?: number;
  image: string;
  strapType: string;
  dialColor: string;
  waterResistant: string;
  gender: 'men' | 'women' | 'unisex';
  stock: number;
  isNew?: boolean;
}

interface WatchCardProps {
  watch: Watch;
  index?: number;
}

const WatchCard = ({ watch, index = 0 }: WatchCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (watch.stock < 1) {
      toast.error('This item is out of stock');
      return;
    }

    addToCart({
      id: watch.id,
      name: `${watch.brand} ${watch.model}`,
      brand: watch.brand,
      price: watch.price,
      image: watch.image,
    });
    toast.success('Added to cart');
  };

  const stockLabel = watch.stock < 5 && watch.stock > 0
    ? `Only ${watch.stock} left`
    : watch.stock === 0
    ? 'Out of Stock'
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${watch.id}`} className="group block">
        <div className="card-luxury rounded-lg overflow-hidden">
          {/* Image Container */}
          <div className="relative aspect-square img-zoom bg-secondary/30">
            <img
              src={watch.image}
              alt={`${watch.brand} ${watch.model}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {watch.isNew && (
                <span className="bg-gold text-obsidian text-xs font-bold px-3 py-1 rounded-full">
                  NEW
                </span>
              )}
              {watch.originalPrice && (
                <span className="bg-destructive text-white text-xs font-bold px-3 py-1 rounded-full">
                  SALE
                </span>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-gold hover:text-white transition-colors">
                <Heart size={18} />
              </button>
            </div>

            {/* Add to Cart Button */}
            <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <button
                onClick={handleAddToCart}
                disabled={watch.stock === 0}
                className="w-full btn-luxury rounded-sm py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={18} />
                <span className="relative z-10">Add to Cart</span>
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {watch.brand}
            </p>
            <h3 className="font-serif font-semibold text-lg mb-2 group-hover:text-gold transition-colors">
              {watch.model}
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gold">
                  ${watch.price.toLocaleString()}
                </span>
                {watch.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${watch.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {stockLabel && (
                <span className={`text-xs font-medium ${
                  watch.stock === 0 ? 'stock-out' : 'stock-low'
                }`}>
                  {stockLabel}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default WatchCard;
