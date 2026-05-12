/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Star, 
  Truck, 
  RotateCcw, 
  CheckCircle, 
  ShieldCheck, 
  Zap, 
  Users, 
  Globe,
  Instagram,
  Twitter,
  Youtube,
  Send
} from 'lucide-react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  category: 'kickz' | 'box';
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  text: string;
  avatar: string;
}

// --- Constants ---
const PRODUCTS: Product[] = [
  { id: 1, name: 'Air Force 1 Custom', price: 175, rating: 5, category: 'kickz', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'Boxing Gloves Pro', price: 89, rating: 5, category: 'box', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Jordan Retro Pack', price: 220, rating: 4, category: 'kickz', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Speed Rope Elite', price: 45, rating: 5, category: 'box', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400' },
  { id: 5, name: 'Dunk Low Exclusive', price: 195, rating: 5, category: 'kickz', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'Hand Wraps Set', price: 25, rating: 4, category: 'box', image: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?auto=format&fit=crop&q=80&w=400' },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Marcus 'The Hammer' Reed", text: "Best gear in the business. My footwork improved and the glove quality is unmatched.", avatar: "https://i.pravatar.cc/150?u=marcus" },
  { id: 2, name: "Sarah K.", text: "Finally found a brand that bridges the gap between lifestyle and performance. Love the exclusive drops!", avatar: "https://i.pravatar.cc/150?u=sarah" },
  { id: 3, name: "Juice Jenkins", text: "The custom Kickz I got are straight fire. I get asked about them everywhere I go.", avatar: "https://i.pravatar.cc/150?u=juice" },
];

// --- Components ---

const Navbar = ({ cartCount, onShopClick }: { cartCount: number; onShopClick: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#shop' },
    { name: 'Collections', href: '#collections' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-black/95 py-3 border-b border-white/10 shadow-lg' : 'bg-transparent py-5 border-b border-white/5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter italic text-white uppercase">
            KICKZ <span className="text-brand-red">N</span> BOX
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-bold text-white/60 hover:text-brand-red transition-colors uppercase tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer group">
            <ShoppingBag className="w-5 h-5 text-white group-hover:text-brand-red transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-brand-red text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-1 ring-brand-black">
                {cartCount}
              </span>
            )}
          </div>
          <button 
            onClick={onShopClick}
            className="hidden md:block bg-brand-red hover:bg-brand-red-dark text-white px-8 py-2.5 text-xs font-bold uppercase tracking-tighter transition-all active:scale-95"
          >
            SHOP NOW
          </button>
          
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-brand-black flex flex-col p-8"
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setIsMenuOpen(false)} className="text-white">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-display text-white uppercase tracking-widest hover:text-brand-red"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-brand-red text-white w-full py-4 font-display text-xl rounded-sm mt-8">
                SHOP NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] md:h-screen w-full flex flex-col md:flex-row overflow-hidden bg-brand-black border-b border-white/10">
      {/* Hero Content (Left) */}
      <div className="w-full md:w-3/5 relative flex flex-col justify-center p-8 md:p-20 lg:p-32 z-10">
        <div className="absolute top-0 left-0 w-full h-full opacity-40 z-0 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-br from-brand-red/20 to-transparent" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <span className="text-brand-gold text-[10px] font-bold uppercase tracking-wide-st mb-6 block">
            Premium Athletic Gear
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-ultra uppercase mb-8 text-white">
            Where <span className="text-brand-red italic">Heat</span><br />
            Meets The Ring
          </h1>
          <p className="max-w-md text-sm text-gray-400 font-medium leading-relaxed mb-12">
            The collision of street-ready sneaker culture and elite boxing performance. 
            Engineered for those who move fast and strike harder.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#shop" className="border-2 border-brand-red px-10 py-5 text-[10px] font-black uppercase tracking-widest text-white hover:bg-brand-red transition-all">
              Shop Sneakers
            </a>
            <a href="#shop" className="bg-white text-black px-10 py-5 text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all">
              Shop Boxing Gear
            </a>
          </div>
        </motion.div>

        {/* Side Vertical Text */}
        <div className="absolute left-6 bottom-16 rotate-180 hidden md:block" style={{ writingMode: 'vertical-rl' }}>
          <p className="text-[9px] uppercase tracking-[0.4em] text-gray-600 font-bold">
            Est. 2024 &copy; Authentic Performance
          </p>
        </div>
      </div>

      {/* Featured Right Section (Product/Drop Concept) */}
      <div className="w-full md:w-2/5 border-l border-white/10 flex flex-col relative">
        <div className="h-1/2 border-b border-white/10 flex flex-col relative group cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-brand-black opacity-40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800" 
            className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
            alt="New Drop"
          />
          <div className="flex-1 p-10 relative z-20 flex flex-col justify-end text-white">
            <span className="text-brand-gold text-[10px] font-bold uppercase mb-3 block">New Drop</span>
            <h3 className="text-5xl font-black uppercase leading-none mb-2 tracking-tighter">Jordan Retro LE</h3>
            <p className="text-xs text-brand-red font-bold italic tracking-wider">Limited Edition Custom</p>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              className="mt-6 h-0.5 bg-white" 
            />
          </div>
          <div className="absolute top-1/4 right-[-40px] opacity-10 pointer-events-none">
            <p className="text-[12rem] font-black text-white italic tracking-ultra uppercase leading-none">HEAT</p>
          </div>
        </div>

        <div className="h-1/2 grid grid-cols-2 bg-brand-black">
          <div className="border-r border-white/10 p-8 flex flex-col justify-between hover:bg-white hover:text-black transition-all duration-300 cursor-pointer group">
            <div>
              <div className="text-[9px] font-bold uppercase text-gray-500 mb-2 tracking-widest group-hover:text-gray-400 transition-colors">Combat Series</div>
              <div className="font-black text-2xl uppercase leading-tight tracking-tighter">Pro Apex<br />Gloves</div>
            </div>
            <div className="flex justify-between items-end">
              <span className="font-bold text-sm">$145.00</span>
              <div className="text-brand-red text-2xl font-black">+</div>
            </div>
          </div>
          <div className="p-8 flex flex-col justify-between hover:bg-brand-red transition-all duration-300 cursor-pointer group">
            <div>
              <div className="text-[9px] font-bold uppercase text-white/50 mb-2 tracking-widest group-hover:text-white/70 transition-colors">Street Line</div>
              <div className="font-black text-2xl uppercase leading-tight tracking-tighter text-white">Dunk Low<br />Custom</div>
            </div>
            <div className="flex justify-between items-end text-white">
              <span className="font-bold text-sm">$185.00</span>
              <div className="text-white text-2xl font-black group-hover:scale-125 transition-transform">+</div>
            </div>
          </div>
        </div>

        {/* Floating Abstract Element */}
        <div className="absolute -bottom-16 -left-16 w-48 h-48 border-[1px] border-white/5 rounded-full z-0 flex items-center justify-center pointer-events-none">
          <div className="w-32 h-32 border-[1px] border-brand-red/10 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const items = [
    { text: "Free Shipping Over $75" },
    { text: "30-Day Elite Guarantee" },
    { text: "10K+ Happy Fighters" },
    { text: "Authenticity Verified" },
  ];

  return (
    <div className="bg-brand-black py-8 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 flex flex-wrap justify-around items-center gap-10">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <span className="text-white">0{i + 1}.</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeaturedCollections = () => {
  const collections = [
    { 
      title: "Fresh Kicks", 
      desc: "Latest seasonal drops from premium labels.",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
      tag: "STREET"
    },
    { 
      title: "Fight Ready", 
      desc: "High-performance gear for elite athletes.",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800",
      tag: "ELITE"
    },
    { 
      title: "Collab Drops", 
      desc: "Limited edition releases you won't find anywhere else.",
      image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800",
      tag: "EXCLUSIVE"
    }
  ];

  return (
    <section id="collections" className="py-24 bg-brand-black text-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <span className="text-brand-red text-[10px] font-bold uppercase tracking-wide-st mb-4 block">Curated Series</span>
          <h2 className="text-6xl md:text-8xl font-black italic tracking-ultra uppercase mb-6">Featured <span className="text-brand-red px-2">Collections</span></h2>
          <div className="w-24 h-1 bg-white mx-auto shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {collections.map((col, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative h-[600px] overflow-hidden cursor-pointer bg-brand-black"
            >
              <div className="absolute inset-0 bg-brand-black opacity-40 z-10" />
              <img 
                src={col.image} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                alt={col.title}
              />
              <div className="absolute inset-0 p-12 z-20 flex flex-col justify-end">
                <span className="text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-4 font-sans">{col.tag}</span>
                <h3 className="text-5xl font-black uppercase leading-none mb-4 tracking-tighter group-hover:text-brand-red transition-colors">{col.title}</h3>
                <p className="text-white/50 text-xs mb-8 max-w-xs font-sans tracking-wide">{col.desc}</p>
                <button className="self-start border-b-2 border-white px-2 py-1 text-[10px] font-black uppercase tracking-[0.3em] hover:border-brand-red hover:text-brand-red transition-all">
                  EXPLORE SERIES
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BestSellers = ({ onAddToCart }: { onAddToCart: () => void }) => {
  return (
    <section id="shop" className="py-24 bg-brand-black border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-brand-gold text-[10px] font-bold uppercase tracking-wide-st mb-4 block">Most Wanted</span>
            <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-ultra text-white leading-none">Best <br />Sellers</h2>
          </div>
          <p className="max-w-sm text-white/40 text-xs leading-relaxed font-medium uppercase tracking-widest px-2">
            The core staples that define our legacy. Tested on the concrete and refined in the ring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/10">
          {PRODUCTS.map((prod, i) => (
            <motion.div 
              key={prod.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`group bg-brand-black flex flex-col justify-between border-white/10 ${i % 3 !== 2 ? 'lg:border-r' : ''} ${i < 3 ? 'lg:border-b' : ''} hover:bg-white hover:text-brand-black transition-all duration-500 cursor-pointer`}
            >
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30 group-hover:text-black/30 transition-colors">0{i+1}</div>
                  <div className="text-brand-red text-[10px] font-bold italic tracking-tighter uppercase">Limited Drop</div>
                </div>
                <div className="h-64 mb-10 overflow-hidden bg-white/5 relative group-hover:bg-transparent transition-colors">
                  <img src={prod.image} className="w-full h-full object-cover mix-blend-luminosity grayscale group-hover:grayscale-0 group-hover:mix-blend-normal transition-all duration-700" alt={prod.name} />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2 leading-none">{prod.name}</h3>
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-2 h-2 ${j < prod.rating ? 'fill-current' : 'opacity-20'}`} />
                  ))}
                </div>
              </div>
              <div className="p-10 border-t border-white/10 group-hover:border-black/10 flex items-center justify-between transition-colors">
                <span className="text-2xl font-black italic tracking-tighter">${prod.price}</span>
                <button 
                  onClick={onAddToCart}
                  className="bg-brand-red text-white p-4 font-black text-xl hover:bg-brand-red-dark active:scale-90 transition-all"
                >
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    { 
      icon: <ShieldCheck className="w-8 h-8 text-brand-red" />, 
      title: "Authentic Products", 
      desc: "Every item is verified and sourced directly from premium partners. No fakes, ever." 
    },
    { 
      icon: <Zap className="w-8 h-8 text-brand-red" />, 
      title: "Fast Shipping", 
      desc: "We process orders in 24 hours. Get your gear when you need it most." 
    },
    { 
      icon: <CheckCircle className="w-8 h-8 text-brand-red" />, 
      title: "Expert Curation", 
      desc: "Selected by sneakerheads and pro fighters who understand quality." 
    },
    { 
      icon: <Globe className="w-8 h-8 text-brand-red" />, 
      title: "Community Driven", 
      desc: "More than a store. We support local gyms and combat sports culture." 
    },
  ];

  return (
    <section id="about" className="py-32 bg-brand-black text-white px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/3">
          <span className="text-brand-gold text-[10px] font-bold uppercase tracking-wide-st mb-6 block">Our Manifesto</span>
          <h2 className="text-7xl font-black uppercase tracking-ultra italic leading-none mb-8">Built For <br /><span className="text-brand-red">The Bold</span></h2>
          <p className="text-white/40 text-[10px] font-bold leading-relaxed uppercase tracking-[0.3em] mb-4">Establishing a new standard</p>
          <p className="text-white/40 text-xs font-medium leading-relaxed uppercase tracking-widest">
            We don't follow trends. We set the pace. Kickz N Box is the bridge between aesthetic mastery and absolute performance.
          </p>
        </div>
        
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-black p-12 hover:bg-white/5 transition-colors group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">{f.icon}</div>
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 italic">{f.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed tracking-wider font-medium uppercase">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-32 bg-brand-black border-t border-white/10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-brand-gold text-[10px] font-bold uppercase tracking-wide-st mb-4 block">The Front Line</span>
          <h2 className="text-6xl md:text-8xl font-black italic tracking-ultra uppercase text-white">Hear From <br />The Pros</h2>
          <div className="w-24 h-1 bg-brand-red mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-12 border-white/10 ${i !== TESTIMONIALS.length - 1 ? 'md:border-r' : ''} relative overflow-hidden group hover:bg-white/5 transition-colors`}
            >
              <div className="flex gap-1 mb-8 opacity-20 group-hover:opacity-100 transition-opacity">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 text-brand-gold fill-brand-gold" />)}
              </div>
              <p className="text-white font-sans italic text-sm leading-relaxed mb-10 relative z-10">"{t.text}"</p>
              <div className="flex items-center gap-4 relative z-10">
                <img src={t.avatar} className="w-10 h-10 rounded-full grayscale border border-white/20" alt={t.name} />
                <span className="font-black text-xs uppercase tracking-widest text-white/70 group-hover:text-white">{t.name}</span>
              </div>
              <div className="absolute top-4 right-10 text-8xl font-black text-white/5 italic pointer-events-none group-hover:text-brand-red/5 transition-colors tracking-tighter">0{i+1}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="bg-brand-red py-32 px-6 relative overflow-hidden border-t border-white/10">
      {/* Decorative text */}
      <motion.div 
        animate={{ x: [0, -500] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-full h-full opacity-5 font-black text-[30vw] pointer-events-none whitespace-nowrap leading-none select-none tracking-ultra italic text-white flex items-center"
      >
        EXCLUSIVE DROPS EXCLUSIVE DROPS
      </motion.div>

      <div className="max-w-5xl mx-auto relative z-10 text-center text-white">
        <span className="text-[10px] font-bold uppercase tracking-wide-st mb-6 block">Join the movement</span>
        <h2 className="text-6xl md:text-9xl font-black italic tracking-ultra mb-8 uppercase leading-none">Get Early <br />Access To Drops</h2>
        <p className="text-white/80 text-xs md:text-sm mb-12 font-medium uppercase tracking-[0.2em] max-w-lg mx-auto">Join 10,000+ sneakerheads and fighters. No spam. Ever.</p>
        
        <form className="flex flex-col sm:flex-row gap-0 max-w-2xl mx-auto bg-brand-black shadow-3xl p-1 border border-white/10">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 px-8 py-5 bg-transparent outline-hidden font-sans uppercase tracking-widest text-xs text-white placeholder:text-white/30"
            required
          />
          <button 
            type="submit" 
            className="bg-brand-red hover:bg-[#ff0010] text-white px-12 py-5 text-lg font-black italic tracking-tighter transition-all flex items-center justify-center gap-2 group"
          >
            SUBSCRIBE <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  const columns = [
    { title: "Shop", links: ["All Products", "Sneakers", "Boxing Gear", "Accessories", "Gift Cards"] },
    { title: "Company", links: ["About Us", "Our Story", "Gym Partners", "Affiliates", "Careers"] },
    { title: "Support", links: ["Order Tracking", "Returns & Exchanges", "Size Guide", "FAQS", "Contact Us"] },
  ];

  return (
    <footer id="contact" className="bg-brand-black text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          <div className="lg:col-span-2">
            <span className="font-black text-4xl tracking-ultra italic mb-6 block">
              KICKZ <span className="text-brand-red">N</span> BOX
            </span>
            <p className="text-white/40 text-[10px] font-bold leading-relaxed uppercase tracking-[0.2em] max-w-sm mb-10">
              We are the intersection of urban footwear and elite combat performance. Our mission is to keep you fresh on the streets and fierce in the ring.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-4 rounded-sm hover:bg-brand-red transition-all group">
                <Instagram className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="bg-white/5 p-4 rounded-sm hover:bg-brand-red transition-all group">
                <Twitter className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="bg-white/5 p-4 rounded-sm hover:bg-brand-red transition-all group">
                <Youtube className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="bg-white/5 p-4 rounded-sm hover:bg-brand-red transition-all group">
                <Send className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {columns.map((col, i) => (
            <div key={i}>
              <h4 className="font-black text-xs mb-8 tracking-[0.3em] uppercase text-white/40">{col.title}</h4>
              <ul className="flex flex-col gap-5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[10px] font-bold text-white/50 hover:text-brand-red transition-colors uppercase tracking-widest">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col sm:flex-row justify-between items-center gap-6 text-[9px] text-white/20 font-bold uppercase tracking-[0.4em]">
          <p>© {new Date().getFullYear()} KICKZ N BOX. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const scrollToShop = () => {
    const shopSection = document.getElementById('shop');
    shopSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans bg-brand-black min-h-screen selection:bg-brand-red selection:text-white">
      <Navbar cartCount={cartCount} onShopClick={scrollToShop} />
      
      <main>
        <Hero />
        <TrustBar />
        <FeaturedCollections />
        <BestSellers onAddToCart={handleAddToCart} />
        <WhyChooseUs />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
