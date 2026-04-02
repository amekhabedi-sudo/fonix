/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  Zap, 
  Menu, 
  X, 
  ArrowRight, 
  Instagram, 
  Twitter, 
  ChevronRight, 
  ChevronLeft,
  Flame,
  Globe,
  Cpu,
  User,
  Heart,
  Send,
  Terminal
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  isSoldOut?: boolean;
}

interface Comment {
  id: number;
  user: string;
  text: string;
  timestamp: string;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  { id: 1, name: "CYBER-STATIC HOODIE", price: "$88", image: "https://picsum.photos/seed/cyber1/800/1000", category: "Cybercore" },
  { id: 2, name: "GLITCH CARGO PANTS", price: "$124", image: "https://picsum.photos/seed/grunge1/800/1000", category: "Grunge" },
  { id: 3, name: "NEON REBEL TEE", price: "$45", image: "https://picsum.photos/seed/rebel1/800/1000", category: "Cybercore" },
  { id: 4, name: "TECH-VORTEX JACKET", price: "$210", image: "https://picsum.photos/seed/tech1/800/1000", category: "Techwear" },
  { id: 5, name: "CHROME FLAME BEANIE", price: "$32", image: "https://picsum.photos/seed/flame1/800/1000", category: "Accessories" },
];

const CATEGORIES = [
  { name: "New Drop", path: "/shop/new-drop" },
  { name: "Best Sellers", path: "/shop/best-sellers" },
  { name: "Cybercore", path: "/shop/cybercore" },
  { name: "Grunge Fits", path: "/shop/grunge-fits" },
  { name: "Accessories", path: "/shop/accessories" }
];

const MOCK_COMMENTS: Comment[] = [
  { id: 1, user: "CYBER_GHOST", text: "Drop 04 was insane", timestamp: "2m ago" },
  { id: 2, user: "NEON_REBEL", text: "Waiting for the chrome vest restock", timestamp: "15m ago" },
  { id: 3, user: "STATIC_VOID", text: "fonix forever", timestamp: "1h ago" },
  { id: 4, user: "GLITCH_CORE", text: "The cargo pants fit is perfect", timestamp: "3h ago" },
];

// --- Components ---

