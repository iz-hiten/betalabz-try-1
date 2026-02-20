
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SplitText, ShimmerBadge, ElegantButton } from '../components/ReactBits';

const Services: React.FC = () => {
  const serviceItems = [
    {
      id: "web",
      title: "Advanced Web Development",
      description: "We don't just write code; we architect experiences. Our websites are lightning-fast, SEO-obsessed, and built to convert.",
      features: ["Next-Gen UI/UX", "eCommerce", "Headless CMS", "Performance Optimization"],
      color: "bg-blue-100/40",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80"
    },
    {
      id: "brand",
      title: "Identity & Visual Language",
      description: "Your brand is a story waiting to be told. We craft visual languages that speak volumes before a single word is read.",
      features: ["Brand Strategy", "Logomark Systems", "Visual Identity Kits", "Custom Typography"],
      color: "bg-pink-100/40",
      image: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&q=80"
    },
    {
      id: "qr",
      title: "Digital-Physical Bridge",
      description: "Our QR solutions are branded gateways that track, analyze, and convert in the physical world.",
      features: ["Branded QR Assets", "Dynamic Links", "Real-time Analytics", "Scan Optimization"],
      color: "bg-indigo-100/40",
      image: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="pt-64 min-h-screen">
      <section className="px-6 mb-40 max-w-7xl mx-auto text-left">
        <ShimmerBadge className="mb-10 w-fit">Capabilities</ShimmerBadge>
        <SplitText 
          text="Solutions that scale as fast as your ambition."
          className="text-5xl md:text-8xl font-bold leading-[0.9] tracking-tighter max-w-5xl mb-14"
        />
        <p className="text-xl text-slate-400 max-w-2xl font-light leading-relaxed">
          We combine <span className="text-blue-400 font-medium">strategic thinking</span> with 
          <span className="text-pink-400 font-medium px-1">artistic execution</span> to solve your most complex digital challenges.
        </p>
      </section>

      {serviceItems.map((item, index) => (
        <section key={item.id} className="py-40 border-t border-slate-100/50 group overflow-hidden">
          <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.8 }}
              className={index % 2 !== 0 ? 'lg:order-last' : ''}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-10 leading-tight tracking-tight">
                {item.title}
              </h2>
              <p className="text-lg text-slate-500 mb-12 leading-relaxed font-light text-xl">
                {item.description}
              </p>
              <div className="grid grid-cols-2 gap-8 mb-16">
                {item.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span className="text-slate-900 font-bold text-[11px] uppercase tracking-widest">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <ElegantButton variant="primary">
                  Inquire Project
                </ElegantButton>
              </Link>
            </motion.div>

            <div className="relative aspect-[4/3] rounded-[4rem] overflow-hidden shadow-2xl border border-white/80">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className={`absolute inset-0 ${item.color} mix-blend-multiply opacity-30`}></div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-56 px-6">
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-[5rem] p-32 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-pink-500/10"></div>
          <h2 className="text-6xl md:text-8xl font-bold text-white mb-16 relative z-10 tracking-tighter serif-font italic">Ready to define the future?</h2>
          <Link to="/contact">
            <ElegantButton variant="secondary" className="relative z-10 !bg-white !px-16 !py-6">
              Launch Project
            </ElegantButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
