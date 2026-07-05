import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alexander Chen',
    text: 'The craftsmanship is extraordinary. My Chronos watch has become more than a timepiece—it\'s a statement of who I am. Exceptional quality and service.',
    rating: 5,
    location: 'New York, USA',
  },
  {
    id: '2',
    name: 'Isabella Romano',
    text: 'I\'ve collected watches for 20 years. The Chronos Heritage is hands down the most elegant piece I own. Worth every penny.',
    rating: 5,
    location: 'Milan, Italy',
  },
  {
    id: '3',
    name: 'James Mitchell',
    text: 'From the moment I opened the box, I knew this was special. The attention to detail is remarkable. A true heirloom piece.',
    rating: 5,
    location: 'London, UK',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-obsidian">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative p-8 rounded-lg bg-white/5 border border-white/10 group transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-gold/30 hover:shadow-[0_10px_40px_-10px_rgba(212,175,55,0.15)]"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/20 group-hover:text-gold/40 transition-colors" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-gold fill-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/80 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div>
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-white/50 text-sm">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="text-gold fill-gold" />
            ))}
          </div>
          <p className="text-white/60">
            <span className="text-gold font-semibold">4.9/5</span> based on 2,847 reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
