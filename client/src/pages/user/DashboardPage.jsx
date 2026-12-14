import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice';
import PizzaCard from '../../components/pizza/PizzaCard';
import Toast from '../../components/ui/Toast';
import { MagnifyingGlassIcon, AdjustmentsHorizontalIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { getMenu } from '../../api/menuApi';

// 8 Premium high-fidelity pizzas with local categorized assets
const HIGH_FIDELITY_PIZZAS = [
  {
    _id: 'p1',
    name: 'Margherita Classic',
    basePrice: 199,
    rating: 4.8,
    reviews: 240,
    image: '/images/Signature_Veg_Pizzas/Margherita_Classic.jpg',
    category: 'cheese'
  },
  {
    _id: 'p2',
    name: 'Farmhouse Supreme',
    basePrice: 279,
    rating: 4.9,
    reviews: 320,
    image: '/images/Signature_Veg_Pizzas/Farmhouse_Supreme.jpg',
    category: 'veggie'
  },
  {
    _id: 'p3',
    name: 'Chicken Pepperoni Feast',
    basePrice: 379,
    rating: 4.8,
    reviews: 380,
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Pepperoni_Feast.jpg',
    category: 'non-veg'
  },
  {
    _id: 'p4',
    name: 'Veg Extravaganza',
    basePrice: 329,
    rating: 4.7,
    reviews: 210,
    image: '/images/Signature_Veg_Pizzas/Veg_Extravaganza.jpg',
    category: 'veggie'
  },
  {
    _id: 'p5',
    name: 'Chicken Dominator',
    basePrice: 399,
    rating: 4.9,
    reviews: 450,
    image: '/images/Signature_Non-Veg_Pizzas/Chicken_Dominator.jpg',
    category: 'non-veg'
  },
  {
    _id: 'p6',
    name: 'Cheese n Corn Delight',
    basePrice: 229,
    rating: 4.6,
    reviews: 180,
    image: '/images/Signature_Veg_Pizzas/Cheese_n_Corn_Delight.jpg',
    category: 'cheese'
  },
  {
    _id: 'p7',
    name: 'Peppy Paneer',
    basePrice: 299,
    rating: 4.8,
    reviews: 290,
    image: '/images/Signature_Veg_Pizzas/Peppy_Paneer.jpg',
    category: 'veggie'
  },
  {
    _id: 'p8',
    name: 'Meat Lovers Special',
    basePrice: 429,
    rating: 4.9,
    reviews: 410,
    image: '/images/Signature_Non-Veg_Pizzas/Meat_Lovers_Special.jpg',
    category: 'non-veg'
  }
];

const DashboardPage = () => {
  const dispatch = useDispatch();
  const [toast, setToast] = useState(null);
  const [pizzas, setPizzas] = useState(HIGH_FIDELITY_PIZZAS);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceSort, setPriceSort] = useState('low-to-high');
  const [ratingFilter, setRatingFilter] = useState('all');

  useEffect(() => {
    getMenu()
      .then(data => {
        if (data && data.length > 0) {
          const pizzaItems = data.filter(
            item => item.category === 'veg-pizza' || item.category === 'nonveg-pizza'
          );
          if (pizzaItems.length > 0) {
            setPizzas(
              pizzaItems.map(p => ({
                ...p,
                reviews: p.totalReviews || 120,
                category:
                  p.category === 'nonveg-pizza'
                    ? 'non-veg'
                    : p.name.toLowerCase().includes('cheese') || p.name.toLowerCase().includes('corn')
                    ? 'cheese'
                    : 'veggie'
              }))
            );
          }
        }
      })
      .catch(err => console.error('Failed to fetch menu in dashboard:', err));
  }, []);

  const handleAddToCart = (pizza) => {
    dispatch(addToCart({ 
      pizzaId: pizza._id, 
      name: pizza.name, 
      price: pizza.basePrice, 
      quantity: 1, 
      image: pizza.image,
      category: pizza.category,
      description: pizza.description,
      isCustom: false
    }));
    setToast(`${pizza.name} added to cart!`);
  };

  // Filter and Sort logic
  const filteredPizzas = pizzas.filter(pizza => {
    // Category match
    if (activeCategory !== 'all' && pizza.category !== activeCategory) {
      if (activeCategory === 'top-rated' && pizza.rating < 4.8) return false;
      if (activeCategory !== 'top-rated') return false;
    }
    // Search query match
    if (searchQuery && !pizza.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    // Rating filter match
    if (ratingFilter === '4plus' && pizza.rating < 4.7) return false;
    if (ratingFilter === '3plus' && pizza.rating < 3.0) return false;

    return true;
  }).sort((a, b) => {
    if (priceSort === 'low-to-high') return a.basePrice - b.basePrice;
    if (priceSort === 'high-to-low') return b.basePrice - a.basePrice;
    return 0;
  });

  return (
    <div className="bg-white min-h-screen pb-12 font-sans">
      {/* Hero Banner Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="relative bg-gradient-to-r from-[#FAF3E8] via-[#FAF3E8] to-[#FFF9F2] rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-center justify-between h-auto md:h-[460px] shadow-[0_15px_40px_rgba(0,0,0,0.02)] border border-[#FAF3E8]">
          
          {/* Decorative flying elements in background */}
          <div className="absolute top-10 right-[35%] opacity-20 pointer-events-none hidden md:block">
            <span className="text-3xl">🌿</span>
          </div>
          <div className="absolute bottom-12 right-[45%] opacity-35 pointer-events-none hidden md:block">
            <span className="text-2xl">🍅</span>
          </div>

          {/* Hero Content (Left) */}
          <div className="w-full md:w-[48%] p-8 md:pl-16 z-10 flex flex-col justify-center">
            <h1 className="text-[3.2rem] sm:text-[4.2rem] md:text-[5rem] font-black text-gray-900 leading-[1.05] tracking-tight mb-5 drop-shadow-sm">
              Good Food, <br />
              <span className="text-[#FF6B00]">Great Mood!</span>
            </h1>
            <p className="text-[#64748B] text-[16px] md:text-[17px] font-semibold mb-8 max-w-sm leading-relaxed">
              Delicious pizzas, fast delivery <br/>
              and great deals every day!
            </p>
            
            {/* Search Bar */}
            <div className="flex items-center bg-white rounded-full p-2 max-w-[420px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100/80 h-16 relative">
              <div className="pl-4 pr-3 text-gray-400">
                <MagnifyingGlassIcon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <input 
                type="text" 
                placeholder="Search pizzas" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 font-bold text-[15px] outline-none"
              />
              <button className="bg-[#FF6B00] text-white h-12 w-12 rounded-full hover:bg-[#e66000] transition-colors flex items-center justify-center shadow-md shadow-orange-500/20 active:scale-95 absolute right-2">
                <MagnifyingGlassIcon className="h-5 w-5 text-white" strokeWidth={3} />
              </button>
            </div>
          </div>

          {/* Hero Image & Badge Container (Right) */}
          <div className="w-full md:w-[52%] h-[320px] md:h-full relative flex items-center justify-end z-0">
            {/* Real Pizza visual background */}
            <img 
              src="/hero_pizza_v2.png" 
              alt="Delicious Hot Pizza" 
              className="absolute right-[-5%] md:right-[-6%] top-1/2 -translate-y-1/2 h-[120%] md:h-[135%] w-auto object-contain z-0 drop-shadow-[0_25px_60px_rgba(0,0,0,0.18)]"
            />
            {/* Custom CSS Discount Badge to perfectly match reference */}
            <div className="absolute right-12 md:right-24 bottom-6 md:bottom-12 z-10 w-[140px] bg-gradient-to-b from-[#63180D] to-[#451008] border-[3px] border-[#63180D] rounded-t-full rounded-b-[2rem] shadow-2xl flex flex-col items-center p-1 transform rotate-[8deg] hover:rotate-0 transition-transform duration-300 pointer-events-none">
              <div className="border border-dashed border-[#FFC7A8]/30 rounded-t-full rounded-b-[1.8rem] w-full h-full flex flex-col items-center justify-center py-5 px-2">
                <span className="text-[#F1F5F9]/80 text-[10px] font-black tracking-widest uppercase mb-1">Up To</span>
                <span className="text-white text-[38px] font-black leading-none mb-0.5 drop-shadow-md">40%</span>
                <span className="text-[#FACC15] text-[20px] font-black leading-none mb-2 drop-shadow-md">OFF</span>
                <div className="w-[75%] h-[1px] bg-white/20 mb-2"></div>
                <span className="text-[#F1F5F9] text-[9px] font-black tracking-wide text-center">On All Orders</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Feature Cards */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100/60 flex items-center gap-5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.04)] transition-shadow duration-300">
            <div className="bg-orange-50 p-4 rounded-full flex-shrink-0">
              <img src="https://cdn-icons-png.flaticon.com/512/2830/2830305.png" alt="Fast Delivery" className="w-9 h-9" style={{filter: 'invert(52%) sepia(93%) saturate(3015%) hue-rotate(352deg) brightness(101%) contrast(104%)'}} />
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-[16px] mb-0.5">Fast Delivery</h4>
              <p className="text-[13px] font-bold text-gray-400">30-40 mins</p>
            </div>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100/60 flex items-center gap-5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.04)] transition-shadow duration-300">
            <div className="bg-green-50 p-4 rounded-full flex-shrink-0">
              <img src="https://cdn-icons-png.flaticon.com/512/1904/1904118.png" alt="Best Quality" className="w-9 h-9" style={{filter: 'invert(53%) sepia(88%) saturate(399%) hue-rotate(85deg) brightness(95%) contrast(90%)'}} />
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-[16px] mb-0.5">Best Quality</h4>
              <p className="text-[13px] font-bold text-gray-400">Fresh Ingredients</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100/60 flex items-center gap-5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.04)] transition-shadow duration-300">
            <div className="bg-blue-50 p-4 rounded-full flex-shrink-0">
              <img src="https://cdn-icons-png.flaticon.com/512/3233/3233066.png" alt="Easy Returns" className="w-9 h-9" style={{filter: 'invert(46%) sepia(85%) saturate(1904%) hue-rotate(193deg) brightness(101%) contrast(102%)'}} />
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-[16px] mb-0.5">Easy Returns</h4>
              <p className="text-[13px] font-bold text-gray-400">No Worries</p>
            </div>
          </div>

        </div>
      </div>

      {/* Filters & Sorting */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <div className="flex items-center gap-2 pr-3 font-black text-gray-900 text-[16px] flex-shrink-0">
              Filters <AdjustmentsHorizontalIcon className="w-5 h-5 text-[#FF6B00]" strokeWidth={2.5} />
            </div>
            <button 
              onClick={() => setActiveCategory('all')}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-black transition-all ${
                activeCategory === 'all' 
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20 scale-105' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
            >
              All Pizzas
            </button>
            <button 
              onClick={() => setActiveCategory('veggie')}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-black transition-all ${
                activeCategory === 'veggie' 
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20 scale-105' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
            >
              Veggie
            </button>
            <button 
              onClick={() => setActiveCategory('non-veg')}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-black transition-all ${
                activeCategory === 'non-veg' 
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20 scale-105' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
            >
              Non-Veg
            </button>
            <button 
              onClick={() => setActiveCategory('cheese')}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-black transition-all ${
                activeCategory === 'cheese' 
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20 scale-105' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
            >
              Cheese
            </button>
            <button 
              onClick={() => setActiveCategory('top-rated')}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-black transition-all ${
                activeCategory === 'top-rated' 
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-orange-500/20 scale-105' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
            >
              Top Rated
            </button>
          </div>

          {/* Sorting Dropdowns */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <select 
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-200 text-gray-700 text-sm font-extrabold py-2.5 pl-4 pr-10 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 cursor-pointer"
              >
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
              <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none stroke-[2.5]" />
            </div>
            <div className="relative flex-1 md:flex-none">
              <select 
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-200 text-gray-700 text-sm font-extrabold py-2.5 pl-4 pr-10 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 cursor-pointer"
              >
                <option value="all">Rating: All Stars</option>
                <option value="4plus">Rating: 4.7+ Stars</option>
                <option value="3plus">Rating: 3.0+ Stars</option>
              </select>
              <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none stroke-[2.5]" />
            </div>
          </div>

        </div>
      </div>

      {/* Pizza Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-[22px] sm:text-2xl font-black text-gray-900 tracking-tight">Popular Pizzas</h2>
          <a href="/menu" className="text-sm font-black text-[#FF6B00] flex items-center gap-1 hover:underline">
            View All <span className="text-lg leading-none mb-0.5">&rsaquo;</span>
          </a>
        </div>
        
        {filteredPizzas.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPizzas.map(pizza => (
              <PizzaCard key={pizza._id} pizza={pizza} onAdd={handleAddToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <span className="text-4xl mb-3 block">🍕</span>
            <p className="text-gray-400 font-extrabold">No pizzas found matching your filters.</p>
          </div>
        )}
      </div>

      {/* Delivery Tracker Banner */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-8">
        <div className="relative bg-[#FFF3ED] rounded-[2rem] overflow-hidden flex flex-col md:flex-row items-center min-h-[160px] border border-orange-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
          
          {/* Driver Character */}
          <div className="absolute left-6 -bottom-6 z-10 w-48 h-56 hidden md:block drop-shadow-xl hover:-translate-y-2 transition-transform duration-500">
            <img src="/delivery_driver.png" alt="SliceSprint Delivery Driver" className="w-full h-full object-contain" />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2 pl-6 pr-6 md:pl-64 py-8 z-10 flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-2xl font-black text-gray-900 mb-1 tracking-tight">Want it faster?</h3>
            <p className="text-gray-500 font-semibold mb-4 text-[14px]">Track your order in real time.</p>
            <button className="bg-[#FF6B00] hover:bg-[#e66000] text-white px-6 py-2.5 rounded-full font-black text-[13px] shadow-sm hover:shadow-md hover:shadow-orange-500/10 flex items-center gap-2 active:scale-95 transition-all">
              Track Order <span className="font-black">&rarr;</span>
            </button>
          </div>

          {/* Map Graphic */}
          <div className="w-full md:w-1/2 h-48 md:h-[160px] relative mt-4 md:mt-0 overflow-hidden">
            <img src="/map_bg.png" alt="Map Route" className="absolute inset-0 w-full h-[150%] -top-[25%] object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#FFF3ED] via-transparent to-transparent z-0"></div>
            
            {/* Fake Path Overlay (SVG) */}
            <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 400 150">
              <path d="M 50 100 Q 150 120 200 80 T 350 50" fill="none" stroke="#FF6B00" strokeWidth="4" strokeDasharray="8 8" className="animate-[dash_1s_linear_infinite]" />
              <circle cx="350" cy="50" r="10" fill="#FF6B00" />
              <circle cx="350" cy="50" r="4" fill="white" />
            </svg>
          </div>

        </div>
      </div>

      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </div>
  );
};

export default DashboardPage;
