import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Award, Clock, Globe, Shield, ChevronRight,
  Gem, Users, Wrench, Star, CheckCircle
} from 'lucide-react';
import heroWatch from '@/assets/hero-watch.jpg';
import watch1 from '@/assets/watch-1.jpg';
import watch2 from '@/assets/watch-2.jpg';
import watch3 from '@/assets/watch-3.jpg';
import watch4 from '@/assets/watch-4.jpg';

/* ─── Data ──────────────────────────────────────────────────── */
const stats = [
  { label: 'Years of Heritage', value: '130+', icon: Clock },
  { label: 'Happy Collectors', value: '25K+', icon: Users },
  { label: 'Awards Won',       value: '50+',  icon: Award },
  { label: 'Countries Served', value: '80+',  icon: Globe },
];

const values = [
  {
    icon: Gem,
    title: 'Master Craftsmanship',
    description:
      'Every timepiece is hand-assembled by certified master watchmakers who dedicate years perfecting the art of precision mechanics.',
  },
  {
    icon: Shield,
    title: 'Uncompromising Quality',
    description:
      'We source only the finest Swiss movements and conflict-free materials. Each watch passes 72 hours of quality testing before it reaches your wrist.',
  },
  {
    icon: Wrench,
    title: 'Lifetime Service',
    description:
      'A Chronos watch is a lifelong companion. We offer complimentary servicing, full lifetime warranty, and a dedicated concierge team.',
  },
  {
    icon: Star,
    title: 'Timeless Design',
    description:
      'Our design philosophy marries classical elegance with contemporary refinement — watches that feel as relevant today as they will in a hundred years.',
  },
];

const milestones = [
  { year: '1892', text: 'Founded in Geneva, Switzerland by Henri Chronos.' },
  { year: '1924', text: 'First chronograph movement pioneered in-house.' },
  { year: '1961', text: 'Royal Warrant granted by HM The Queen of England.' },
  { year: '1998', text: 'Expanded globally with boutiques across 30 countries.' },
  { year: '2010', text: 'Launched the Prestige Chronograph — now an icon.' },
  { year: '2024', text: 'Celebrating 130 years of horological excellence.' },
];

const team = [
  { name: 'Henri Moreau',   role: 'Master Watchmaker',     img: watch1 },
  { name: 'Isabelle Blanc', role: 'Head of Design',         img: watch2 },
  { name: 'Thomas Eckhart', role: 'Chief Movement Engineer', img: watch3 },
  { name: 'Amara Osei',     role: 'Global Brand Director',  img: watch4 },
];

