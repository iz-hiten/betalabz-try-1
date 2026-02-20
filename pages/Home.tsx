
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hyperspeed, SplitText, SpotlightCard, InfiniteMarquee, ShimmerBadge, ElegantButton, AnimatedBlobs } from '../components/ReactBits';

const Home: React.FC = () => {
  const serviceItems = [
    { title: "Bespoke Web Design", tag: "Digital", color: "from-blue-50 to-blue-100", icon: "✨" },
    { title: "Brand Identity", tag: "Identity", color: "from-pink-50 to-pink-100", icon: "💎" },
    { title: "Print Media", tag: "Physical", color: "from-emerald-50 to-emerald-100", icon: "✒️" },
    { title: "Smart QR Assets", tag: "Innovation", color: "from-amber-50 to-amber-100", icon: "🛰️" }
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[110vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-32">
        <Hyperspeed className="opacity-20" />
        <AnimatedBlobs />
        
        <div className="relative z-10 text-center flex flex-col items-center max-w-6xl mx-auto">
          <ShimmerBadge className="mb-12">Pioneering Digital Aesthetics</ShimmerBadge>
          
          <div className="mb-10 w-full">
            <h1 className="text-5xl md:text-8xl lg:text-[8rem] font-bold text-slate-900 leading-[0.9] tracking-tighter">
              <SplitText text="Turning bold ideas into" />
              <br />
              <span className="relative inline-block pb-4 text-purple-900 serif-font italic">
                <SplitText text="legendary brands." delay={0.6} />
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.5, duration: 1, ease: "circOut" }}
                  className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0 origin-center"
                />
              </span>
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="text-lg md:text-xl text-slate-600 mb-14 max-w-xl leading-relaxed font-light"
          >
            A high-fidelity studio where <span className="text-indigo-700 font-semibold italic serif-font">strategy</span> meets 
            <span className="text-pink-600 font-semibold italic serif-font px-1">aesthetic precision</span>.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/contact">
              <ElegantButton variant="primary">Get Started</ElegantButton>
            </Link>
            <Link to="/services">
              <ElegantButton variant="secondary">View Services</ElegantButton>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator - Moved lower and adjusted opacity */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">Explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-slate-300 to-transparent" />
        </motion.div>
      </section>

      <InfiniteMarquee items={["Innovative", "Strategic", "Timeless", "Creative", "Modern", "Bespoke"]} speed={45} />

      {/* Mission & Vision with Improved Spacing */}
      <section className="py-24 px-10 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col gap-32">
           {/* Mission */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1 }}
             >
               <ShimmerBadge className="mb-10 w-fit uppercase">Mission</ShimmerBadge>
               <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-12">
                 Pioneering <span className="text-indigo-600 italic serif-font">excellence</span> <br /> through clean code.
               </h2>
               <p className="text-xl text-slate-500 font-light leading-relaxed mb-14 max-w-md">
                 We build digital ecosystems that don't just exist—they thrive. Translating complex business needs into seamless user experiences is our core DNA.
               </p>
               <div className="flex gap-16 items-center">
                  <div>
                    <div className="text-4xl font-bold text-slate-900 tracking-tight">99.9%</div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">Delivery Rate</div>
                  </div>
                  <div className="w-px h-10 bg-slate-200"></div>
                  <div>
                    <div className="text-4xl font-bold text-slate-900 tracking-tight">12+</div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">Global Awards</div>
                  </div>
               </div>
             </motion.div>

             <div className="relative group">
                <div className="absolute -inset-4 bg-indigo-100 rounded-[4rem] scale-95 group-hover:scale-100 transition-transform duration-700 -z-10 blur-2xl opacity-50"></div>
                <div className="relative aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/50">
                   <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" alt="Process" />
                </div>
             </div>
           </div>

           {/* Vision */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="order-2 lg:order-1 relative group">
                <div className="absolute -inset-4 bg-pink-100 rounded-[4rem] scale-95 group-hover:scale-100 transition-transform duration-700 -z-10 blur-2xl opacity-50"></div>
                <div className="relative aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/50">
                   <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" alt="Vision" />
                </div>
             </div>

             <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1 }}
               className="order-1 lg:order-2"
             >
               <ShimmerBadge className="mb-10 w-fit uppercase">Vision</ShimmerBadge>
               <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-12">
                 Defining the <span className="text-pink-600 italic serif-font">aesthetic</span> future.
               </h2>
               <p className="text-xl text-slate-500 font-light leading-relaxed mb-14 max-w-md">
                 We envision a world where beauty and utility are inseparable. Betalabz aims to be the gold standard for high-fidelity branding.
               </p>
               <Link to="/about" className="text-[11px] font-bold uppercase tracking-[0.4em] text-slate-900 hover:text-indigo-600 flex items-center gap-4 transition-all group">
                  About the Studio <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
               </Link>
             </motion.div>
           </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-50" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 relative flex flex-col items-center">
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-[10rem] md:text-[15rem] font-black text-slate-100/40 select-none -z-10 tracking-tighter">STUDIO</div>
            <ShimmerBadge className="mb-6">Expertise</ShimmerBadge>
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter">Crafted with <span className="text-indigo-600 italic serif-font">precision</span>.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {serviceItems.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
              >
                <SpotlightCard className="p-10 md:p-14 h-full group relative border-slate-200/60">
                  <div className="absolute top-8 right-10 text-7xl font-black text-slate-100/50 group-hover:text-indigo-100/40 transition-colors duration-500 select-none font-mono">0{i + 1}</div>
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl mb-10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm`}>
                      {s.icon}
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-5">{s.tag}</div>
                    <h3 className="text-3xl font-bold mb-6 tracking-tight text-slate-900 group-hover:text-indigo-700 transition-colors">{s.title}</h3>
                    <p className="text-slate-600 leading-relaxed font-light text-lg mb-10 max-w-sm">
                      Masterpiece-level execution combining timeless aesthetic beauty with cutting-edge technical excellence.
                    </p>
                    
                    <Link to="/services" className="group/link inline-flex items-center gap-4">
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-900 group-hover/link:text-indigo-600 transition-colors">
                        View Service
                      </div>
                      <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover/link:border-indigo-600 group-hover/link:bg-indigo-600 group-hover/link:text-white transition-all duration-300">
                        <span className="text-sm">→</span>
                      </div>
                    </Link>
                  </div>
                  
                  {/* Decorative corner */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-slate-50/50 rounded-br-[2.5rem] -z-10" />
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
