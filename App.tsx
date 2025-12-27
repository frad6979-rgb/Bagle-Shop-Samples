import React, { useState, useEffect, useRef } from 'react';
import { MENU_ITEMS, CATEGORIES } from './constants';
import { MenuItem, CartItem } from './types';
import ModifierModal from './components/ModifierModal';
import StickyCart from './components/StickyCart';
import CheckoutModal from './components/CheckoutModal';
import CustomBuilderModal from './components/CustomBuilderModal';
import * as geminiService from './services/geminiService';

// --- Seasoning Particles Component ---
const SeasoningParticles = () => {
  const particles = React.useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      type: Math.random() > 0.6 ? 'poppy' : Math.random() > 0.3 ? 'sesame' : 'garlic',
      rotation: Math.random() * 360,
      size: Math.random() * 0.5 + 0.5,
      animationDuration: `${Math.random() * 20 + 10}s`,
      animationDelay: `${Math.random() * -20}s`
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map(p => (
        <div
          key={p.id}
          className={`absolute opacity-40 ${
            p.type === 'poppy' 
              ? 'w-1 h-1 bg-stone-900 rounded-full' 
              : p.type === 'sesame'
              ? 'w-1.5 h-2 bg-amber-200 rounded-[50%]' 
              : 'w-1.5 h-1.5 bg-stone-200 rounded-sm' // Garlic/Onion
          }`}
          style={{
            left: p.left,
            top: p.top,
            transform: `rotate(${p.rotation}deg) scale(${p.size})`,
            animation: `float ${p.animationDuration} infinite ease-in-out ${p.animationDelay}`
          }}
        />
      ))}
    </div>
  );
};