/* ─── Animation variants ─────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.8, ease: 'easeOut' } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.8, ease: 'easeOut' } },
};
const stagger = {
  show: { transition: { staggerChildren: 0.12 } },
};

/* ─── Component ──────────────────────────────────────────────── */
const About = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* ══════════ 1. PAGE HEADER — elegant, distinct from homepage ══════════ */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-obsidian">
        {/* Subtle background texture grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(40,65%,50%) 1px, transparent 1px), linear-gradient(90deg, hsl(40,65%,50%) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Large decorative numeral */}
        <div className="absolute right-0 top-0 bottom-0 flex items-center pr-8 select-none pointer-events-none">
          <span className="text-[20rem] font-serif font-bold text-white/[0.03] leading-none">A</span>
        </div>

        {/* Gold accent lines */}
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
            <span className="text-gold">About Us</span>
          </motion.nav>

          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-gold text-xs tracking-[0.5em] uppercase font-medium mb-5"
            >
              Est. 1892 · Geneva, Switzerland
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6"
            >
              Crafted with Soul.<br />
              <span className="text-gold-gradient">Worn with Pride.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-white/55 text-lg max-w-xl leading-relaxed"
            >
              For over a century, Chronos has stood at the pinnacle of Swiss horological
              excellence — creating timepieces that transcend generations.
            </motion.p>
          </div>

          {/* Thin gold separator */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
            className="mt-12 h-px bg-gradient-to-r from-gold via-gold/30 to-transparent max-w-lg"
          />
        </div>
      </section>

      {/* ══════════ 2. STATS STRIP ══════════ */}
      <section className="bg-obsidian py-16 border-y border-gold/10">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="text-center group"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                  <s.icon className="w-5 h-5 text-gold" />
                </div>
                <p className="text-4xl font-serif font-bold text-gold mb-1">{s.value}</p>
                <p className="text-white/50 text-xs tracking-widest uppercase">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ 3. OUR STORY — SPLIT LAYOUT ══════════ */}
      <section className="py-32 container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image side */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden img-zoom aspect-[4/5] shadow-luxury">
              <img src={watch1} alt="Heritage" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-gold text-xs tracking-[0.3em] uppercase">Since 1892</p>
                <p className="text-white font-serif text-xl font-semibold mt-1">Geneva Atelier</p>
              </div>
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -right-6 -bottom-8 w-48 glass rounded-xl p-4 shadow-luxury"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-serif font-bold text-foreground">50+ Awards</p>
                  <p className="text-muted-foreground text-xs">World's Best</p>
                </div>
              </div>
            </motion.div>

            {/* Gold accent square */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold/10 rounded-xl -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4 font-medium">Our Heritage</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              A Century of Precision.<br />
              <span className="text-gold-gradient">A Lifetime of Passion.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              In 1892, master watchmaker Henri Chronos set up a modest workshop on the banks of Lake Geneva with a single ambition — to create watches worthy of being passed from father to son, generation after generation.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Today, that same vision lives in every movement we assemble. Our watchmakers spend thousands of hours on each piece, honoring a tradition that no machine can replicate. The result: a timepiece that is not just accurate — it is alive.
            </p>

            <div className="space-y-4">
              {['Swiss-certified master watchmakers', 'Conflict-free, ethically sourced materials', '72-hour precision testing on every piece', 'Lifetime warranty & complimentary servicing'].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground/80">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ 4. TIMELINE ══════════ */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Our Journey</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Milestones That Defined Us</h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent -translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  variants={i % 2 === 0 ? fadeLeft : fadeRight}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className={`card-luxury p-6 rounded-xl inline-block w-full transition-all duration-300 hover:-translate-y-1 hover:border hover:border-gold/30`}>
                      <p className="text-gold font-serif font-bold text-xl mb-1">{m.year}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{m.text}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="w-4 h-4 rounded-full bg-gold shadow-[0_0_12px_rgba(212,175,55,0.6)] shrink-0 z-10" />

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 5. BRAND VALUES ══════════ */}
      <section className="py-24 bg-obsidian">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Our Philosophy</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
              The Pillars of<br /><span className="text-gold-gradient">Chronos Excellence</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="group p-8 rounded-2xl border border-white/5 bg-white/[0.03] hover:border-gold/30 hover:bg-white/[0.06] transition-all duration-400 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                  <v.icon className="w-7 h-7 text-gold group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-white mb-3">{v.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ 6. TEAM ══════════ */}
      <section className="py-24 container mx-auto px-4 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">The People</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            Faces Behind the <span className="text-gold-gradient">Craft</span>
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="group relative rounded-2xl overflow-hidden card-luxury aspect-[3/4]"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
              />
              {/* Gradient overlay always visible at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent" />

              {/* Name */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-serif font-bold text-white text-lg">{member.name}</p>
                <p className="text-gold text-xs tracking-[0.2em] uppercase mt-1">{member.role}</p>
              </div>

              {/* Gold border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/40 transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════ 7. CTA ══════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroWatch} alt="CTA Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-obsidian/80" />
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-gold/10 pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">Begin Your Journey</p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Find Your Perfect<br />
              <span className="text-gold-gradient">Timepiece</span>
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              Explore our curated collection of handcrafted Swiss watches. Every piece a masterwork. Every moment, timeless.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/collection" className="btn-luxury rounded-sm">
                <span className="relative z-10">Explore Collection</span>
              </Link>
              <Link to="/contact" className="btn-luxury-outline rounded-sm">
                Speak to an Advisor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
