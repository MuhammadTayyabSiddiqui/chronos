import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Shield, Truck, ArrowLeft, Minus, Plus, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { featuredWatches } from '@/components/FeaturedCollection';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const watch = featuredWatches.find((w) => w.id === id);

  if (!watch) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif mb-4">Product not found</h1>
          <button 
            onClick={() => navigate('/collection')}
            className="btn-luxury-outline rounded-sm"
          >
            Back to Collection
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (watch.stock < 1) {
      toast.error('This item is out of stock');
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: watch.id,
        name: `${watch.brand} ${watch.model}`,
        brand: watch.brand,
        price: watch.price,
        image: watch.image,
      });
    }
    toast.success(`Added ${quantity} item(s) to cart`);
  };

  const specs = [
    { label: 'Brand', value: watch.brand },
    { label: 'Strap Type', value: watch.strapType },
    { label: 'Dial Color', value: watch.dialColor },
    { label: 'Water Resistant', value: watch.waterResistant },
    { label: 'Gender', value: watch.gender.charAt(0).toUpperCase() + watch.gender.slice(1) },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-28 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Back
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square rounded-lg overflow-hidden bg-secondary/30"
            >
              <img
                src={watch.image}
                alt={`${watch.brand} ${watch.model}`}
                className="w-full h-full object-cover"
              />
              {watch.isNew && (
                <span className="absolute top-4 left-4 bg-gold text-obsidian text-xs font-bold px-3 py-1 rounded-full">
                  NEW
                </span>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-2">
                {watch.brand}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                {watch.model}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-gold">
                  ${watch.price.toLocaleString()}
                </span>
                {watch.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${watch.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-8">
                {watch.stock > 0 ? (
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-green-500" />
                    <span className="text-sm">
                      In Stock
                      {watch.stock < 5 && (
                        <span className="text-amber-600 ml-2">
                          (Only {watch.stock} left)
                        </span>
                      )}
                    </span>
                  </div>
                ) : (
                  <span className="text-sm text-destructive">Out of Stock</span>
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-secondary transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(watch.stock, quantity + 1))}
                    className="p-3 hover:bg-secondary transition-colors"
                    disabled={quantity >= watch.stock}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  onClick={handleAddToCart}
                  disabled={watch.stock === 0}
                  className="btn-luxury rounded-sm flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag size={18} />
                  <span className="relative z-10">Add to Cart</span>
                </button>
                <button className="btn-luxury-outline rounded-sm p-4">
                  <Heart size={20} />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mb-10 p-6 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-gold" />
                  <span className="text-sm">Lifetime Warranty</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-gold" />
                  <span className="text-sm">Free Shipping</span>
                </div>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="font-serif font-semibold text-lg mb-4">Specifications</h3>
                <div className="space-y-3">
                  {specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProductDetail;
