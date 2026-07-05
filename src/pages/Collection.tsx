import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WatchCard from '@/components/WatchCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { featuredWatches } from '@/components/FeaturedCollection';
import {
  Filter,
  Grid3X3,
  List,
  Search,
  X,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

type GenderFilter = 'all' | 'men' | 'women' | 'unisex';
type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest';
type ViewMode = 'grid' | 'list';

const Collection = () => {
  const [filter, setFilter] = useState<GenderFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);

  const filteredWatches = useMemo(() => {
    return featuredWatches
      .filter((watch) => filter === 'all' || watch.gender === filter)
      .filter((watch) =>
        searchQuery === '' ||
        watch.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.model.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter((watch) => watch.price >= priceRange[0] && watch.price <= priceRange[1])
      .filter((watch) => !onlyInStock || watch.stock > 0)
      .filter((watch) => !onlyNew || watch.isNew)
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0;
      });
  }, [filter, sortBy, searchQuery, priceRange, onlyInStock, onlyNew]);

  const genderOptions: { value: GenderFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'men', label: "Men's" },
    { value: 'women', label: "Women's" },
    { value: 'unisex', label: 'Unisex' },
  ];

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low → High' },
    { value: 'price-high', label: 'Price: High → Low' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero Banner ── */}
      <section className="relative overflow-hidden pt-20" style={{ height: '340px' }}>
        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, hsl(30,15%,6%) 0%, hsl(30,10%,12%) 60%, hsl(40,30%,15%) 100%)',
          }}
        />
        {/* Gold particle dots */}
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: 'hsl(40,65%,50%)',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: 0.25,
            }}
            animate={{ y: [0, -20, 0], opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
        {/* Decorative ring */}
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border opacity-[0.07]"
          style={{ borderColor: 'hsl(40,65%,50%)', borderWidth: '40px' }}
        />
        <div
          className="absolute -left-16 bottom-0 w-64 h-64 rounded-full border opacity-[0.05]"
          style={{ borderColor: 'hsl(40,65%,50%)', borderWidth: '30px' }}
        />

        <div className="relative z-10 container mx-auto px-4 lg:px-8 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-4"
            >
              <Sparkles size={14} style={{ color: 'hsl(40,65%,50%)' }} />
              <span
                className="text-xs font-medium tracking-[0.3em] uppercase"
                style={{ color: 'hsl(40,65%,50%)' }}
              >
                Curated Timepieces
              </span>
            </motion.div>
            <h1
              className="text-5xl md:text-6xl font-serif font-bold mb-4 text-white"
              style={{ lineHeight: 1.1 }}
            >
              The{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, hsl(40,65%,50%), hsl(40,70%,65%))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Collection
              </span>
            </h1>
            <p className="text-white/60 text-base max-w-lg leading-relaxed">
              Every piece a statement — explore our complete range of luxury timepieces, crafted with
              exceptional precision.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex items-center gap-8 mt-8"
          >
            {[
              { label: 'Timepieces', value: featuredWatches.length + '+' },
              { label: 'Brands', value: '1' },
              { label: 'In Stock', value: featuredWatches.filter((w) => w.stock > 0).length },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-white">{s.value}</span>
                <span className="text-xs text-white/40 uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Toolbar ── */}
      <div className="sticky top-[80px] z-30 border-b border-border bg-background/95 backdrop-blur-xl shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-3 py-3 flex-wrap">

            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                id="collection-search"
                type="text"
                placeholder="Search watches…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 text-sm rounded-lg border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                style={{ '--tw-ring-color': 'hsl(40,65%,50%)' } as React.CSSProperties}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Gender pills */}
            <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-secondary/50">
              {genderOptions.map((g) => (
                <button
                  key={g.value}
                  onClick={() => setFilter(g.value)}
                  className={`px-4 py-1.5 rounded-md text-xs font-medium tracking-wide transition-all duration-200 ${
                    filter === g.value
                      ? 'text-obsidian shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  style={
                    filter === g.value
                      ? { background: 'linear-gradient(135deg, hsl(40,65%,50%), hsl(40,70%,40%))' }
                      : {}
                  }
                >
                  {g.label}
                </button>
              ))}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Results count */}
            <span className="text-xs text-muted-foreground hidden md:inline-block">
              {filteredWatches.length} {filteredWatches.length === 1 ? 'watch' : 'watches'}
            </span>

            {/* Sort */}
            <div className="relative">
              <select
                id="collection-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none pl-3 pr-8 py-2.5 text-sm rounded-lg border border-border bg-secondary/40 focus:outline-none focus:ring-2 cursor-pointer"
                style={{ '--tw-ring-color': 'hsl(40,65%,50%)' } as React.CSSProperties}
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
            </div>

            {/* Filter toggle */}
            <button
              id="collection-filter-toggle"
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg border transition-all duration-200 ${
                showFilters
                  ? 'border-gold/60 bg-gold/10 text-gold'
                  : 'border-border bg-secondary/40 text-muted-foreground hover:text-foreground'
              }`}
            >
              <SlidersHorizontal size={15} />
              <span className="hidden sm:inline">Filters</span>
            </button>

            {/* View toggle */}
            <div className="flex items-center border border-border rounded-lg overflow-hidden bg-secondary/40">
              <button
                id="view-grid"
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-all duration-200 ${
                  viewMode === 'grid' ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Grid3X3 size={15} />
              </button>
              <button
                id="view-list"
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-all duration-200 ${
                  viewMode === 'list' ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Advanced Filters Panel ── */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-b border-border bg-secondary/20"
          >
            <div className="container mx-auto px-4 lg:px-8 py-5">
              <div className="flex flex-wrap gap-8 items-start">

                {/* Mobile gender */}
                <div className="sm:hidden">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Category
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {genderOptions.map((g) => (
                      <button
                        key={g.value}
                        onClick={() => setFilter(g.value)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                          filter === g.value
                            ? 'border-gold/60 bg-gold/10 text-gold'
                            : 'border-border text-muted-foreground hover:border-gold/30'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Price Range
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium" style={{ color: 'hsl(40,65%,50%)' }}>
                      ${priceRange[0].toLocaleString()}
                    </span>
                    <input
                      id="price-range-slider"
                      type="range"
                      min={0}
                      max={10000}
                      step={100}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-40 accent-gold"
                    />
                    <span className="text-sm font-medium" style={{ color: 'hsl(40,65%,50%)' }}>
                      ${priceRange[1].toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Toggles */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Availability
                  </p>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        id="filter-in-stock"
                        type="checkbox"
                        checked={onlyInStock}
                        onChange={(e) => setOnlyInStock(e.target.checked)}
                        className="w-4 h-4 accent-gold rounded"
                      />
                      <span className="text-sm">In Stock Only</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        id="filter-new"
                        type="checkbox"
                        checked={onlyNew}
                        onChange={(e) => setOnlyNew(e.target.checked)}
                        className="w-4 h-4 accent-gold rounded"
                      />
                      <span className="text-sm">New Arrivals</span>
                    </label>
                  </div>
                </div>

                {/* Reset */}
                <div className="ml-auto flex items-end pb-1">
                  <button
                    id="reset-filters"
                    onClick={() => {
                      setFilter('all');
                      setSortBy('featured');
                      setSearchQuery('');
                      setPriceRange([0, 10000]);
                      setOnlyInStock(false);
                      setOnlyNew(false);
                    }}
                    className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
                  >
                    Reset all filters
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main Content ── */}
      <main className="container mx-auto px-4 lg:px-8 py-10">

        {/* Empty State */}
        <AnimatePresence>
          {filteredWatches.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                style={{ background: 'hsl(40,65%,50%,0.1)' }}
              >
                <Search size={32} style={{ color: 'hsl(40,65%,50%)' }} />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">No watches found</h3>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                Try adjusting your filters or search query to find what you're looking for.
              </p>
              <button
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                  setPriceRange([0, 10000]);
                  setOnlyInStock(false);
                  setOnlyNew(false);
                }}
                className="btn-luxury rounded-lg px-6 py-3"
              >
                <span className="relative z-10">Clear Filters</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid View */}
        {viewMode === 'grid' && filteredWatches.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredWatches.map((watch, index) => (
                <motion.div
                  key={watch.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                >
                  <WatchCard watch={watch} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* List View */}
        {viewMode === 'list' && filteredWatches.length > 0 && (
          <motion.div layout className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {filteredWatches.map((watch, index) => (
                <motion.div
                  key={watch.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                >
                  <ListWatchCard watch={watch} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

/* ─── List View Card ─── */
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';
import type { Watch } from '@/components/WatchCard';

const ListWatchCard = ({ watch }: { watch: Watch }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (watch.stock < 1) { toast.error('Out of stock'); return; }
    addToCart({ id: watch.id, name: `${watch.brand} ${watch.model}`, brand: watch.brand, price: watch.price, image: watch.image });
    toast.success('Added to cart');
  };

  const discount = watch.originalPrice
    ? Math.round(((watch.originalPrice - watch.price) / watch.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${watch.id}`} className="group block">
      <div
        className="flex gap-5 p-4 rounded-xl border border-border bg-card hover:border-gold/30 transition-all duration-300 hover:shadow-lg"
        style={{ transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)' }}
      >
        {/* Image */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-lg overflow-hidden shrink-0 bg-secondary/30">
          <img
            src={watch.image}
            alt={`${watch.brand} ${watch.model}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {watch.isNew && (
            <span
              className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full text-obsidian"
              style={{ background: 'linear-gradient(135deg, hsl(40,65%,50%), hsl(40,70%,40%))' }}
            >
              NEW
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{watch.brand}</p>
            <h3 className="font-serif font-semibold text-lg group-hover:text-gold transition-colors line-clamp-1">
              {watch.model}
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {[watch.strapType, watch.dialColor + ' Dial', watch.waterResistant + ' WR', watch.gender].map((tag) => (
                <span key={tag} className="text-[10px] uppercase tracking-wider text-muted-foreground bg-secondary/70 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            {/* Stars placeholder */}
            <div className="flex items-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} fill="hsl(40,65%,50%)" style={{ color: 'hsl(40,65%,50%)' }} />
              ))}
              <span className="text-xs text-muted-foreground ml-1">5.0</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold" style={{ color: 'hsl(40,65%,50%)' }}>
                ${watch.price.toLocaleString()}
              </span>
              {watch.originalPrice && (
                <>
                  <span className="text-sm text-muted-foreground line-through">
                    ${watch.originalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-red-400 hover:border-red-400/30 transition-all"
                onClick={(e) => { e.preventDefault(); }}
              >
                <Heart size={15} />
              </button>
              <button
                onClick={handleAddToCart}
                disabled={watch.stock === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, hsl(40,65%,50%), hsl(40,70%,40%))',
                  color: 'hsl(30,15%,8%)',
                }}
              >
                <ShoppingBag size={15} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Collection;
