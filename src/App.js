import React, { useState, useEffect } from 'react';
import { Search, MapPin, Phone, Instagram, ChevronRight, Menu, ArrowLeft, Star, Users, CheckCircle2, Navigation } from 'lucide-react';

// --- DATA: IRAN CITIES ---
const IRAN_CITIES = [
  "تهران", "مشهد", "اصفهان", "شیراز", "کرج", "تبریز", "قم", "اهواز", "کرمانشاه", "ارومیه", "رشت", "زاهدان", "همدان", "کرمان", "یزد", "اردبیل", "بندرعباس", "قزوین", "زنجان", "گرگان", "ساری"
];

// --- MOCK DATABASE (Comprehensive Bag Shops for 4 Major Cities) ---
const MOCK_DATABASE = [
  // --- MASHHAD - BAGS ---
  { 
    id: 101, name: "گالری کیف صدف", username: "sadaf_bag_mashhad", 
    logo: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop&q=80", 
    city: "مشهد", address: "بلوار سجاد، پاساژ خلیج فارس", phone: "05137601122", 
    bio: "تخصصی‌ترین مرکز کیف‌های مجلسی و ست در مشهد.", followers: "45K", rating: "4.8", tags: ["کیف", "مجلسی"] 
  },
  { 
    id: 102, name: "کیف چرم مشهد (شعبه مرکزی)", username: "mashhadleather_bags", 
    logo: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&q=80", 
    city: "مشهد", address: "بلوار خیام، برج اداری الماس", phone: "05137112233", 
    bio: "اصالت چرم مشهد را با ما تجربه کنید. ضمانت کتبی.", followers: "120K", rating: "4.9", tags: ["کیف", "چرم"] 
  },
  { 
    id: 103, name: "دنیای کوله پشتی", username: "backpack_world_msh", 
    logo: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80", 
    city: "مشهد", address: "احمدآباد، مجتمع خورشید", phone: "05138404455", 
    bio: "انواع کوله پشتی مدرسه، کوهنوردی و دانشجویی.", followers: "28K", rating: "4.6", tags: ["کیف", "کوله پشتی"] 
  },
  { 
    id: 104, name: "کیف فانتزی پاپیون", username: "papillon_bag", 
    logo: "https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=400&h=400&fit=crop&q=80", 
    city: "مشهد", address: "قاسم‌آباد، مجتمع اکسیر", phone: "05136621100", 
    bio: "فانتزی‌ترین کیف‌های ترند روز با قیمت اقتصادی.", followers: "15K", rating: "4.4", tags: ["کیف", "فانتزی"] 
  },
  { 
    id: 105, name: "گالری کیف لوکس", username: "lux_bags_mashhad", 
    logo: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop&q=80", 
    city: "مشهد", address: "بلوار فردوسی، نبش ثمانه", phone: "05137618899", 
    bio: "واردکننده کیف‌های اورجینال از ترکیه و امارات.", followers: "62K", rating: "4.7", tags: ["کیف", "لوکس"] 
  },

  // --- TEHRAN - BAGS ---
  { 
    id: 201, name: "کیف و کفش پایتخت", username: "capital_bag_tehran", 
    logo: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop&q=80", 
    city: "تهران", address: "خیابان سپهسالار، پلاک ۱۵", phone: "02133994455", 
    bio: "بزرگترین فروشگاه کیف در بورس سپهسالار.", followers: "210K", rating: "4.7", tags: ["کیف", "کفش"] 
  },
  { 
    id: 202, name: "مزون کیف فرشته", username: "fereshteh_bags", 
    logo: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop&q=80", 
    city: "تهران", address: "خیابان فرشته، پاساژ سام سنتر", phone: "02122668899", 
    bio: "کیف‌های خاص و دست‌دوز از برندهای مطرح جهانی.", followers: "88K", rating: "5.0", tags: ["کیف", "لوکس"] 
  },
  { 
    id: 203, name: "کیف چرم درسا", username: "dorsa_tehran", 
    logo: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&h=400&fit=crop&q=80", 
    city: "تهران", address: "شریعتی، بالاتر از میرداماد", phone: "02122224466", 
    bio: "داستان چرم و هنر. کالکشن جدید کیف‌های درسا.", followers: "450K", rating: "4.9", tags: ["کیف", "چرم"] 
  },
  { 
    id: 204, name: "کیف سنتی هانا", username: "hana_traditional", 
    logo: "https://images.unsplash.com/photo-1524498250423-b943968bb482?w=400&h=400&fit=crop&q=80", 
    city: "تهران", address: "بازار تجریش، پلاک ۱۲", phone: "02122718800", 
    bio: "تلفیق هنر سنتی و مدرن در طراحی کیف‌های پارچه‌ای.", followers: "34K", rating: "4.5", tags: ["کیف", "سنتی"] 
  },

  // --- ISFAHAN - BAGS ---
  { 
    id: 301, name: "گالری کیف پارس", username: "pars_bag_isfahan", 
    logo: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop&q=80", 
    city: "اصفهان", address: "خیابان نظر میانی، مجتمع مریم", phone: "03136224411", 
    bio: "ارائه دهنده کیف‌های زنانه با تنوع رنگی بی‌نظیر.", followers: "25K", rating: "4.6", tags: ["کیف"] 
  },
  { 
    id: 302, name: "کیف و کفش خورشید", username: "sun_shoes_bag", 
    logo: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop&q=80", 
    city: "اصفهان", address: "چهارباغ عباسی، پاساژ هشت بهشت", phone: "03132228800", 
    bio: "ست‌های کیف و کفش مجلسی برای بانوان اصفهانی.", followers: "42K", rating: "4.7", tags: ["کیف", "کفش"] 
  },
  { 
    id: 303, name: "چرم اصفهان", username: "isfahan_leather", 
    logo: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&q=80", 
    city: "اصفهان", address: "میدان نقش جهان، بازار مسگرها", phone: "03132215566", 
    bio: "کیف‌های چرم تمام دست‌دوز با هنر دست استادکاران اصفهانی.", followers: "12K", rating: "4.9", tags: ["کیف", "چرم"] 
  },

  // --- SHIRAZ - BAGS ---
  { 
    id: 401, name: "کیف شیراز مُد", username: "shiraz_mod_bag", 
    logo: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop&q=80", 
    city: "شیراز", address: "خیابان عفیف آباد، مجتمع ستاره", phone: "07136280011", 
    bio: "جدیدترین مدل‌های کیف دستی و دوشی زنانه.", followers: "38K", rating: "4.7", tags: ["کیف"] 
  },
  { 
    id: 402, name: "گالری کیف مریم", username: "maryam_bag_shiraz", 
    logo: "https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=400&h=400&fit=crop&q=80", 
    city: "شیراز", address: "بلوار ستارخان، مجتمع هامون", phone: "07136267788", 
    bio: "تخصصی‌ترین مرکز کیف‌های مجلسی و شیک شیراز.", followers: "52K", rating: "4.8", tags: ["کیف", "مجلسی"] 
  },
  { 
    id: 403, name: "کیف اسپرت آناهیتا", username: "anahita_sport", 
    logo: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80", 
    city: "شیراز", address: "معالی آباد، مجتمع آفتاب", phone: "07136345566", 
    bio: "کیف‌های اسپرت، ساک ورزشی و کوله پشتی.", followers: "21K", rating: "4.5", tags: ["کیف", "اسپرت"] 
  },

  // --- OTHER CATEGORIES (TEHRAN) ---
  { 
    id: 205, name: "آرایشی سفیر", username: "safir_cosmetic", 
    logo: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop&q=80", 
    city: "تهران", address: "بلوار آفریقا، خیابان تابان", phone: "0211578", 
    bio: "فروشگاه زنجیره‌ای محصولات آرایشی و عطر.", followers: "850K", rating: "4.9", tags: ["آرایشی", "لوازم آرایشی"] 
  }
];

