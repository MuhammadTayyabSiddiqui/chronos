import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const { cartItems } = useCart();

  // Scroll detection + real progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Real scroll progress (0–1)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollY / docHeight : 0);
    };

    // Run once on mount so state matches current position
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]); // re-run on route change to reset correctly

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home',       path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'About',      path: '/about' },
    { name: 'Contact',    path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';
  // On home page use scroll to decide background; on other pages always show background
  const showBackground = isScrolled || !isHomePage;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          showBackground
            ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.08)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <span className="w-1.5 h-6 rounded-full bg-gold" />
              <span
                className={`text-2xl font-serif font-bold tracking-wider transition-colors duration-500 ${
                  showBackground ? 'text-foreground' : 'text-white'
                }`}
              >
                CHRONOS
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative text-sm font-medium tracking-wider uppercase transition-colors duration-300 group ${
                      isActive
                        ? 'text-gold'
                        : showBackground
                        ? 'text-foreground hover:text-gold'
                        : 'text-white/90 hover:text-gold'
                    }`}
                  >
                    {link.name}
                    {/* Animated underline */}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-3">
              <button
                aria-label="Search"
                className={`p-2 rounded-full transition-all duration-300 hover:bg-gold/10 ${
                  showBackground ? 'text-foreground hover:text-gold' : 'text-white/90 hover:text-gold'
                }`}
              >
                <Search size={20} />
              </button>

              <Link
                to="/cart"
                aria-label="Cart"
                className={`relative p-2 rounded-full transition-all duration-300 hover:bg-gold/10 ${
                  showBackground ? 'text-foreground hover:text-gold' : 'text-white/90 hover:text-gold'
                }`}
              >
                <ShoppingBag size={20} />
                <AnimatePresence>
                  {cartItems.length > 0 && (
                    <motion.span
                      key="badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-obsidian text-xs font-bold rounded-full flex items-center justify-center"
                    >
                      {cartItems.length}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
                className={`md:hidden p-2 rounded-full transition-all duration-300 hover:bg-gold/10 ${
                  showBackground ? 'text-foreground' : 'text-white'
                }`}
              >
                <Menu size={24} />
              </button>
            </div>

          </div>
        </div>

        {/* Real scroll progress bar — only visible after scrolling */}
        <AnimatePresence>
          {isScrolled && (
            <motion.div
              key="progress-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-border/50"
            >
              <motion.div
                className="h-full origin-left"
                style={{
                  background: 'linear-gradient(90deg, hsl(40,65%,45%), hsl(40,65%,60%))',
                  scaleX: scrollProgress,
                  transformOrigin: 'left',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-background z-50 shadow-luxury flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center px-6 py-5 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-5 rounded-full bg-gold" />
                  <span className="text-xl font-serif font-bold">CHRONOS</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full hover:bg-secondary transition-colors"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 px-6 py-8 space-y-1">
                {navLinks.map((link, index) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.3 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-4 rounded-xl text-base font-medium tracking-wide transition-all duration-200 ${
                          isActive
                            ? 'text-gold bg-gold/10'
                            : 'text-foreground hover:text-gold hover:bg-secondary/70'
                        }`}
                      >
                        {link.name}
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer Footer */}
              <div className="px-6 py-6 border-t border-border">
                <Link
                  to="/cart"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-luxury w-full rounded-lg text-center flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} />
                  <span className="relative z-10">
                    View Cart {cartItems.length > 0 ? `(${cartItems.length})` : ''}
                  </span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
