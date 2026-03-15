'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  ShoppingBag,
  X,
  Wheat,
  Cookie,
  Candy,
  Cake,
  UtensilsCrossed,
  IceCreamCone,
  Sparkles,
  ChevronDown,
  LayoutGrid,
  List,
  ArrowRight,
  ArrowLeft,
  Star,
  Truck,
  Clock,
  BadgeCheck,
  Phone,
  ChefHat,
} from 'lucide-react';
import { ProductCard } from './ProductCard';
import { CartDrawer } from './CartDrawer';
import { QuickViewModal } from './QuickViewModal';
import { WheatIcon } from './BakeryDecorations';
import type { Project, Service, Locale } from '@/lib/types';

export interface CartItem {
  product: Project;
  quantity: number;
}

interface ShopPageProps {
  locale: Locale;
  products: Project[];
  services: Service[];
  dict: any;
  pagesContent: any;
}

const serviceIconMap: Record<string, React.ElementType> = {
  Wheat, Cookie, Candy, Cake, UtensilsCrossed, IceCreamCone,
};

type SortOption = 'default' | 'name-asc' | 'name-desc' | 'newest';

export function ShopPage({ locale, products, services, dict, pagesContent }: ShopPageProps) {
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const lang = locale as 'ar' | 'en';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Project | null>(null);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const visibleProducts = products.filter(p => p.visible);
  const visibleServices = services.filter(s => s.visible);

  const categories = useMemo(() => {
    const cats = visibleServices.map(s => ({
      id: s.slug,
      label: s.title[lang],
      icon: serviceIconMap[s.icon] || Sparkles,
      image: s.image,
      count: visibleProducts.filter(p =>
        p.category[lang].toLowerCase().includes(s.title[lang].toLowerCase().split(' ')[0]) ||
        s.title[lang].toLowerCase().includes(p.category[lang].toLowerCase().split(' ')[0])
      ).length,
    }));
    return [
      { id: 'all', label: isRTL ? 'جميع المنتجات' : 'All Products', icon: Sparkles, image: '', count: visibleProducts.length },
      ...cats,
    ];
  }, [visibleServices, visibleProducts, lang, isRTL]);

  const filteredProducts = useMemo(() => {
    let result = visibleProducts;
    if (activeCategory !== 'all') {
      const service = visibleServices.find(s => s.slug === activeCategory);
      if (service) {
        result = result.filter(p => {
          const catLower = p.category[lang].toLowerCase();
          const svcWords = service.title[lang].toLowerCase().split(' ');
          return svcWords.some(w => catLower.includes(w)) || catLower.includes(service.title[lang].toLowerCase());
        });
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.ar.toLowerCase().includes(q) || p.title.en.toLowerCase().includes(q) ||
        p.category.ar.toLowerCase().includes(q) || p.category.en.toLowerCase().includes(q) ||
        p.technologies.some(t => t.toLowerCase().includes(q))
      );
    }
    switch (sortBy) {
      case 'name-asc': result = [...result].sort((a, b) => a.title[lang].localeCompare(b.title[lang])); break;
      case 'name-desc': result = [...result].sort((a, b) => b.title[lang].localeCompare(a.title[lang])); break;
      case 'newest': result = [...result].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      default: result = [...result].sort((a, b) => a.sortOrder - b.sortOrder);
    }
    return result;
  }, [visibleProducts, activeCategory, searchQuery, sortBy, lang, visibleServices]);

  const addToCart = useCallback((product: Project) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) { removeFromCart(productId); return; }
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  }, [removeFromCart]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'default', label: isRTL ? 'الترتيب الافتراضي' : 'Default' },
    { value: 'name-asc', label: isRTL ? 'الاسم (أ-ي)' : 'Name (A-Z)' },
    { value: 'name-desc', label: isRTL ? 'الاسم (ي-أ)' : 'Name (Z-A)' },
    { value: 'newest', label: isRTL ? 'الأحدث' : 'Newest' },
  ];

  const anim = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'none' : 'translateY(20px)',
    transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });

  /* Daily specials — pick indices 0, 2, 4 from filtered products or first 3 */
  const specialIndices = [0, 2, 4];
  const dailySpecials = specialIndices
    .map(i => filteredProducts[i])
    .filter(Boolean)
    .slice(0, 3);

  /* Reviews data */
  const reviews = isRTL
    ? [
        { initials: 'م ع', name: 'محمد العلي', color: 'bg-amber-500', text: 'أفضل خبز في الرياض! طازج كل يوم والطعم لا يُقاوم. أنصح الجميع بتجربة خبزهم العربي.' },
        { initials: 'س ر', name: 'سارة الراشد', color: 'bg-rose-500', text: 'تجربة رائعة من أول زيارة. الحلويات طازجة والخدمة ممتازة. أصبحت عميلة دائمة.' },
        { initials: 'أ خ', name: 'أحمد الخالدي', color: 'bg-orange-500', text: 'التوصيل سريع جداً والمنتجات تصل طازجة. طلبت كيك لمناسبة وكان فوق التوقعات.' },
      ]
    : [
        { initials: 'MK', name: 'Mark K.', color: 'bg-amber-500', text: 'The best artisan bread in the city! Fresh every single day with incredible flavor. Their Arabic bread is a must-try.' },
        { initials: 'SJ', name: 'Sarah J.', color: 'bg-rose-500', text: 'Amazing experience from the first visit. Fresh pastries and excellent service. I became a regular customer instantly.' },
        { initials: 'AH', name: 'Ahmed H.', color: 'bg-orange-500', text: 'Lightning-fast delivery and everything arrives fresh. Ordered a cake for a celebration — it exceeded all expectations.' },
      ];

  return (
    <div data-theme="bakery-gold">
      {/* ═══════════ HERO — SPLIT LAYOUT ═══════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/80 via-orange-50/40 to-transparent dark:from-amber-950/30 dark:via-amber-900/10 dark:to-transparent bakery-grain">
        {/* Warm decorative blobs */}
        <div className="absolute -top-40 -end-40 w-[600px] h-[600px] bg-gradient-to-br from-amber-300/[0.12] to-orange-400/[0.05] rounded-full blur-[140px]" />
        <div className="absolute -bottom-40 -start-40 w-[500px] h-[500px] bg-gradient-to-tr from-orange-300/[0.08] to-transparent rounded-full blur-[120px]" />

        <div className="container-premium relative z-10 pt-10 pb-6 lg:pt-16 lg:pb-10">
          {/* Split hero: text left, image right */}
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14 mb-10">
            {/* Left — Text side */}
            <div className="flex-1 text-center lg:text-start" style={anim(0.05)}>
              {/* Badge */}
              <span className="badge-glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 mb-5">
                <ChefHat size={13} />
                {isRTL ? 'صنع بحب منذ ١٩٨٥' : 'Crafted with Love Since 1985'}
              </span>

              {/* Decorative wheat accent */}
              <div className="flex items-center gap-3 justify-center lg:justify-start mb-3" style={anim(0.08)}>
                <WheatIcon size={20} className="text-amber-500/60" />
                <div className="h-px w-16 bg-gradient-to-r from-amber-400/60 to-transparent" />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mb-4" style={anim(0.1)}>
                <span className="gradient-text glow-text">{pagesContent.projects.title[lang]}</span>
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-6" style={anim(0.14)}>
                {pagesContent.projects.subtitle[lang]}
              </p>

              <div style={anim(0.18)}>
                <button
                  onClick={() => document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-press inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <ShoppingBag size={17} />
                  {isRTL ? 'تسوّق الآن' : 'Shop Now'}
                  <Arrow size={15} />
                </button>
              </div>
            </div>

            {/* Right — Hero image */}
            <div className="flex-shrink-0 w-full max-w-sm lg:max-w-md xl:max-w-lg" style={anim(0.15)}>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-amber-900/20 border-2 border-amber-200/20">
                <Image
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=400&q=60"
                  alt={isRTL ? 'مخبوزات طازجة' : 'Fresh bakery goods'}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Trust strip — horizontal scroll */}
          <div className="overflow-x-auto hide-scrollbar" style={anim(0.22)}>
            <div className="flex items-center justify-start lg:justify-center gap-3 sm:gap-4 pb-2 min-w-max px-1">
              {[
                { icon: BadgeCheck, text: isRTL ? 'مكونات طبيعية ١٠٠٪' : '100% Natural', color: 'text-green-500', bg: 'bg-green-500/10' },
                { icon: Clock, text: isRTL ? 'طازج يومياً' : 'Fresh Daily', color: 'text-amber-600', bg: 'bg-amber-600/10' },
                { icon: Truck, text: isRTL ? 'توصيل سريع' : 'Fast Delivery', color: 'text-blue-500', bg: 'bg-blue-500/10' },
                { icon: Star, text: isRTL ? '+٥٠,٠٠٠ عميل' : '50,000+ Customers', color: 'text-amber-500', bg: 'bg-amber-500/10' },
                { icon: ChefHat, text: isRTL ? '٣٩ سنة خبرة' : '39 Years Heritage', color: 'text-rose-500', bg: 'bg-rose-500/10' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-card/60 backdrop-blur-sm border border-border/40 shadow-sm">
                  <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center`}>
                    <item.icon size={16} className={item.color} />
                  </div>
                  <span className="text-xs font-semibold text-foreground/80 whitespace-nowrap">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Warm divider */}
        <div className="warm-divider" />
      </section>

      {/* ═══════════ DAILY SPECIALS ═══════════ */}
      {dailySpecials.length > 0 && (
        <section className="py-8 lg:py-12 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent dark:via-amber-950/10">
          <div className="container-premium">
            <div className="flex items-center gap-3 mb-6" style={anim(0.1)}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                  {isRTL ? 'عروض اليوم' : 'Daily Specials'}
                </h2>
                <p className="text-xs text-muted-foreground">{isRTL ? 'عروض لفترة محدودة' : 'Limited time offers'}</p>
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2">
              {dailySpecials.map((product, idx) => (
                <div
                  key={product.id}
                  className="relative flex-shrink-0 snap-start w-[85vw] sm:w-[340px] h-48 rounded-2xl overflow-hidden group cursor-pointer"
                  style={anim(0.15 + idx * 0.08)}
                  onClick={() => setQuickViewProduct(product)}
                >
                  <Image
                    src={product.coverImage}
                    alt={product.title[lang]}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 85vw, 340px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Special badge */}
                  <div className="absolute top-3 start-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg">
                      <Star size={10} />
                      {isRTL ? 'عرض خاص' : 'Special'}
                    </span>
                  </div>

                  {/* Content overlay */}
                  <div className="absolute bottom-0 start-0 end-0 p-4">
                    <h3 className="text-base font-bold text-white mb-1.5 line-clamp-1">{product.title[lang]}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-white/50 text-xs line-through">
                          {isRTL ? '٥٩ ر.س' : '59 SAR'}
                        </span>
                        <span className="text-amber-400 text-sm font-extrabold">
                          {isRTL ? '٣٩ ر.س' : '39 SAR'}
                        </span>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="btn-press px-4 py-1.5 rounded-xl text-[11px] font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 shadow-lg hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300"
                      >
                        {isRTL ? 'اطلب الآن' : 'Order Now'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="warm-divider mt-8" />
        </section>
      )}

      {/* ═══════════ CATEGORY CAROUSEL ═══════════ */}
      <section className="py-6 lg:py-8">
        <div className="container-premium" style={anim(0.1)}>
          <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory px-1">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group relative flex-shrink-0 snap-start flex flex-col items-center rounded-2xl border-2 transition-all duration-300 min-w-[110px] p-4 ${
                    isActive
                      ? 'border-amber-500 bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/30 scale-[1.03]'
                      : 'border-amber-200/60 dark:border-amber-800/40 bg-white/60 dark:bg-card hover:border-amber-400/60 hover:shadow-md hover:shadow-amber-500/10'
                  }`}
                >
                  {/* Icon circle */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-2.5 transition-colors duration-300 ${
                    isActive
                      ? 'bg-white/20'
                      : 'bg-amber-500/10 group-hover:bg-amber-500/15'
                  }`}>
                    <Icon size={28} className={isActive ? 'text-white' : 'text-amber-600 dark:text-amber-400'} />
                  </div>

                  {/* Label */}
                  <span className={`text-[11px] font-bold block leading-tight text-center ${isActive ? 'text-white' : 'text-foreground'}`}>
                    {cat.label}
                  </span>
                  <span className={`text-[9px] font-semibold mt-1 block ${
                    isActive ? 'text-white/70' : 'text-muted-foreground'
                  }`}>
                    {cat.count} {isRTL ? 'منتج' : 'items'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ STICKY TOOLBAR ═══════════ */}
      <section className="sticky top-[64px] z-40 bg-background/85 backdrop-blur-xl border-b border-border/40">
        <div className="container-premium py-3">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-amber-500/60" />
              <input
                type="text"
                placeholder={isRTL ? 'ابحث في منتجاتنا...' : 'Search our products...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full ps-10 pe-10 py-2.5 rounded-xl bg-card border border-border/60 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-amber-400/30 focus:border-amber-400/50 transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative hidden sm:block">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none ps-3 pe-8 py-2.5 rounded-xl bg-card border border-border/60 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-amber-400/30 cursor-pointer"
              >
                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute end-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>

            {/* View toggle */}
            <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-card border border-border/60">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
                <LayoutGrid size={16} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
                <List size={16} />
              </button>
            </div>

            {/* Mobile filter */}
            <button onClick={() => setShowMobileFilter(!showMobileFilter)} className="sm:hidden p-2.5 rounded-xl bg-card border border-border/60 text-muted-foreground hover:text-foreground">
              <SlidersHorizontal size={16} />
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300"
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -end-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce-in badge-pulse shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {showMobileFilter && (
            <div className="mt-3 sm:hidden">
              <select value={sortBy} onChange={(e) => { setSortBy(e.target.value as SortOption); setShowMobileFilter(false); }}
                className="w-full appearance-none ps-3 pe-8 py-2.5 rounded-xl bg-card border border-border/60 text-sm font-medium text-foreground">
                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════ RESULTS INFO ═══════════ */}
      <section className="py-3">
        <div className="container-premium">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {isRTL ? `عرض ${filteredProducts.length} من ${visibleProducts.length} منتج` : `Showing ${filteredProducts.length} of ${visibleProducts.length} products`}
            </p>
            {searchQuery && (
              <button onClick={() => { setSearchQuery(''); setActiveCategory('all'); }} className="text-xs text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 font-semibold">
                {isRTL ? 'مسح البحث' : 'Clear search'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════ PRODUCTS GRID ═══════════ */}
      <section id="products-grid" className="pb-12 lg:pb-20">
        <div className="container-premium">
          {filteredProducts.length > 0 ? (
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6'
                : 'flex flex-col gap-4'
            }>
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  viewMode={viewMode}
                  index={idx}
                  onAddToCart={addToCart}
                  onQuickView={setQuickViewProduct}
                  dict={dict}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 rounded-3xl bg-amber-500/10 flex items-center justify-center mx-auto mb-5">
                <WheatIcon size={40} className="text-amber-500/40" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{isRTL ? 'لا توجد منتجات' : 'No products found'}</h3>
              <p className="text-sm text-muted-foreground mb-5">{isRTL ? 'جرّب تغيير معايير البحث' : 'Try adjusting your search criteria'}</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                className="btn-press inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-semibold shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 transition-all">
                {isRTL ? 'عرض جميع المنتجات' : 'Show all products'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE US ═══════════ */}
      <section className="py-10 lg:py-16 bg-gradient-to-b from-amber-50/50 to-orange-50/30 dark:from-amber-950/20 dark:to-transparent">
        <div className="container-premium">
          <div className="text-center mb-8" style={anim(0.05)}>
            <div className="flex items-center justify-center gap-2 mb-3">
              <WheatIcon size={18} className="text-amber-500/50 scale-x-[-1]" />
              <ChefHat size={20} className="text-amber-600" />
              <WheatIcon size={18} className="text-amber-500/50" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2">
              {isRTL ? 'لماذا تختارنا؟' : 'Why Choose Us?'}
            </h2>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              {isRTL ? 'نلتزم بأعلى معايير الجودة في كل منتج نقدمه' : 'We are committed to the highest quality standards in every product we offer'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {[
              {
                icon: Clock,
                color: 'text-amber-600 dark:text-amber-400',
                bg: 'bg-amber-500/10',
                title: isRTL ? 'طازج يومياً' : 'Fresh Daily',
                desc: isRTL ? 'نخبز منتجاتنا طازجة كل صباح لنضمن أفضل مذاق وجودة لعملائنا' : 'We bake fresh every morning to ensure the best taste and quality for our customers',
              },
              {
                icon: Sparkles,
                color: 'text-emerald-600 dark:text-emerald-400',
                bg: 'bg-emerald-500/10',
                title: isRTL ? 'مكونات طبيعية' : '100% Natural',
                desc: isRTL ? 'نستخدم مكونات طبيعية بالكامل بدون مواد حافظة أو ألوان صناعية' : 'We use completely natural ingredients with no preservatives or artificial colors',
              },
              {
                icon: Star,
                color: 'text-orange-600 dark:text-orange-400',
                bg: 'bg-orange-500/10',
                title: isRTL ? '٣٩ سنة خبرة' : '39 Years Experience',
                desc: isRTL ? 'خبرة تمتد لأكثر من ثلاثة عقود في صناعة أجود المخبوزات والحلويات' : 'Over three decades of heritage crafting the finest baked goods and pastries',
              },
              {
                icon: Truck,
                color: 'text-amber-700 dark:text-amber-300',
                bg: 'bg-amber-500/10',
                title: isRTL ? 'توصيل سريع' : 'Fast Delivery',
                desc: isRTL ? 'توصيل في نفس اليوم لجميع أحياء الرياض مع الحفاظ على جودة المنتجات' : 'Same-day delivery to all Riyadh neighborhoods while maintaining product quality',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bakery-card rounded-2xl border border-amber-200/40 dark:border-amber-800/30 bg-white/60 dark:bg-card p-6 text-center hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-400/50 transition-all duration-300"
                style={anim(0.1 + i * 0.06)}
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon size={26} className={feature.color} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CUSTOMER REVIEWS ═══════════ */}
      <section className="py-8 lg:py-12 bg-gradient-to-b from-orange-50/40 to-amber-50/30 dark:from-amber-950/15 dark:to-transparent">
        <div className="container-premium">
          <div className="text-center mb-6" style={anim(0.05)}>
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400/60" />
              <Star size={16} className="text-amber-500" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400/60" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mb-1">
              {isRTL ? 'ماذا يقول عملاؤنا' : 'What Our Customers Say'}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isRTL ? 'آراء حقيقية من عملاء حقيقيين' : 'Real reviews from real customers'}
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="flex-shrink-0 snap-start w-[85vw] sm:w-[320px] bakery-card rounded-2xl border border-amber-200/50 dark:border-amber-800/30 bg-white/70 dark:bg-card p-5"
                style={anim(0.1 + i * 0.08)}
              >
                {/* Header: avatar + name */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center`}>
                    <span className="text-white text-xs font-bold">{review.initials}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{review.name}</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} size={11} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
                {/* Review text */}
                <p className="text-xs text-muted-foreground leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="warm-divider mt-8" />
      </section>

      {/* ═══════════ BAKERY CTA BANNER ═══════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-900 via-amber-800 to-orange-900 bakery-grain">
        {/* Decorative wheat pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 5 Q35 15 30 25 Q25 15 30 5\' fill=\'%23fff\' /%3E%3Cpath d=\'M30 35 Q35 45 30 55 Q25 45 30 35\' fill=\'%23fff\' /%3E%3C/svg%3E")', backgroundSize: '60px 60px' }} />
        <div className="absolute -top-20 -end-20 w-80 h-80 bg-amber-600/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -start-20 w-80 h-80 bg-orange-600/10 rounded-full blur-[100px]" />

        <div className="container-premium relative z-10 py-14 lg:py-20 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <WheatIcon size={24} className="text-amber-400" />
              <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
                {isRTL ? 'فرن الديرة' : 'Al Deera Bakery'}
              </span>
              <WheatIcon size={24} className="text-amber-400 scale-x-[-1]" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
              {isRTL ? 'اطلب الآن واستمتع بالتوصيل المجاني' : 'Order Now & Enjoy Free Delivery'}
            </h2>
            <p className="text-sm sm:text-base text-white/70 mb-8 leading-relaxed">
              {isRTL
                ? 'للطلبات فوق ٢٠٠ ريال — توصيل مجاني لجميع أحياء الرياض. اطلب عبر الواتساب أو الموقع'
                : 'For orders above 200 SAR — free delivery to all Riyadh neighborhoods'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href={`/${locale}/quote`}
                className="btn-press shine-effect inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-1 transition-all duration-300">
                <ShoppingBag size={17} />
                {isRTL ? 'اطلب الآن' : 'Order Now'}
                <Arrow size={15} />
              </Link>
              <Link href={`/${locale}/contact`}
                className="btn-press inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-bold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300">
                <Phone size={15} />
                {isRTL ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MODALS ═══ */}
      <CartDrawer items={cartItems} locale={locale} isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />
      {quickViewProduct && <QuickViewModal product={quickViewProduct} locale={locale} onClose={() => setQuickViewProduct(null)} onAddToCart={addToCart} />}

      {/* ═══ FLOATING CART (MOBILE) ═══ */}
      {totalItems > 0 && !isCartOpen && (
        <button onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 end-6 z-50 lg:hidden flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-2xl shadow-amber-500/30 hover:scale-105 transition-all duration-300">
          <ShoppingBag size={18} />
          <span className="text-sm font-bold">{totalItems}</span>
          <span className="text-xs opacity-80">{isRTL ? 'منتج' : 'items'}</span>
        </button>
      )}
    </div>
  );
}
