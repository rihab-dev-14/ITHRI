import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Instagram, MessageCircle, Globe, Menu, X, ChevronRight, Rocket, Users, Lightbulb, Trophy, Sparkles } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-space-dark/60 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(123,92,255,0.5)]">
            <Rocket className="text-white" size={20} />
          </div>
          <span className="text-xl font-orbitron font-bold tracking-tighter text-white">
            ITHRI <span className="text-primary">Space</span>
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {['Home', 'About', 'Mission Steps', 'Team Registration', 'Chat'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-text-soft/70 hover:text-primary transition-all duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="hidden md:flex items-center gap-4">
          <motion.a 
            href="https://www.instagram.com/ithri.astronomy.club" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="p-2.5 glass rounded-xl hover:bg-primary/20 transition-all duration-300 text-text-soft"
          >
            <Instagram size={18} />
          </motion.a>
          <motion.a 
            href="https://chat.whatsapp.com/Lh6P8zuMQV5BBKCXMTIyaG?mode=ac_t" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="p-2.5 glass rounded-xl hover:bg-primary/20 transition-all duration-300 text-text-soft"
          >
            <MessageCircle size={18} />
          </motion.a>
          <motion.a 
            href="https://ithri-astronomy-club.netlify.app/" 
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            className="p-2.5 glass rounded-xl hover:bg-primary/20 transition-all duration-300 text-text-soft"
          >
            <Globe size={18} />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-text-soft" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-space-mid/95 backdrop-blur-2xl border-b border-white/5 px-6 py-10 flex flex-col gap-8"
          >
            {['Home', 'About', 'Mission Steps', 'Team Registration', 'Chat'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-xl font-display font-medium text-text-soft"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="flex gap-6 pt-6 border-t border-white/5">
              <a href="https://www.instagram.com/ithri.astronomy.club" target="_blank" rel="noopener noreferrer">
                <Instagram className="text-text-soft" />
              </a>
              <a href="https://chat.whatsapp.com/Lh6P8zuMQV5BBKCXMTIyaG?mode=ac_t" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="text-text-soft" />
              </a>
              <a href="https://ithri-astronomy-club.netlify.app/" target="_blank" rel="noopener noreferrer">
                <Globe className="text-text-soft" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {[...Array(80)].map((_, i) => (
          <div 
            key={i} 
            className="star" 
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`, 
              width: `${Math.random() * 2 + 1}px`, 
              height: `${Math.random() * 2 + 1}px`,
              '--duration': `${2 + Math.random() * 5}s` 
            } as any} 
          />
        ))}
        <div className="nebula bg-primary/30 top-1/4 -left-1/4" />
        <div className="nebula bg-accent/20 bottom-1/4 -right-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 glass rounded-full text-[10px] font-bold tracking-[0.2em] text-accent uppercase border border-primary/30"
          >
            <Sparkles size={12} className="animate-pulse" />
            Next Generation Space Program
          </motion.div>
          
          <h1 className="text-6xl md:text-9xl font-display font-bold mb-8 leading-[0.9] tracking-tighter">
            ITHRI Ramadan <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Space Mission 🚀🌙
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-text-soft/60 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Join the ITHRI Ramadan Space Mission and explore the intersection of faith, science, and space exploration during Ramadan.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              href="https://form.typeform.com/to/QV0dN0vU"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary w-full sm:w-auto text-lg px-10 py-4 text-center"
            >
              Join the Mission
            </motion.a>
            <motion.a 
              href="#mission-steps"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary w-full sm:w-auto text-lg px-10 py-4 text-center"
            >
              Learn More
            </motion.a>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              x: [0, 20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] left-[10%] w-32 md:w-48 opacity-40 blur-[2px]"
          >
            <img src="https://picsum.photos/seed/planet1/300/300" alt="Planet" className="rounded-full" referrerPolicy="no-referrer" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, 40, 0],
              x: [0, -30, 0],
              rotate: [0, -15, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[15%] right-[10%] w-40 md:w-64 opacity-30 blur-[1px]"
          >
            <img src="https://picsum.photos/seed/planet2/400/400" alt="Planet" className="rounded-full" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const MoonMission = () => {
  const [activeMarker, setActiveMarker] = useState<number | null>(null);
  
  const markers = [
    { id: 1, top: '30%', left: '40%', label: 'Mission 1: Lunar Base' },
    { id: 2, top: '55%', left: '65%', label: 'Mission 2: Crater Exploration' },
    { id: 3, top: '70%', left: '35%', label: 'Mission 3: Resource Mining' },
    { id: 4, top: '45%', left: '20%', label: 'Mission 4: Satellite Relay' },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 glass rounded-full text-[10px] font-bold tracking-widest text-primary uppercase">
              Strategic Location
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              Mission Base: <br />
              <span className="text-primary">The Moon</span>
            </h2>
            <div className="glass-card border-primary/20 bg-primary/5">
              <p className="text-xl text-text-soft/80 leading-relaxed font-light">
                Participants will design a creative space mission exploring a new planet while solving scientific and creative challenges. The Moon serves as our gateway to the deeper cosmos.
              </p>
            </div>
            <motion.a 
              href="https://form.typeform.com/to/QV0dN0vU"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 10 }}
              className="flex items-center gap-3 text-white font-bold group"
            >
              <span className="btn-primary p-4 rounded-full">
                <ChevronRight size={24} />
              </span>
              <span className="text-xl group-hover:text-primary transition-colors">Start the Mission</span>
            </motion.a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-2xl mx-auto"
          >
            {/* 3D-like Moon Visualization */}
            <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="relative z-10 w-full h-full rounded-full overflow-hidden moon-glow border border-white/10"
            >
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLTqO81Xi8ar3Ym7gLUKNw9xGoQxrcQQDKNTZdNHFDF0sdsIYL3hh6q-jPnP2xlWMzgFg2KD69HQWc1EpyvlHHxinXRDZDySnQyklUZg&s=10" 
                alt="Moon Surface" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Interactive Markers */}
            {markers.map((marker) => (
              <div 
                key={marker.id}
                className="mission-marker group z-20"
                style={{ top: marker.top, left: marker.left }}
                onMouseEnter={() => setActiveMarker(marker.id)}
                onMouseLeave={() => setActiveMarker(null)}
              >
                <AnimatePresence>
                  {activeMarker === marker.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: -40, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap glass px-4 py-2 rounded-lg text-xs font-bold text-white border-primary/50"
                    >
                      {marker.label}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Steps = () => {
  const steps = [
    { icon: <Users size={32} />, title: 'Team Registration', desc: 'Register your team and begin your mission.' },
    { icon: <Rocket size={32} />, title: 'Define the Mission', desc: 'Choose a planet, create a mission name, and design a logo.' },
    { icon: <Lightbulb size={32} />, title: 'Prototype & Submission', desc: 'Create a prototype, presentation, video, or documentation.' },
    { icon: <Trophy size={32} />, title: 'Judging & Awards', desc: 'Judges evaluate creativity, science, and storytelling.' },
  ];

  return (
    <section id="mission-steps" className="py-32 bg-space-mid/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">How the Mission Works</h2>
          <p className="text-text-soft/50 max-w-2xl mx-auto font-light">A structured path from registration to cosmic victory.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-primary/20 transition-all duration-500" />
              
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg">
                {step.icon}
              </div>
              
              <div className="text-[10px] font-bold text-primary/60 mb-2 uppercase tracking-[0.2em]">Phase 0{i + 1}</div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{step.title}</h3>
              <p className="text-text-soft/50 text-sm leading-relaxed font-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const MissionCards = () => {
  const cards = [
    { icon: '🌌', title: 'Space Exploration', desc: 'Learn about astronomy and space science.' },
    { icon: '🚀', title: 'Creative Innovation', desc: 'Design a unique mission concept.' },
    { icon: '🏆', title: 'Win the Mission', desc: 'Present your mission to judges and win prizes.' },
  ];

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card border-white/5 hover:border-primary/30 transition-all duration-500 group"
            >
              <div className="text-5xl mb-8 group-hover:scale-125 transition-transform duration-500">{card.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
              <p className="text-text-soft/60 font-light">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TeamRegistration = () => {
  return (
    <section id="team-registration" className="py-32 relative">
      <div className="absolute inset-0 bg-primary/5 blur-[150px] rounded-full -z-10" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card border-primary/30 bg-primary/5 p-12 flex flex-col items-center text-center group"
          >
            <div className="w-20 h-20 glass rounded-full flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
              <Users size={32} className="text-primary group-hover:text-white" />
            </div>
            <h3 className="text-3xl font-bold mb-4">I Already Have a Team</h3>
            <p className="text-text-soft/60 mb-10 max-w-sm font-light">Ready to launch? Register your crew and mission details now.</p>
            <a 
              href="https://form.typeform.com/to/QV0dN0vU" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary w-full py-5 text-lg text-center"
            >
              Register Team
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card border-accent/30 bg-accent/5 p-12 flex flex-col items-center text-center group"
          >
            <div className="w-20 h-20 glass rounded-full flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-500">
              <MessageCircle size={32} className="text-accent group-hover:text-white" />
            </div>
            <h3 className="text-3xl font-bold mb-4">I Need a Team</h3>
            <p className="text-text-soft/60 mb-10 max-w-sm font-light">Looking for fellow explorers? Join our community to find your mission partners.</p>
            <a 
              href="https://chat.whatsapp.com/Lh6P8zuMQV5BBKCXMTIyaG?mode=ac_t" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary w-full py-5 text-lg border-accent/20 hover:border-accent/50 text-center"
            >
              Find Teammates
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-24 border-t border-white/5 relative overflow-hidden bg-space-dark">
      <div className="absolute inset-0 z-0 opacity-20">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="star" 
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`, 
              width: '1px', 
              height: '1px',
              '--duration': `${3 + Math.random() * 6}s` 
            } as any} 
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-16 items-center">
          <div className="text-center md:text-left space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Rocket size={16} className="text-white" />
              </div>
              <span className="text-xl font-orbitron font-bold text-white">
                ITHRI <span className="text-primary">Space</span>
              </span>
            </div>
            <p className="text-text-soft/30 text-xs tracking-widest uppercase">© 2026 ITHRI Club</p>
          </div>

          <div className="flex justify-center gap-8">
            <a href="https://www.instagram.com/ithri.astronomy.club" target="_blank" rel="noopener noreferrer" className="text-text-soft/40 hover:text-primary transition-all duration-300 hover:scale-125">
              <Instagram size={24} />
            </a>
            <a href="https://chat.whatsapp.com/Lh6P8zuMQV5BBKCXMTIyaG?mode=ac_t" target="_blank" rel="noopener noreferrer" className="text-text-soft/40 hover:text-primary transition-all duration-300 hover:scale-125">
              <MessageCircle size={24} />
            </a>
            <a href="https://ithri-astronomy-club.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-text-soft/40 hover:text-primary transition-all duration-300 hover:scale-125">
              <Globe size={24} />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-text-soft/40 text-sm font-light">
              Made for the <br />
              <span className="text-text-soft/80 font-medium">ITHRI Ramadan Space Mission</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
