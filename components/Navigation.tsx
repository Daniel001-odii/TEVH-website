import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cross } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Beliefs', href: '#beliefs' },
    { name: 'Community', href: '#community' },
    { name: 'Inspiration', href: '#inspiration' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-4 backdrop-blur-xl bg-eternal-navy/80 border-b border-eternal-blue/30' : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-tr from-eternal-red to-eternal-redLight p-2 rounded-xl shadow-lg shadow-eternal-red/30">
              <Cross className="text-white w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl md:text-2xl text-white tracking-wider">
              ETERNAL VIEW
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white font-sans text-sm tracking-wide transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-eternal-red transition-all group-hover:w-full rounded-full" />
              </a>
            ))}
            <button className="bg-white text-eternal-navy px-6 py-2 rounded-full font-semibold text-sm hover:bg-gray-200 transition-colors shadow-lg shadow-white/10">
              Join Us
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-eternal-navy/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-serif text-white hover:text-eternal-red transition-colors"
              >
                {link.name}
              </a>
            ))}
             <button className="bg-eternal-red text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-eternal-redLight transition-colors shadow-lg shadow-eternal-red/20">
              Join Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