// --- HELPER COMPONENTS ---

const Header = ({ title, onBack, onHome, showBack = true }) => (
  <div className="bg-white p-5 shadow-sm sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 px-6">
    {showBack ? (
      <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
        <ArrowLeft className="w-6 h-6 text-slate-800" />
      </button>
    ) : <div className="w-10" />}
    <h2 className="text-xl text-slate-800" style={{ fontFamily: 'Lalezar' }}>{title}</h2>
    <button onClick={onHome} className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
      <Menu className="w-6 h-6 text-slate-800" />
    </button>
  </div>
);

const SearchScreen = ({ city, setCity, product, setProduct, onSearch, loading }) => (
  <div className="flex flex-col h-full bg-white animate-fadeIn">
    <div className="flex-1 flex flex-col justify-center px-10 space-y-12 pb-20">
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-[2.5rem] mx-auto shadow-2xl flex items-center justify-center mb-6 ring-4 ring-white">
          <Instagram className="text-white w-12 h-12" />
        </div>
        <h1 className="text-4xl text-slate-900 mb-2" style={{ fontFamily: 'Lalezar' }}>هوشمند پیج</h1>
        <p className="text-slate-400 text-sm" style={{ fontFamily: 'Vazirmatn' }}>بانک جامع فروشگاه‌های اینستاگرامی</p>
      </div>

      <div className="space-y-5" dir="rtl">
        <div className="relative">
          <select 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-100 focus:border-purple-500 rounded-2xl p-5 text-slate-800 appearance-none font-medium text-right shadow-sm outline-none transition-all pr-12"
            style={{ fontFamily: 'Vazirmatn' }}
          >
            <option value="">انتخاب شهر...</option>
            {IRAN_CITIES.map((c, idx) => <option key={idx} value={c}>{c}</option>)}
          </select>
          <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        </div>

        <div className="relative">
          <input 
            type="text" 
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="چه محصولی؟ (کیف، لباس...)"
            className="w-full bg-slate-50 border-2 border-slate-100 focus:border-purple-500 rounded-2xl p-5 text-slate-800 shadow-sm text-right outline-none transition-all pr-12"
            style={{ fontFamily: 'Vazirmatn' }}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        </div>

        <button 
          onClick={onSearch}
          disabled={loading}
          className="w-full bg-slate-900 text-white p-5 rounded-2xl shadow-xl hover:bg-black active:scale-[0.97] transition-all flex items-center justify-center gap-3 mt-4"
        >
          {loading ? (
            <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <span className="text-xl" style={{ fontFamily: 'Lalezar' }}>شروع جستجو</span>
          )}
        </button>
      </div>
    </div>
  </div>
);

