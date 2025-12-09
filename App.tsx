import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { TextReveal } from './components/TextReveal';
import { ParallaxCard } from './components/ParallaxCard';
import { DailyVerseAI } from './components/DailyVerseAI';
import { ArrowRight, BookOpen, Heart, Users, Mail } from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-eternal-navy text-eternal-white min-h-screen selection:bg-eternal-red selection:text-white">
      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-eternal-red origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute w-[800px] h-[800px] bg-eternal-blue/20 rounded-full blur-3xl -top-[200px] -left-[200px] animate-pulse"></div>
            <div className="absolute w-[600px] h-[600px] bg-eternal-red/10 rounded-full blur-3xl top-[40%] -right-[100px]"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="block font-sans text-eternal-red font-bold tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
              Faith • Community • Purpose
            </span>
          </motion.div>
          
          <div className="mb-8">
             <TextReveal 
               text="The Eternal View Hub" 
               className="font-display font-bold text-5xl md:text-7xl lg:text-9xl text-white justify-center leading-tight drop-shadow-2xl" 
             />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-lg md:text-2xl text-gray-300 font-serif italic max-w-2xl mx-auto mb-12"
          >
            "Set your minds on things above, not on earthly things."
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1.2 }}
             className="flex flex-col md:flex-row gap-6 justify-center"
          >
             <button className="group relative px-8 py-4 bg-eternal-red rounded-full overflow-hidden shadow-xl shadow-eternal-red/20 transition-transform hover:scale-105 active:scale-95">
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]"></div>
               <span className="relative font-bold text-white flex items-center gap-2">
                 Join the Community <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
               </span>
             </button>
             <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition-colors font-semibold text-white">
               Watch Latest Sermon
             </button>
          </motion.div>
        </div>
      </section>

      {/* Features Parallax Grid */}
      <section id="beliefs" className="py-32 bg-eternal-navy relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="h-[400px]">
              <ParallaxCard className="bg-gradient-to-b from-[#0f2b4d] to-[#020b1c] border border-white/5">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                    <BookOpen className="text-eternal-gold w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">Daily Truth</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Dive deep into scripture with curated devotionals and theological insights designed to strengthen your walk.
                  </p>
                </div>
              </ParallaxCard>
            </div>

            {/* Card 2 - Elevated */}
            <div className="h-[400px] md:-mt-16">
              <ParallaxCard className="bg-gradient-to-b from-[#6b0f1a] to-[#3a040b] border border-white/5 shadow-2xl shadow-eternal-red/20">
                 <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                    <Heart className="text-white w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">Compassion</h3>
                  <p className="text-gray-200 leading-relaxed">
                    Connect with outreach programs and charitable initiatives that bring light to the darkest corners of our world.
                  </p>
                </div>
              </ParallaxCard>
            </div>

            {/* Card 3 */}
            <div className="h-[400px]">
               <ParallaxCard className="bg-gradient-to-b from-[#0f2b4d] to-[#020b1c] border border-white/5">
                 <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                    <Users className="text-eternal-gold w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">Fellowship</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Join a global network of believers. Share your testimony, find prayer partners, and grow together.
                  </p>
                </div>
              </ParallaxCard>
            </div>
          </div>
        </div>
      </section>

      {/* AI Section */}
      <DailyVerseAI />

      {/* Newsletter Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-eternal-red transform -skew-y-3 origin-top-left scale-110"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto bg-eternal-navy rounded-[3rem] p-8 md:p-16 shadow-2xl border border-white/10">
           <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="flex-1 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                   <Mail className="w-4 h-4 text-eternal-red" />
                   <span className="text-xs font-bold tracking-widest uppercase">Newsletter</span>
                </div>
                <h2 className="text-4xl font-display font-bold">The Eternal Weekly</h2>
                <p className="text-gray-400">Join 10,000+ believers receiving weekly devotionals, event updates, and exclusive resources directly to their inbox.</p>
             </div>
             
             <div className="flex-1 w-full">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <input 
                      type="email" 
                      placeholder="your@email.com" 
                      className="w-full bg-eternal-blue/30 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-eternal-red transition-all"
                    />
                  </div>
                  <button className="w-full bg-white text-eternal-navy font-bold text-lg rounded-2xl px-6 py-4 hover:bg-gray-100 transition-colors shadow-lg shadow-white/10">
                    Subscribe Free
                  </button>
                  <p className="text-xs text-gray-500 text-center">No spam. Unsubscribe at any time.</p>
                </form>
             </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#010409] pt-24 pb-12 px-6 border-t border-white/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h3 className="font-display font-bold text-3xl mb-6">ETERNAL VIEW</h3>
              <p className="text-gray-500 max-w-sm mb-8">
                A digital sanctuary for the modern believer, bridging ancient wisdom with contemporary design to inspire a life of purpose.
              </p>
              <div className="flex space-x-4">
                {/* Social placeholders */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-white/5 hover:bg-eternal-red hover:text-white flex items-center justify-center transition-colors cursor-pointer text-gray-400">
                    <div className="w-4 h-4 bg-current rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6">Explore</h4>
              <ul className="space-y-4 text-gray-500">
                {['About Us', 'Sermons', 'Events', 'Blog', 'Giving'].map(item => (
                   <li key={item}><a href="#" className="hover:text-eternal-red transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">Legal</h4>
              <ul className="space-y-4 text-gray-500">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
                   <li key={item}><a href="#" className="hover:text-eternal-red transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p>&copy; 2024 The Eternal View Hub. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Designed with Grace & Code.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}