const GlitchTransition = ({ isVisible }: { isVisible: boolean }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="glitch-overlay"
      >
        <div className="absolute inset-0 bg-brand-black flex items-center justify-center">
          <div className="text-8xl font-display font-black tracking-tighter animate-glitch chrome-gradient">
            FONIX
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEnterStore = () => {
    setIsGlitching(true);
    setTimeout(() => {
      navigate("/shop");
      setIsGlitching(false);
    }, 800);
  };

  const navLinks = [
    { name: "Shop", path: "/shop" },
    { name: "Drops", path: "/drops" },
    { name: "Lookbook", path: "/lookbook" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <GlitchTransition isVisible={isGlitching} />
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled ? "bg-brand-black/90 backdrop-blur-md py-3 border-b border-white/10" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-3xl font-display font-black tracking-tighter chrome-gradient hover:animate-glitch">
              FONIX
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-tech uppercase tracking-widest opacity-70">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`hover:text-neon-pink transition-colors ${location.pathname.startsWith(link.path) ? "text-neon-pink opacity-100" : ""}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={handleEnterStore}
              className="hidden md:block px-6 py-2 border border-neon-pink text-neon-pink font-tech uppercase text-xs tracking-[0.2em] hover:bg-neon-pink hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,46,147,0.3)]"
            >
              Enter Store
            </button>
            <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed inset-0 bg-brand-purple z-[110] flex flex-col p-8"
            >
              <div className="flex justify-end">
                <button onClick={() => setMobileMenuOpen(false)}><X className="w-8 h-8" /></button>
              </div>
              <div className="flex flex-col gap-8 mt-12 text-4xl font-display uppercase italic">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const QuickAddButton = () => (
  <button className="chrome-pill px-8 py-3 font-display font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-2">
    Quick Add
  </button>
);

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="relative group"
  >
    <div className="aspect-[3/4] overflow-hidden bg-zinc-900 relative">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <QuickAddButton />
      </div>
      {product.isSoldOut && (
        <div className="absolute top-4 right-4 bg-brand-black/80 px-3 py-1 border border-neon-pink">
          <span className="animate-sold-out font-tech text-[10px] uppercase tracking-widest">SOLD OUT</span>
        </div>
      )}
    </div>
    <div className="mt-4 flex justify-between items-start">
      <div>
        <span className="text-[10px] font-tech text-white/40 uppercase tracking-widest">{product.category}</span>
        <h4 className="text-sm font-display font-bold uppercase tracking-tight mt-1">{product.name}</h4>
      </div>
      <span className="font-mono acid-glow text-sm">{product.price}</span>
    </div>
  </motion.div>
);

const IdentityModal = ({ isOpen, onClose, content }: { isOpen: boolean, onClose: () => void, content: any }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-brand-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 md:p-12 relative"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white">
          <X className="w-8 h-8" />
        </button>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <span className="text-neon-pink font-tech text-xs tracking-[0.5em] uppercase">Identity // {content.title}</span>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase italic tracking-tighter leading-none">
              {content.title}
            </h2>
            <p className="text-white/60 font-sans leading-relaxed text-lg">
              {content.desc}
            </p>
            <div className="pt-8 border-t border-white/10">
              <h4 className="font-tech text-xs uppercase tracking-widest mb-4 opacity-40">Featured Elements</h4>
              <ul className="space-y-2">
                {content.elements?.map((el: string, i: number) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-tech">
                    <div className="w-1.5 h-1.5 bg-acid-green" />
                    {el}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className={content.layout === 'grid' ? "grid grid-cols-2 gap-4" : "space-y-4"}>
            {content.visuals?.map((src: string, i: number) => (
              <div key={i} className={`relative overflow-hidden bg-zinc-900 ${content.visualStyle}`}>
                <img src={src} alt="Visual" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                {content.overlay && <div className={content.overlay} />}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CommunitySection = () => {
  const [comment, setComment] = useState("");
  
  return (
    <section className="py-24 bg-deep-purple relative">
      <div className="scanlines opacity-30" />
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="decrypted-terminal p-8 md:p-12 border-acid-green/20">
          <div className="flex items-center gap-4 mb-8">
            <Terminal className="text-acid-green w-8 h-8" />
            <h2 className="pixel-neon-green text-2xl md:text-4xl animate-flicker">
              THE REBELLION STARTS HERE. JOIN THE STATIC.
            </h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="font-tech text-[10px] uppercase tracking-[0.4em] opacity-50">LEAVE A TRACE</label>
              <div className="relative">
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-brand-black/50 border border-acid-green/30 p-4 font-mono text-sm focus:outline-none focus:border-neon-pink transition-all min-h-[120px] resize-none"
                  placeholder="_"
                />
                <div className="absolute bottom-4 right-4 animate-pulse w-2 h-5 bg-acid-green" />
              </div>
            </div>

            <button className="w-full py-4 bg-transparent border border-neon-pink text-neon-pink font-display font-bold uppercase tracking-[0.3em] hover:bg-neon-pink hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,46,147,0.2)] flex items-center justify-center gap-3">
              <Send className="w-4 h-4" />
              Submit
            </button>
          </div>

          <div className="mt-16 space-y-4">
            <h4 className="font-tech text-xs uppercase tracking-widest opacity-40 border-b border-white/5 pb-4">Recent Transmissions</h4>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 no-scrollbar">
              {MOCK_COMMENTS.map((c) => (
                <div key={c.id} className="flex flex-col gap-1 border-l-2 border-acid-green/20 pl-4 py-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-acid-green text-xs">{c.user}</span>
                    <span className="font-tech text-[10px] opacity-30 uppercase">{c.timestamp}</span>
                  </div>
                  <p className="font-sans text-white/70 text-sm">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Page Components ---

const MainShopPage = () => {
  const [selectedCard, setSelectedCard] = useState<any>(null);

  const identityData: any = {
    "Street Influence": {
      title: "Street Influence",
      desc: "Heavy-duty cargo pants with chrome chains, oversized distressed hoodies, and platform combat boots. Focus on textures like weathered denim and industrial nylon.",
      elements: ["Chrome Chains", "Weathered Denim", "Industrial Nylon", "Platform Boots"],
      visuals: ["https://picsum.photos/seed/street1/600/800", "https://picsum.photos/seed/street2/600/800"],
      visualStyle: "aspect-[3/4]",
    },
    "Digital Culture": {
      title: "Digital Culture",
      desc: "Cyber-goth silhouettes with neon piping, mesh tops with matrix-code prints, and transparent PVC jackets. Use high-contrast electric blue lighting.",
      elements: ["Neon Piping", "Matrix Prints", "Transparent PVC", "Cyber-Goth Silhouettes"],
      visuals: ["https://picsum.photos/seed/digital1/600/800", "https://picsum.photos/seed/digital2/600/800"],
      visualStyle: "aspect-[3/4] shadow-[0_0_30px_rgba(61,245,255,0.3)]",
      overlay: "absolute inset-0 bg-electric-blue/10 mix-blend-overlay",
    },
    "Limited Drops": {
      title: "Limited Drops",
      desc: "'1 of 1' custom pieces like hand-painted leather vests, studded face masks, and glitch-patterned puffers. Add a 'SOLD OUT' flicker animation to half the items for exclusivity.",
      elements: ["Hand-Painted Leather", "Studded Masks", "Glitch Puffers", "1 of 1 Customs"],
      visuals: ["https://picsum.photos/seed/drop1/600/800", "https://picsum.photos/seed/drop2/600/800", "https://picsum.photos/seed/drop3/600/800", "https://picsum.photos/seed/drop4/600/800"],
      layout: "grid",
      visualStyle: "aspect-square",
    },
    "Styling Edge": {
      title: "Styling Edge",
      desc: "Asymmetrical cuts, layered techwear, and bold tactical vests. Show items paired together in a 'Cyber-Grid' layout.",
      elements: ["Asymmetrical Cuts", "Layered Techwear", "Tactical Vests", "Modular Straps"],
      visuals: ["https://picsum.photos/seed/edge1/600/800", "https://picsum.photos/seed/edge2/600/800", "https://picsum.photos/seed/edge3/600/800"],
      layout: "grid",
      visualStyle: "aspect-square",
    },
    "Visual Identity": {
      title: "Visual Identity",
      desc: "High-fashion, low-shutter-speed photography of models in motion. Use heavy grain, chromatic aberration, and holographic overlays.",
      elements: ["Motion Blur", "Heavy Grain", "Chromatic Aberration", "Holographic Overlays"],
      visuals: ["https://picsum.photos/seed/vis1/600/800"],
      visualStyle: "aspect-[3/4] blur-[1px] contrast-125",
      overlay: "absolute inset-0 bg-gradient-to-br from-neon-pink/20 via-electric-blue/20 to-acid-green/20 mix-blend-screen",
    },
    "Community": {
      title: "Community",
      desc: "Built for creators, rebels, and trendsetters. Join the static and leave your trace in our digital guestbook.",
      elements: ["Creator Network", "Underground Events", "Digital Guestbook", "Rebel Culture"],
      visuals: ["https://picsum.photos/seed/comm1/600/800"],
      visualStyle: "aspect-[3/4]",
    }
  };

  return (
    <div className="pt-20">
      <CategoryNav />
      <FeatureHighlight />
      <ProductCarousel />
      
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase italic tracking-tighter">
              EXPERIENCE & <span className="text-neon-pink">IDENTITY</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.keys(identityData).map((key, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedCard(identityData[key])}
                className="p-8 glass-card border-white/5 hover:border-neon-pink/50 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 group-hover:bg-neon-pink/20 group-hover:text-neon-pink transition-all">
                  {key === "Street Influence" && <Globe className="w-6 h-6" />}
                  {key === "Digital Culture" && <Cpu className="w-6 h-6" />}
                  {key === "Limited Drops" && <Zap className="w-6 h-6" />}
                  {key === "Styling Edge" && <Flame className="w-6 h-6" />}
                  {key === "Visual Identity" && <User className="w-6 h-6" />}
                  {key === "Community" && <Heart className="w-6 h-6" />}
                </div>
                <h4 className="text-xl font-display font-bold uppercase mb-3 tracking-tight">{key}</h4>
                <p className="text-white/50 font-sans leading-relaxed">{identityData[key].desc.substring(0, 80)}...</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CommunitySection />

      <AnimatePresence>
        {selectedCard && (
          <IdentityModal 
            isOpen={!!selectedCard} 
            onClose={() => setSelectedCard(null)} 
            content={selectedCard} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 24, m: 0, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 font-display text-4xl md:text-6xl font-black italic">
      <div className="flex flex-col items-center">
        <span>{String(timeLeft.h).padStart(2, '0')}</span>
        <span className="text-[10px] font-tech uppercase tracking-widest opacity-40 not-italic">HRS</span>
      </div>
      <span className="animate-flicker">:</span>
      <div className="flex flex-col items-center">
        <span>{String(timeLeft.m).padStart(2, '0')}</span>
        <span className="text-[10px] font-tech uppercase tracking-widest opacity-40 not-italic">MIN</span>
      </div>
      <span className="animate-flicker">:</span>
      <div className="flex flex-col items-center">
        <span>{String(timeLeft.s).padStart(2, '0')}</span>
        <span className="text-[10px] font-tech uppercase tracking-widest opacity-40 not-italic">SEC</span>
      </div>
    </div>
  );
};

const NewDropPage = () => (
  <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
    <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
      <div className="space-y-4">
        <span className="text-neon-pink font-tech text-xs tracking-[0.5em] uppercase">Status // Incoming</span>
        <h1 className="text-6xl md:text-9xl font-display font-black uppercase italic tracking-tighter leading-none">
          NEW <span className="text-acid-green">DROP</span>
        </h1>
      </div>
      <div className="p-8 glass-card border-acid-green/30">
        <h4 className="font-tech text-xs uppercase tracking-[0.4em] mb-4 opacity-60">Time Remaining</h4>
        <CountdownTimer />
      </div>
    </div>

    <div className="space-y-12">
      <div className="flex items-center gap-4">
        <div className="h-[1px] flex-1 bg-white/10" />
        <h2 className="font-tech text-xs uppercase tracking-[0.5em] opacity-40">Limited Release Gallery</h2>
        <div className="h-[1px] flex-1 bg-white/10" />
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <ProductCard 
            key={i} 
            product={{
              id: i,
              name: `DROP_ITEM_${i}`,
              price: `$${Math.floor(Math.random() * 150) + 60}`,
              image: `https://picsum.photos/seed/drop${i}/800/1000`,
              category: "New Drop",
              isSoldOut: i % 4 === 0
            }} 
          />
        ))}
      </div>
    </div>
  </div>
);

const BestSellersPage = () => (
  <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
    <div className="space-y-4 mb-20">
      <span className="text-electric-blue font-tech text-xs tracking-[0.5em] uppercase">Ranking // Top Tier</span>
      <h1 className="text-6xl md:text-9xl font-display font-black uppercase italic tracking-tighter leading-none">
        BEST <span className="text-neon-pink">SELLERS</span>
      </h1>
    </div>

    <div className="grid md:grid-cols-3 gap-12">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-neon-pink flex items-center justify-center font-display font-black italic z-10 shadow-lg">
            #{i}
          </div>
          <ProductCard 
            product={{
              id: i,
              name: `BEST SELLER ${i}`,
              price: `$${Math.floor(Math.random() * 100) + 100}`,
              image: `https://picsum.photos/seed/best${i}/800/1000`,
              category: "Best Seller",
            }} 
          />
          <div className="mt-4 flex items-center gap-2">
            {[1, 2, 3, 4, 5].map(star => (
              <Heart key={star} className="w-3 h-3 fill-neon-pink text-neon-pink" />
            ))}
            <span className="text-[10px] font-tech uppercase opacity-40 ml-2">4.9/5 Rating</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CuratedCollectionPage = ({ title, aesthetic }: { title: string, aesthetic: string }) => (
  <div className="min-h-screen pt-32 pb-20">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-acid-green font-tech text-xs tracking-[0.5em] uppercase">Aesthetic // {aesthetic}</span>
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase italic tracking-tighter leading-none">
              {title}
            </h1>
          </div>
          <p className="text-xl text-white/60 font-sans leading-relaxed max-w-xl">
            A deep dive into the {aesthetic.toLowerCase()} subculture. Blending digital nostalgia with futuristic silhouettes.
          </p>
        </div>
        <div className="aspect-video bg-zinc-900 overflow-hidden relative group">
          <img 
            src={`https://picsum.photos/seed/${aesthetic}/1200/800`} 
            alt={aesthetic} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <span className="font-tech text-[10px] uppercase tracking-[1em] block mb-2">Lookbook</span>
              <span className="font-display font-bold italic text-2xl">VOL. 04</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <ProductCard 
            key={i} 
            product={{
              id: i,
              name: `${aesthetic.split(' ')[0].toUpperCase()} ITEM ${i}`,
              price: `$${Math.floor(Math.random() * 150) + 50}`,
              image: `https://picsum.photos/seed/${aesthetic}${i}/800/1000`,
              category: aesthetic,
            }} 
          />
        ))}
      </div>
    </div>
  </div>
);

const AccessoriesPage = () => (
  <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
    <div className="flex flex-col items-center text-center mb-24">
      <span className="text-neon-pink font-tech text-xs tracking-[0.5em] uppercase mb-4">Add-ons // Tech-wear</span>
      <h1 className="text-6xl md:text-9xl font-display font-black uppercase italic tracking-tighter leading-none mb-8">
        ACCESSORIES
      </h1>
      <div className="flex gap-8 text-xs font-tech uppercase tracking-widest opacity-40">
        <span>Jewelry</span>
        <div className="w-1 h-1 bg-white/20 rounded-full self-center" />
        <span>Bags</span>
        <div className="w-1 h-1 bg-white/20 rounded-full self-center" />
        <span>Tech-wear</span>
      </div>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <ProductCard 
            key={i} 
            product={{
              id: i,
              name: `ACCESSORY ${i}`,
              price: `$${Math.floor(Math.random() * 80) + 20}`,
              image: `https://picsum.photos/seed/acc${i}/800/1000`,
              category: "Accessories",
            }} 
          />
        ))}
      </div>
      <div className="space-y-8">
        <div className="p-8 glass-card border-neon-pink/20">
          <h4 className="font-display font-bold uppercase mb-4">The Tech-Pack</h4>
          <p className="text-sm text-white/50 mb-6">Complete your silhouette with our modular tactical gear.</p>
          <img src="https://picsum.photos/seed/bag1/600/600" alt="Bag" className="w-full aspect-square object-cover grayscale mb-6" referrerPolicy="no-referrer" />
          <QuickAddButton />
        </div>
        <div className="p-8 glass-card border-electric-blue/20">
          <h4 className="font-display font-bold uppercase mb-4">Cyber Jewelry</h4>
          <p className="text-sm text-white/50 mb-6">Hand-crafted chrome and neon resin pieces.</p>
          <img src="https://picsum.photos/seed/jewelry1/600/600" alt="Jewelry" className="w-full aspect-square object-cover grayscale mb-6" referrerPolicy="no-referrer" />
          <QuickAddButton />
        </div>
      </div>
    </div>
  </div>
);

const HomePage = () => {
  const navigate = useNavigate();
  const [isGlitching, setIsGlitching] = useState(false);

  const handleEnter = () => {
    setIsGlitching(true);
    setTimeout(() => {
      navigate("/shop");
      setIsGlitching(false);
    }, 800);
  };

  return (
    <>
      <GlitchTransition isVisible={isGlitching} />
      <Hero onEnter={handleEnter} />
      <FinalCTA onEnter={handleEnter} />
    </>
  );
};

const PagePlaceholder = ({ title }: { title: string }) => (
  <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="space-y-4">
        <span className="text-neon-pink font-tech text-xs tracking-[0.5em] uppercase">Section // {title}</span>
        <h1 className="text-6xl md:text-9xl font-display font-black uppercase italic tracking-tighter leading-none">
          {title}
        </h1>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <ProductCard 
            key={i} 
            product={{
              id: i,
              name: `${title.toUpperCase()} ITEM ${i}`,
              price: `$${Math.floor(Math.random() * 200) + 50}`,
              image: `https://picsum.photos/seed/${title}${i}/800/1000`,
              category: title,
              isSoldOut: i % 3 === 0
            }} 
          />
        ))}
      </div>
    </motion.div>
  </div>
);

const Hero = ({ onEnter }: { onEnter?: () => void }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(61,245,255,0.1),transparent_70%)] pointer-events-none" />
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Model */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 border border-white/10 group-hover:border-neon-pink/50 transition-colors duration-500" />
          <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000" 
              alt="Model" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-acid-green opacity-50" />
          <div className="absolute top-4 left-4 font-tech text-[10px] tracking-[0.5em] uppercase opacity-40 vertical-rl">
            SYSTEM_REBOOT_001
          </div>
        </motion.div>

        {/* Right: Content */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter uppercase italic">
              REBIRTH THE <span className="text-neon-pink">FUTURE.</span> <br />
              WEAR THE <span className="glitch-text text-electric-blue">STATIC.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-white/60 font-sans max-w-md leading-relaxed"
          >
            A Y2K ALT fashion label blending digital chaos, underground culture, and futuristic rebellion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <button 
              onClick={onEnter}
              className="group relative inline-flex px-10 py-4 bg-white text-brand-black font-display font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-14"
            >
              <span className="relative z-10">Shop Latest Drop</span>
              <div className="absolute top-0 left-0 w-full h-full bg-electric-blue translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CategoryNav = () => {
  return (
    <div className="w-full border-y border-white/5 py-4 bg-brand-black/50 backdrop-blur-sm sticky top-[72px] z-40">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center gap-8 overflow-x-auto no-scrollbar whitespace-nowrap">
          {CATEGORIES.map((cat, i) => (
            <Link 
              key={i} 
              to={cat.path} 
              className="text-xs font-tech uppercase tracking-[0.3em] opacity-50 hover:opacity-100 hover:text-acid-green transition-all"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const FeatureHighlight = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col items-center text-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 md:w-48 md:h-48 mb-8 relative"
        >
          <div className="absolute inset-0 border-2 border-dashed border-neon-pink/30 rounded-full animate-pulse" />
          <Flame className="w-full h-full text-chrome opacity-80" strokeWidth={1} />
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4 italic">
          DIGITAL REBELLION <span className="text-acid-green">COLLECTION.</span>
        </h2>
        <p className="max-w-2xl text-white/50 font-sans text-lg leading-relaxed">
          A curated drop exploring glitch aesthetics, dystopian streetwear, and post-internet identity. 
          Limited pieces. No restocks. Ever.
        </p>
      </div>
    </section>
  );
};

const ProductCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);

  return (
    <section className="py-24 bg-brand-purple/20">
      <div className="container mx-auto px-6 grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
        <div className="flex flex-col gap-12">
          <div className="space-y-2">
            <span className="text-neon-pink font-tech text-xs tracking-[0.5em] uppercase">Aesthetics</span>
            <h3 className="text-4xl font-display font-black uppercase italic">CORE CATEGORIES</h3>
          </div>
          
          <div className="flex flex-col gap-4">
            {["Cybercore Streetwear", "Y2K Grunge Fits", "Techwear Layers", "Statement Accessories"].map((item, i) => (
              <button key={i} className="group flex items-center justify-between p-6 border border-white/5 hover:border-electric-blue transition-all text-left glass-card">
                <span className="font-tech uppercase tracking-widest group-hover:text-electric-blue transition-colors">{item}</span>
                <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display font-bold italic">0{activeIndex + 1}</span>
              <div className="w-12 h-[1px] bg-white/20" />
              <span className="text-white/40 font-tech">0{PRODUCTS.length}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={prev} className="p-3 border border-white/10 hover:bg-white hover:text-brand-black transition-all">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={next} className="p-3 border border-white/10 hover:bg-white hover:text-brand-black transition-all">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[3/4] overflow-hidden group"
              >
                <img 
                  src={PRODUCTS[activeIndex].image} 
                  alt={PRODUCTS[activeIndex].name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <QuickAddButton />
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col justify-center gap-6">
              <motion.div
                key={`info-${activeIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-electric-blue font-tech text-sm tracking-widest uppercase">{PRODUCTS[activeIndex].category}</span>
                <h4 className="text-4xl font-display font-black uppercase italic mt-2 mb-4">{PRODUCTS[activeIndex].name}</h4>
                <p className="text-3xl font-mono acid-glow">{PRODUCTS[activeIndex].price}</p>
              </motion.div>
              
              <div className="flex gap-4 mt-8">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="w-20 aspect-square border border-white/10 overflow-hidden cursor-pointer hover:border-neon-pink transition-colors">
                    <img src={`https://picsum.photos/seed/alt${i+activeIndex}/200/200`} alt="Alt" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ onEnter }: { onEnter?: () => void }) => {
  return (
    <section className="py-32 relative overflow-hidden bg-brand-black">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-8xl font-display font-black uppercase italic tracking-tighter mb-8 leading-[0.9]"
        >
          JOIN THE NEXT <br />
          <span className="text-acid-green">WAVE OF ALT</span> FASHION.
        </motion.h2>
        
        <button 
          onClick={onEnter}
          className="px-12 py-5 bg-neon-pink text-white font-display font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-brand-black transition-all duration-500 shadow-[0_0_30px_rgba(255,46,147,0.5)]"
        >
          Enter the World of fonix
        </button>
        
        <p className="mt-8 text-white/40 font-tech uppercase tracking-[0.3em] text-xs">
          Be part of the drop culture. Limited pieces. No restocks.
        </p>
      </div>
    </section>
  );
};

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <footer className="py-16 border-t border-white/5 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="flex flex-col gap-8">
            <div className="text-3xl font-display font-black tracking-tighter chrome-gradient">FONIX</div>
            <div className="flex gap-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 hover:text-neon-pink transition-all"><Instagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 hover:text-electric-blue transition-all"><Twitter /></a>
              <a href="#" className="p-3 border border-white/10 hover:text-acid-green transition-all"><Zap /></a>
            </div>
            <p className="text-white/30 text-xs font-tech tracking-widest uppercase">© 2026 FONIX DIGITAL REBELLION. ALL RIGHTS RESERVED.</p>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="font-display font-bold uppercase tracking-widest">STAY IN THE STATIC</h4>
            <div className="relative">
              <input 
                type="email" 
                placeholder="YOUR@EMAIL.COM" 
                className="w-full bg-white/5 border border-white/10 p-4 font-tech text-sm focus:outline-none focus:border-neon-pink transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-neon-pink hover:text-white transition-colors">
                <ArrowRight />
              </button>
            </div>
            <p className="text-white/40 text-xs font-tech uppercase tracking-widest">Get drop alerts before anyone else.</p>
          </div>
        </div>

        {!isHome && (
          <div className="pt-8 border-t border-white/5 flex justify-center">
            <Link to="/" className="font-tech text-xs uppercase tracking-[0.5em] text-neon-pink hover:text-white transition-colors flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen font-sans selection:bg-neon-pink selection:text-white bg-brand-black">
        <div className="scanlines" />
        <div className="vhs-overlay" />
        
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<MainShopPage />} />
            <Route path="/shop/new-drop" element={<NewDropPage />} />
            <Route path="/shop/best-sellers" element={<BestSellersPage />} />
            <Route path="/shop/cybercore" element={<CuratedCollectionPage title="CYBERCORE" aesthetic="Cybercore Streetwear" />} />
            <Route path="/shop/grunge-fits" element={<CuratedCollectionPage title="GRUNGE FITS" aesthetic="Y2K Grunge Fits" />} />
            <Route path="/shop/accessories" element={<AccessoriesPage />} />
            <Route path="/drops" element={<PagePlaceholder title="Drops" />} />
            <Route path="/lookbook" element={<PagePlaceholder title="Lookbook" />} />
            <Route path="/about" element={<PagePlaceholder title="About" />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}
