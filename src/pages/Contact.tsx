import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  MapPin, Phone, Mail, Clock, Send,
  ChevronRight, Instagram, Facebook, Twitter,
  CheckCircle, Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

/* ─── Variants ───────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -35 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 35 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

/* ─── Contact Info Items ─────────────────────────────────────── */
const contactInfo = [
  {
    icon: MapPin,
    label: 'Our Boutique',
    primary: '123 Rue du Rhône',
    secondary: 'Geneva, Switzerland 1201',
  },
  {
    icon: Phone,
    label: 'Phone',
    primary: '+41 22 123 4567',
    secondary: 'Mon – Sat, 9:00 – 18:00',
  },
  {
    icon: Mail,
    label: 'Email',
    primary: 'concierge@chronos.com',
    secondary: 'We reply within 24 hours',
  },
  {
    icon: Clock,
    label: 'Opening Hours',
    primary: 'Mon – Sat: 10:00 – 19:00',
    secondary: 'Sunday: Closed',
  },
];

/* ─── Component ──────────────────────────────────────────────── */
const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Message sent — our concierge team will reach out shortly.");
      setTimeout(() => setSubmitted(false), 4000);
      (e.target as HTMLFormElement).reset();
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* ══════════ 1. PAGE HEADER ══════════ */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-obsidian">
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(40,65%,50%) 1px, transparent 1px), linear-gradient(90deg, hsl(40,65%,50%) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Decorative letter */}
        <div className="absolute right-0 top-0 bottom-0 flex items-center pr-8 select-none pointer-events-none">
          <span className="text-[20rem] font-serif font-bold text-white/[0.03] leading-none">C</span>
        </div>

        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold to-transparent" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-white/40 text-xs tracking-widest uppercase mb-10"
          >
            <Link to="/" className="hover:text-gold transition-colors duration-200">Home</Link>
            <ChevronRight size={12} className="text-gold/50" />
            <span className="text-gold">Contact</span>
          </motion.nav>

          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-gold text-xs tracking-[0.5em] uppercase font-medium mb-5"
            >
              Get in Touch
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6"
            >
              We'd Love to<br />
              <span className="text-gold-gradient">Hear From You.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-white/55 text-lg max-w-xl leading-relaxed"
            >
              Whether you're searching for a specific timepiece, need expert servicing,
              or simply want to learn more — our concierge team is here for you.
            </motion.p>
          </div>

          {/* Separator */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
            className="mt-12 h-px bg-gradient-to-r from-gold via-gold/30 to-transparent max-w-lg"
          />
        </div>
      </section>

      {/* ══════════ 2. CONTACT INFO CARDS ══════════ */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {contactInfo.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="group card-luxury p-7 rounded-2xl border border-border hover:border-gold/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_-10px_rgba(212,175,55,0.12)]"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">{item.label}</p>
                <p className="font-semibold text-foreground mb-1">{item.primary}</p>
                <p className="text-muted-foreground text-sm">{item.secondary}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ 3. FORM + MAP ══════════ */}
      <section className="py-24 container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* — Contact Form — */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3 font-medium">Send a Message</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-10 leading-tight">
              Your inquiry,<br />
              <span className="text-gold-gradient">our priority.</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3.5 bg-secondary/60 border border-border rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3.5 bg-secondary/60 border border-border rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3.5 bg-secondary/60 border border-border rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                    Subject
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="w-full px-4 py-3.5 bg-secondary/60 border border-border rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 text-foreground"
                  >
                    <option value="" disabled>Select a topic</option>
                    <option>Purchase Inquiry</option>
                    <option>Watch Servicing</option>
                    <option>Authentication</option>
                    <option>Returns & Exchanges</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us how we can assist you…"
                  className="w-full px-4 py-3.5 bg-secondary/60 border border-border rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 resize-none text-foreground placeholder:text-muted-foreground/50"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className="w-full btn-luxury rounded-lg py-4 flex items-center justify-center gap-3 disabled:opacity-80 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <CheckCircle size={18} className="relative z-10" />
                    <span className="relative z-10">Message Sent!</span>
                  </>
                ) : isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin relative z-10" />
                    <span className="relative z-10">Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={18} className="relative z-10" />
                    <span className="relative z-10">Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* — Map + Social — */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Map */}
            <div>
              <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3 font-medium">Find Us</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-tight">
                Visit Our<br />
                <span className="text-gold-gradient">Geneva Boutique.</span>
              </h2>
              <div className="w-full h-72 rounded-2xl overflow-hidden border border-border shadow-luxury">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2761.353457193237!2d6.143243176766943!3d46.2034079838118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c652f14647bd5%3A0x6b772412852eb3!2sRue%20du%20Rh%C3%B4ne%2C%20Gen%C3%A8ve%2C%20Switzerland!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(20%) contrast(1.05)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Social */}
            <div className="card-luxury p-8 rounded-2xl border border-border">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-5">Follow Us</p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: '@chronos.watches' },
                  { icon: Facebook, label: 'Chronos Watches' },
                  { icon: Twitter, label: '@chronoswatches' },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    title={label}
                    className="group flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border border-border hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors duration-300" />
                    <span className="text-[10px] tracking-widest uppercase text-muted-foreground group-hover:text-foreground transition-colors text-center leading-tight">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ 4. LUXURY CTA STRIP ══════════ */}
      <section className="py-20 bg-obsidian border-t border-gold/10">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
              <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2">Ready to Explore?</p>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">
                Discover Our <span className="text-gold-gradient">Collection.</span>
              </h3>
            </div>
            <div className="flex gap-4 shrink-0">
              <Link to="/collection" className="btn-luxury rounded-sm">
                <span className="relative z-10">Browse Watches</span>
              </Link>
              <Link to="/about" className="btn-luxury-outline rounded-sm">
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
