import { motion } from 'framer-motion';
import { Shield, Truck, Award, RefreshCw } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Lifetime Warranty',
    description: 'Every timepiece comes with our comprehensive lifetime warranty.',
  },
  {
    icon: Truck,
    title: 'Free Worldwide Shipping',
    description: 'Complimentary insured shipping to over 150 countries.',
  },
  {
    icon: Award,
    title: '100% Authentic',
    description: 'Certificate of authenticity with every purchase.',
  },
  {
    icon: RefreshCw,
    title: '30-Day Returns',
    description: 'Full refund within 30 days, no questions asked.',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center card-luxury p-6 rounded-xl group hover:scale-[1.02]"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                <feature.icon className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="font-serif font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