const ResultsScreen = ({ results, city, product, onBack, onSelect, onHome }) => (
  <div className="flex flex-col h-full bg-slate-50 animate-fadeIn">
    <Header title="نتایج جستجو" onBack={onBack} onHome={onHome} />
    
    <div className="bg-purple-600 p-4 text-white text-center shadow-lg" dir="rtl">
      <p className="text-sm opacity-90" style={{ fontFamily: 'Vazirmatn' }}>نمایش فروشگاه‌های <span className="font-bold underline">{product}</span> در <span className="font-bold underline">{city}</span></p>
      <p className="text-xs mt-1 font-bold">{results.length} مورد معتبر یافت شد</p>
    </div>

    <div className="flex-1 overflow-y-auto p-4 space-y-4 pt-6">
      {results.length === 0 ? (
        <div className="text-center mt-32 text-slate-400 px-10" dir="rtl">
           <Search className="w-16 h-16 mx-auto mb-4 opacity-20" />
           <p className="text-lg font-bold text-slate-600" style={{ fontFamily: 'Vazirmatn' }}>متأسفانه موردی یافت نشد!</p>
           <p className="text-xs mt-2 leading-6">دیتابیس ما فعلاً برای شهرهای تهران، مشهد، اصفهان و شیراز در دسته "کیف" تکمیل است. کلمات دیگر را امتحان کنید.</p>
        </div>
      ) : (
        results.map(item => (
          <div 
            key={item.id} 
            onClick={() => onSelect(item)}
            className="bg-white p-4 rounded-[2rem] flex items-center justify-between group cursor-pointer border border-slate-100 hover:border-purple-300 transition-all shadow-sm active:scale-[0.98]"
            dir="rtl"
          >
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
                <img 
                  src={item.logo} 
                  className="w-full h-full rounded-full border-2 border-white object-cover bg-white shadow-inner" 
                  alt={item.name}
                />
              </div>
              <div className="text-right space-y-1">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-slate-900 text-base" style={{ fontFamily: 'Vazirmatn' }}>{item.name}</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-500 fill-current" />
                </div>
                <p className="text-xs text-purple-600 font-mono font-bold tracking-tight">@{item.username}</p>
                <div className="flex items-center gap-3 mt-1">
                   <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-full">
                     <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                     <span className="text-[10px] text-yellow-700 font-bold">{item.rating}</span>
                   </div>
                   <div className="flex items-center gap-1 text-slate-400">
                     <MapPin className="w-3 h-3" />
                     <span className="text-[10px]">{item.city}</span>
                   </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-2 rounded-full group-hover:bg-purple-100 transition-colors">
              <ChevronRight className="w-6 h-6 text-slate-300 rotate-180 group-hover:text-purple-500" />
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);

const DetailsScreen = ({ page, onBack, onHome }) => {
  const handleCall = () => window.open(`tel:${page.phone}`);
  const handleMap = () => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${page.city} ${page.address}`)}`);

  return (
    <div className="flex flex-col h-full bg-white animate-fadeIn">
      <Header title="مشخصات فروشگاه" onBack={onBack} onHome={onHome} />

      <div className="flex-1 overflow-y-auto pb-10">
        {/* Profile Card */}
        <div className="flex flex-col items-center py-10 px-6 bg-slate-50 rounded-b-[3rem] shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-200/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
          
          <div className="p-1 rounded-[3rem] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 mb-5 shadow-2xl relative z-10">
            <img 
                src={page.logo} 
                className="w-36 h-36 rounded-[2.9rem] border-4 border-white object-cover bg-white" 
                alt="logo" 
            />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 z-10" style={{ fontFamily: 'Vazirmatn' }}>{page.name}</h1>
          <p className="text-purple-600 font-mono text-base mt-1 font-bold z-10">@{page.username}</p>
          
          <div className="flex gap-10 mt-8 relative z-10" dir="rtl">
            <div className="flex flex-col items-center bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-1 text-slate-900 font-bold text-lg">
                <Users className="w-4 h-4 text-blue-500" />
                <span>{page.followers}</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5" style={{ fontFamily: 'Vazirmatn' }}>مخاطب</span>
            </div>
            <div className="flex flex-col items-center bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-1 text-slate-900 font-bold text-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span>{page.rating}</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5" style={{ fontFamily: 'Vazirmatn' }}>امتیاز کاربران</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-6" dir="rtl">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-800 pr-2 border-r-4 border-purple-500" style={{ fontFamily: 'Vazirmatn' }}>درباره فعالیت</h4>
            <div className="bg-slate-50 p-6 rounded-3xl">
              <p className="text-sm text-slate-700 leading-8 text-justify" style={{ fontFamily: 'Vazirmatn' }}>{page.bio}</p>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-start gap-4 bg-slate-50 p-5 rounded-2xl">
                <div className="p-3 bg-white rounded-xl shadow-sm"><MapPin className="w-5 h-5 text-red-500" /></div>
                <div className="text-right">
                   <p className="text-[10px] text-slate-400 mb-1" style={{ fontFamily: 'Vazirmatn' }}>آدرس دقیق</p>
                   <p className="text-sm text-slate-800 font-bold" style={{ fontFamily: 'Vazirmatn' }}>{page.city} - {page.address}</p>
                </div>
             </div>

             <div className="flex items-start gap-4 bg-slate-50 p-5 rounded-2xl">
                <div className="p-3 bg-white rounded-xl shadow-sm"><Phone className="w-5 h-5 text-green-500" /></div>
                <div className="text-right">
                   <p className="text-[10px] text-slate-400 mb-1" style={{ fontFamily: 'Vazirmatn' }}>شماره تماس</p>
                   <p className="text-sm text-slate-800 font-bold font-mono tracking-widest">{page.phone}</p>
                </div>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-2">
             <button onClick={handleCall} className="bg-green-600 text-white p-5 rounded-2xl shadow-lg flex flex-col items-center gap-2 active:scale-95 transition-all hover:bg-green-700">
                <Phone className="w-6 h-6" />
                <span className="text-xs font-bold" style={{ fontFamily: 'Vazirmatn' }}>تماس فوری</span>
             </button>
             <button onClick={handleMap} className="bg-blue-600 text-white p-5 rounded-2xl shadow-lg flex flex-col items-center gap-2 active:scale-95 transition-all hover:bg-blue-700">
                <Navigation className="w-6 h-6" />
                <span className="text-xs font-bold" style={{ fontFamily: 'Vazirmatn' }}>مسیریابی</span>
             </button>
          </div>

          <button 
            onClick={() => window.open(`https://instagram.com/${page.username}`)} 
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 text-white p-6 rounded-3xl shadow-xl flex items-center justify-center gap-4 hover:opacity-95 active:scale-95 transition-all mt-4"
          >
            <Instagram className="w-10 h-10" />
            <div className="text-right">
               <p className="text-[10px] opacity-80" style={{ fontFamily: 'Vazirmatn' }}>مشاهده محصولات در</p>
               <p className="text-2xl" style={{ fontFamily: 'Lalezar' }}>اینستاگرام</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function InstagramSearchApp() {
  const [screen, setScreen] = useState('search');
  const [city, setCity] = useState('');
  const [product, setProduct] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Lalezar&family=Vazirmatn:wght@400;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const handleSearch = () => {
    if (!city || !product) return;
    setLoading(true);
    
    // Simulate API Fetch Delay
    setTimeout(() => {
      const term = product.trim().toLowerCase();
      const filtered = MOCK_DATABASE.filter(item => 
        item.city === city && 
        (item.name.toLowerCase().includes(term) || item.tags.some(t => t.includes(term)))
      );
      setResults(filtered);
      setLoading(false);
      setScreen('results');
    }, 1000);
  };

  const handleHome = () => {
    setScreen('search');
    setResults([]);
    setSelected(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-2 sm:p-4">
      {/* Phone Case UI */}
      <div className="w-full max-w-md h-[880px] bg-white rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] overflow-hidden relative border-[12px] border-slate-900 ring-4 ring-white/20">
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-8 bg-slate-900 rounded-b-3xl z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-white/10 rounded-full"></div>
        </div>

        {/* Screen Content */}
        <div className="h-full w-full bg-white relative">
          {screen === 'search' && (
            <SearchScreen 
              city={city} setCity={setCity} 
              product={product} setProduct={setProduct} 
              onSearch={handleSearch} loading={loading} 
            />
          )}
          {screen === 'results' && (
            <ResultsScreen 
              results={results} city={city} product={product} 
              onBack={() => setScreen('search')} 
              onHome={handleHome}
              onSelect={(p) => { setSelected(p); setScreen('details'); }} 
            />
          )}
          {screen === 'details' && (
            <DetailsScreen 
              page={selected} 
              onBack={() => setScreen('results')} 
              onHome={handleHome} 
            />
          )}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900/10 rounded-full z-40"></div>
      </div>
    </div>
  );
}