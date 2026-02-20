
import React from 'react';
import { motion } from 'framer-motion';
// Fixed: Changed LightningBackground to Hyperspeed as it is the correct exported component
import { Hyperspeed } from '../components/ReactBits';

const About: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className="relative py-20 overflow-hidden">
        {/* Fixed: Replaced missing LightningBackground with Hyperspeed */}
        <Hyperspeed className="opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold mb-8"
            >
              About Betalabz
            </motion.h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Betalabz is a creative digital studio helping businesses of all types build strong online presence with elegant design and functional websites. We believe every pixel has a purpose.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-slate-500 mb-8">
              To empower every business with modern design + digital tools. We bridge the gap between complex technology and beautiful, user-centric interfaces.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100">
                <div className="text-3xl font-bold text-amber-600 mb-2">99%</div>
                <div className="text-sm text-amber-800 font-medium">Customer Satisfaction</div>
              </div>
              <div className="p-6 rounded-2xl bg-pink-50 border border-pink-100">
                <div className="text-3xl font-bold text-pink-600 mb-2">500+</div>
                <div className="text-sm text-pink-800 font-medium">Projects Delivered</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/400/500?random=1" className="rounded-2xl w-full aspect-[4/5] object-cover mt-8" alt="Office 1" />
            <img src="https://picsum.photos/400/500?random=2" className="rounded-2xl w-full aspect-[4/5] object-cover" alt="Office 2" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">The Creative Minds</h2>
            <p className="text-slate-500">Designers, developers, and visionaries.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-4 rounded-3xl border border-white shadow-lg overflow-hidden group"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <img src={`https://picsum.photos/400/500?grayscale&v=${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={`Team Member ${i}`} />
                </div>
                <h4 className="text-xl font-bold">Team Member {i}</h4>
                <p className="text-slate-400">Creative Lead</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
