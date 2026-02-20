
import React from 'react';
import { motion } from 'framer-motion';
// Fixed: Removed missing ChromaGrid and imported SpotlightCard instead
import { SpotlightCard } from '../components/ReactBits';

const Portfolio: React.FC = () => {
  const portfolioItems = [
    { title: "Quantum UI Kit", cat: "Web Design", img: "https://picsum.photos/600/400?random=11" },
    { title: "Nexa Brand Identity", cat: "Branding", img: "https://picsum.photos/600/400?random=12" },
    { title: "Vertex Mobile App", cat: "UX/UI", img: "https://picsum.photos/600/400?random=13" },
    { title: "Synth Typography", cat: "Graphics", img: "https://picsum.photos/600/400?random=14" },
    { title: "Aura E-Commerce", cat: "Web Design", img: "https://picsum.photos/600/400?random=15" },
    { title: "Flux Logo System", cat: "Branding", img: "https://picsum.photos/600/400?random=16" }
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Our Showcase</h1>
          <p className="text-slate-500 text-lg">A collection of our favorite digital artifacts and brand identities.</p>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['All', 'Web Design', 'Branding', 'Graphics', 'UX/UI'].map((cat, i) => (
            <button key={i} className={`px-6 py-2 rounded-full border transition-all ${i === 0 ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Fixed: Replaced missing ChromaGrid with a custom grid implementation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <SpotlightCard className="p-4 group h-full">
                <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-6">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-2">{item.cat}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm">Elevating digital standards through precision.</p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Info Section */}
      <section className="bg-slate-50 py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 italic serif-font text-pink-500">Ready to see your project here?</h2>
          <p className="text-lg text-slate-600 mb-10">
            We're always looking for new challenges. Whether you're a startup or an established brand, let's create something extraordinary together.
          </p>
          <a href="#/contact" className="inline-block px-10 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors">
            Start a Project
          </a>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
