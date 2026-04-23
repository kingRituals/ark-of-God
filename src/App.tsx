/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ship, Mail, Instagram, Facebook, MapPin, Calendar, Clock } from 'lucide-react';

const ArkLogo = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 200 200" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    referrerPolicy="no-referrer"
  >
    {/* Ark Outline - Black */}
    <path 
      d="M40 80C40 80 60 40 100 40C140 40 160 80 160 80L170 110C170 110 140 140 100 140C60 140 30 110 30 110L40 80Z" 
      stroke="black" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    <path 
      d="M80 40V25H120V40" 
      stroke="black" 
      strokeWidth="4" 
      strokeLinecap="round" 
    />
    
    {/* Red Accent Line */}
    <path 
      d="M35 100C35 100 50 145 100 155C150 165 175 145 175 145" 
      stroke="#E11D48" 
      strokeWidth="3" 
      strokeLinecap="round" 
    />

    {/* Three Center Waves */}
    <path d="M80 90C100 85 120 85 140 90" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" />
    <path d="M85 105C100 100 115 100 130 105" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
    <path d="M90 120C100 115 110 115 120 120" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export default function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Set target date to 30 days from now for "Coming Soon"
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 45); // Launching in 45 days

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });

      if (distance < 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-church-gold/5 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-church-gold/10 rounded-full blur-3xl -ml-32 -mb-32" />

      {/* Navigation / Header */}
      <header className="relative z-10 px-6 py-8 md:px-12 flex justify-between items-center border-b border-church-deep/5">
        <div className="flex items-center gap-3">
          <div className="relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center bg-white rounded-xl shadow-sm border border-church-deep/5 overflow-hidden p-1">
            <motion.div
              initial={{ rotate: -5 }}
              animate={{ rotate: 5 }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", repeatType: "mirror" }}
              className="w-full h-full"
            >
              <ArkLogo className="w-full h-full" />
            </motion.div>
          </div>
          <span className="font-serif text-lg font-semibold tracking-tight uppercase">The Ark of God</span>
        </div>
        
        <div className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-widest text-church-deep/60">
           <a href="#" className="hover:text-church-gold transition-colors">Our Vision</a>
           <a href="#" className="hover:text-church-gold transition-colors">Connect</a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow relative z-10 container mx-auto px-6 py-12 md:py-24 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="inline-block px-4 py-1.5 bg-church-gold/10 text-church-gold rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6">
            Something Great is Anchoring Here
          </span>
          <h1 className="font-serif text-5xl md:text-8xl font-bold leading-[1.05] tracking-tight mb-8">
            The Ark of God <br />
            <span className="text-church-gold">Christian Worship Centre</span>
          </h1>
          
          {/* Countdown Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16 max-w-2xl mx-auto">
            <AnimatePresence mode="popLayout">
              {countdownItems.map((item) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/50 backdrop-blur-sm border border-church-deep/5 rounded-2xl p-6 md:p-8 flex flex-col items-center shadow-sm"
                >
                  <span className="text-4xl md:text-5xl font-serif font-bold text-church-deep mb-1">
                    {item.value.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-church-deep/40">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Slogan / Declaration Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative px-8 md:px-16 py-16 bg-church-deep text-church-paper rounded-[2rem] md:rounded-[4rem] shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-church-gold/10 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute left-10 top-10 w-24 h-24 border border-church-gold/20 rounded-full border-dashed"
            />

            <h2 className="font-serif text-2xl md:text-4xl font-medium italic mb-8 relative z-10 leading-relaxed">
              "I love the Ark of God Christian Worship Center, I love Jesus, I love my pastor, I actually love my pastor, I started well, I will finish well. I have great grace to do greater works and greater works I will do, because working faith is working in me."
            </h2>
            
            <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-light opacity-50 relative z-10">
              — Our Heartbeat & Declaration
            </p>
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <section className="mt-20 w-full max-w-md">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-60">Join the Awakening</h3>
          <div className="flex flex-col md:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-grow bg-white border border-church-deep/10 rounded-2xl px-6 py-4 outline-none focus:border-church-gold transition-colors shadow-sm"
            />
            <button className="bg-church-deep text-church-paper px-8 py-4 rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-church-gold transition-all shadow-lg active:scale-95">
              Notify Me
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-church-deep/5 bg-white/30 backdrop-blur-md">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Operational Base Under Construction</span>
            </div>
            <p className="text-xs opacity-40">© 2026 The Ark of God Christian Worship Centre. All Rights Reserved.</p>
          </div>
          
          <div className="flex gap-6">
            {[Instagram, Facebook, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 flex items-center justify-center border border-church-deep/10 rounded-full hover:bg-church-deep hover:text-white transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest opacity-60">
             <div className="flex items-center gap-1.5">
               <MapPin size={12} className="text-church-gold" />
               <span>Coming to a City Near You</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