// --- Subcomponent for Menu Item Card ---
const MenuItemCard = ({ item, onClick, onAddToCart }: { item: MenuItem, onClick: () => void, onAddToCart: (i: MenuItem, m: any) => void }) => {
  const [imgSrc, setImgSrc] = useState(item.image);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleGenerateImage = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsGenerating(true);
    try {
      const prompt = `Professional food photography of ${item.name}: ${item.description}. High end studio lighting, 4k, appetizing, centered composition on a clean background.`;
      const response = await geminiService.generateImage(prompt);
      
      let newImage = '';
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          newImage = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
      
      if (newImage) {
        setImgSrc(newImage);
      }
    } catch (error) {
      console.error("Failed to generate image:", error);
      alert("Could not generate image. Check API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer bg-white rounded-3xl p-4 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-stone-100 flex flex-col relative overflow-hidden"
    >
      <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-stone-100">
        <img 
          src={imgSrc} 
          alt={item.name} 
          className={`w-full h-full object-cover transition-transform duration-700 ${isGenerating ? 'scale-95 opacity-50 blur-sm' : 'group-hover:scale-110'}`}
        />
        
        {/* Steam Effect for Hot Items */}
        {(item.category === 'Bagels' || item.category === 'Coffee') && (
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <div className="absolute top-1/4 left-1/3 w-2 h-10 bg-white blur-md rounded-full animate-steam opacity-0"></div>
               <div className="absolute top-1/3 left-1/2 w-3 h-12 bg-white blur-md rounded-full animate-steam opacity-0" style={{ animationDelay: '0.5s' }}></div>
           </div>
        )}

        {/* Loading Spinner */}
        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-8 h-8 border-4 border-emerald-800/30 border-t-emerald-800 rounded-full animate-spin"></div>
          </div>
        )}

        {/* AI Generate Button (Icon) */}
        <button 
           onClick={handleGenerateImage}
           className={`absolute top-2 right-2 bg-white/90 backdrop-blur-md text-emerald-900 p-2.5 rounded-full transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm z-10 ${isHovered && !isGenerating ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
           title="Regenerate Photo"
        >
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </button>

        <button className="absolute bottom-3 right-3 bg-emerald-900 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-10 hover:bg-emerald-800 hover:scale-110">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </button>
      </div>
      
      <div className="mt-auto">
          <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-stone-900 leading-tight group-hover:text-emerald-900 transition-colors">{item.name}</h3>
              <span className="font-serif text-lg text-emerald-800 ml-2">${item.price.toFixed(2)}</span>
          </div>
          <p className="text-stone-500 text-xs font-medium leading-relaxed line-clamp-2">{item.description}</p>
      </div>
    </div>
  );
};


export default function App() {
  const [view, setView] = useState<'home' | 'menu'>('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartBounce, setCartBounce] = useState(false);
  
  // Modal State
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  // Parallax State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleItemClick = (item: MenuItem) => {
    if (item.category === 'Bagels') {
      setSelectedItem(item);
      setIsModalOpen(true);
    } else {
      addToCart(item, {});
    }
  };

  const addToCart = (item: MenuItem, modifiers: any) => {
    const newItem: CartItem = {
      ...item,
      cartId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      modifiers
    };
    setCartItems([...cartItems, newItem]);
    
    // Trigger Bounce
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 300);
  };

  const removeFromCart = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const navigateToMenu = () => {
    setView('menu');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 selection:bg-orange-100 selection:text-orange-900 font-sans bg-grain overflow-x-hidden">
      
      {/* --- Marquee Ticker --- */}
      <div className="bg-emerald-900 text-white text-[10px] font-bold py-2 overflow-hidden sticky top-0 z-50">
        <div className="whitespace-nowrap animate-marquee flex space-x-8 items-center uppercase tracking-widest">
            <span>Fresh Hot Bagels • 6AM - 3PM Daily</span>
            <span>•</span>
            <span>Pre-Order to Skip the Line</span>
            <span>•</span>
            <span>Est. 2024</span>
            <span>•</span>
            <span>Hand Rolled on 24th St</span>
            <span>•</span>
            <span>Fresh Hot Bagels • 6AM - 3PM Daily</span>
            <span>•</span>
            <span>Pre-Order to Skip the Line</span>
            <span>•</span>
            <span>Est. 2024</span>
            <span>•</span>
            <span>Hand Rolled on 24th St</span>
            <span>•</span>
            <span>Fresh Hot Bagels • 6AM - 3PM Daily</span>
             <span>•</span>
            <span>Pre-Order to Skip the Line</span>
            <span>•</span>
            <span>Est. 2024</span>
            <span>•</span>
            <span>Hand Rolled on 24th St</span>
        </div>
      </div>

      {/* --- Global Header --- */}
      <header className="sticky top-8 z-40 bg-[#FDFBF7]/90 backdrop-blur-md py-4 px-6 md:px-12 flex justify-between items-center border-b border-stone-100 transition-all duration-300 h-[72px]">
        <div className="hidden md:flex flex-col text-xs font-bold tracking-widest uppercase text-stone-400 w-32">
          {view === 'menu' ? (
            <button onClick={navigateToHome} className="flex items-center text-stone-900 hover:text-emerald-800 transition-colors group">
              <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Home
            </button>
          ) : (
             <>
              <span className="text-stone-900">24th & Park</span>
              <span>New York, NY</span>
             </>
          )}
        </div>

        <div 
          className="font-serif italic text-3xl md:text-4xl text-emerald-900 cursor-pointer mx-auto md:mx-0 tracking-tight hover:scale-105 transition-transform origin-center"
          onClick={navigateToHome}
        >
          Gramercy Bagels
        </div>

        <div className="flex items-center space-x-6 w-32 justify-end">
           {view === 'home' && (
             <button 
               onClick={navigateToMenu}
               className="bg-emerald-900 text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-emerald-800 hover:shadow-lg hover:-translate-y-0.5 transition-all"
             >
               Order
             </button>
           )}
           {view === 'menu' && (
             <div className="hidden md:flex flex-col text-right text-xs font-bold tracking-widest uppercase text-stone-400">
               <span className="text-emerald-600 animate-pulse">● Open</span>
               <span>3PM Close</span>
             </div>
           )}
        </div>
      </header>

      {/* --- VIEW: HOME --- */}
      {view === 'home' && (
        <div className="animate-fade-in-up">
          {/* --- Editorial Hero Section --- */}
          <section className="relative pt-16 pb-32 px-4 overflow-hidden min-h-[80vh] flex flex-col justify-center">
            
            {/* Seasoning Background */}
            <SeasoningParticles />

            {/* Interactive Floating Bagels (Parallax) */}
            {/* Top Left - Sesame */}
            <img 
              src="https://images.unsplash.com/photo-1558024920-b41e1887dc32?auto=format&fit=crop&q=80&w=600" 
              className="absolute top-10 left-[-20px] md:left-20 w-32 md:w-48 h-32 md:h-48 object-cover rounded-full shadow-2xl opacity-90 pointer-events-none transition-transform duration-100 ease-out z-10"
              style={{ transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px) rotate(-12deg)` }}
              alt="Sesame Bagel"
            />
            {/* Bottom Right - Everything */}
            <img 
              src="https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=600" 
              className="absolute top-1/2 right-[-20px] md:right-32 w-40 md:w-64 h-40 md:h-64 object-cover rounded-full shadow-2xl opacity-90 pointer-events-none transition-transform duration-100 ease-out z-10"
              style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px) rotate(12deg)` }}
              alt="Everything Bagel"
            />
            {/* Far Background - Plain */}
            <img 
              src="https://images.unsplash.com/photo-1585478494191-81765c9704e0?auto=format&fit=crop&q=80&w=600" 
              className="absolute bottom-20 left-10 md:left-1/3 w-24 md:w-32 h-24 md:h-32 object-cover rounded-full shadow-lg opacity-60 pointer-events-none transition-transform duration-100 ease-out blur-sm z-0"
              style={{ transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px) rotate(45deg)` }}
              alt="Plain Bagel Stack"
            />

            <div className="max-w-4xl mx-auto text-center relative z-20">
              <h1 className="font-serif text-[4rem] md:text-[7.5rem] leading-[0.85] text-stone-900 mb-8 tracking-tight drop-shadow-sm">
                The bagel as<br/>it should be.
              </h1>
              <p className="text-lg md:text-xl font-light text-stone-600 max-w-lg mx-auto mb-10 leading-relaxed bg-[#FDFBF7]/60 backdrop-blur-sm p-4 rounded-xl">
                Hand-rolled, boiled, and baked in small batches right here on 24th Street. 
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                 <button 
                   onClick={navigateToMenu}
                   className="group relative bg-emerald-900 text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-900/20 overflow-hidden"
                 >
                   <span className="relative z-10 group-hover:tracking-[0.2em] transition-all duration-300">Order Now</span>
                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                 </button>
              </div>
            </div>
          </section>

          {/* --- Location / Info Split --- */}
          <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100 hover:shadow-lg transition-shadow duration-500">
                <div className="order-2 md:order-1">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Avoid the line.</h2>
                    <div className="space-y-4 text-stone-600 text-lg font-light leading-relaxed">
                        <p>We sell out daily. The only way to secure your dozen is to pre-order right here.</p>
                        <p>Grab a hot coffee, pick up your bag, and keep it moving.</p>
                    </div>
                    <div className="mt-8 flex items-center space-x-4">
                        <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                        <span className="text-sm font-bold uppercase tracking-widest text-orange-600">Current Wait: ~4 Mins</span>
                    </div>
                </div>
                <div className="order-1 md:order-2 relative h-64 md:h-full min-h-[400px] overflow-hidden rounded-2xl group">
                     <img 
                        src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200"
                        alt="Bagel Shop Interior"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                     />
                     <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                </div>
            </div>
          </section>
        </div>
      )}

      {/* --- VIEW: MENU (Kiosk Style) --- */}
      {view === 'menu' && (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-72px)] bg-stone-50 animate-fade-in-up">
          
          {/* Sidebar Navigation (Desktop) / Top Bar (Mobile) */}
          <nav className="md:w-64 bg-[#FDFBF7] border-r border-stone-200 flex-shrink-0 sticky top-[72px] md:h-[calc(100vh-72px)] z-30">
             
             {/* Mobile Scroll Wrapper */}
             <div className="md:hidden overflow-x-auto no-scrollbar border-b border-stone-200 bg-[#FDFBF7]">
               <div className="flex px-4 py-3 space-x-3">
                 {CATEGORIES.map(cat => (
                   <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-sm ${
                       activeCategory === cat 
                         ? 'bg-emerald-900 text-white scale-105 shadow-emerald-900/20' 
                         : 'bg-white text-stone-500 border border-stone-200'
                     }`}
                   >
                     {cat}
                   </button>
                 ))}
               </div>
             </div>

             {/* Desktop Vertical List */}
             <div className="hidden md:flex flex-col p-6 space-y-2 h-full overflow-y-auto">
               <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 pl-4">Menu</h3>
               {CATEGORIES.map(cat => (
                 <button
                   key={cat}
                   onClick={() => {
                     setActiveCategory(cat);
                     window.scrollTo({ top: 0, behavior: 'smooth' });
                   }}
                   className={`text-left px-5 py-4 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all duration-300 flex justify-between items-center ${
                     activeCategory === cat 
                       ? 'bg-emerald-900 text-white shadow-lg transform translate-x-2' 
                       : 'text-stone-500 hover:bg-white hover:shadow-md'
                   }`}
                 >
                   <span>{cat}</span>
                   {activeCategory === cat && <span className="text-lg animate-pulse">→</span>}
                 </button>
               ))}

               <div className="mt-auto pt-8 border-t border-stone-200">
                  <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                     <p className="text-xs text-orange-800 font-bold mb-1">Dietary Info</p>
                     <p className="text-[10px] text-orange-700 leading-tight">All bagels are vegan unless specified. Gluten-free options available in store only.</p>
                  </div>
               </div>
             </div>
          </nav>

          {/* Product Grid Area */}
          <main className="flex-1 p-4 md:p-8 pb-32 max-w-7xl mx-auto w-full">
             <div className="mb-6 md:mb-8 flex items-end justify-between">
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl text-stone-900">{activeCategory}</h2>
                  <p className="text-stone-500 text-sm mt-2">{filteredItems.length} items available</p>
                </div>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                
                {/* --- CUSTOM ORDER CARD --- */}
                {activeCategory !== 'Coffee' && activeCategory !== 'Sides' && (
                    <div 
                        onClick={() => setIsBuilderOpen(true)}
                        className="group cursor-pointer bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-3xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center min-h-[300px] relative overflow-hidden"
                    >
                         <div className="absolute top-0 right-0 bg-white text-emerald-900 text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest shadow-sm">
                            Most Popular
                        </div>
                        
                        {/* Decorative Circles */}
                        <div className="absolute -top-10 -left-10 w-32 h-32 bg-emerald-700/30 rounded-full blur-2xl animate-pulse"></div>
                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>

                        <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform border border-white/20">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                        </div>
                        <h3 className="font-bold text-2xl text-white leading-tight mb-2">Build Your Own</h3>
                        <p className="text-emerald-100/80 text-sm font-medium leading-relaxed max-w-[90%]">
                            Everything, Poppy, or Plain? Craft your perfect bagel from scratch.
                        </p>
                        <button className="mt-8 bg-white text-emerald-900 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-orange-50 transition-colors shadow-lg">
                            Start Building
                        </button>
                    </div>
                )}

                {filteredItems.map(item => (
                  <MenuItemCard 
                    key={item.id}
                    item={item}
                    onClick={() => handleItemClick(item)}
                    onAddToCart={addToCart}
                  />
                ))}
             </div>
          </main>
        </div>
      )}

      <StickyCart items={cartItems} onViewCart={() => setIsCheckoutOpen(true)} isBouncing={cartBounce} />

      <ModifierModal 
        isOpen={isModalOpen} 
        item={selectedItem} 
        onClose={() => setIsModalOpen(false)}
        onAddToCart={(modifiers) => selectedItem && addToCart(selectedItem, modifiers)}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        items={cartItems}
        onClose={() => setIsCheckoutOpen(false)}
        onRemoveItem={removeFromCart}
        onClearCart={() => setCartItems([])}
      />

      <CustomBuilderModal 
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        onAddToCart={addToCart}
      />
    </div>
  );
}