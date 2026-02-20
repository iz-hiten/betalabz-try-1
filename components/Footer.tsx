
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-bold mb-6">betalabz</h2>
          <p className="text-slate-500 max-w-sm text-lg leading-relaxed">
            Elevating brands through high-fidelity digital experiences and thoughtful design.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-slate-900 mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-600">
            <li><a href="#/about" className="hover:text-pink-500 transition-colors">About Us</a></li>
            <li><a href="#/services" className="hover:text-blue-500 transition-colors">Services</a></li>
            <li><a href="#/portfolio" className="hover:text-emerald-500 transition-colors">Portfolio</a></li>
            <li><a href="#/contact" className="hover:text-indigo-500 transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-6">Connect</h4>
          <div className="flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center cursor-pointer border border-slate-100"
              >
                <div className="w-5 h-5 bg-slate-400 rounded-sm"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
        <p>© 2024 Betalabz Studio. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
