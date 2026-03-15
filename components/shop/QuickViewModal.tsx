'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import {
  X, MapPin, Clock, ShoppingBag, ArrowRight, ArrowLeft,
  Star, ChefHat, Flame, BadgeCheck, Heart, Users, ExternalLink,
} from 'lucide-react';
import { WheatIcon } from './BakeryDecorations';
import type { Project, Locale } from '@/lib/types';

interface QuickViewModalProps {
  product: Project;
  locale: Locale;
  onClose: () => void;
  onAddToCart: (product: Project) => void;
}

export function QuickViewModal({ product, locale, onClose, onAddToCart }: QuickViewModalProps) {
  const [visible, setVisible] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const isRTL = locale === 'ar';
  const lang = locale as 'ar' | 'en';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const title = product.title[lang];
  const category = product.category[lang];
  const location = product.location[lang];
  const duration = product.duration[lang];
  const scope = product.scope[lang];
  const challenge = product.challenge[lang];
  const solution = product.solution[lang];
  const outcome = product.outcome[lang];
  const clientType = product.clientType[lang];

  const allImages = [product.coverImage, ...product.galleryImages].filter(Boolean);
  const hasImage = product.coverImage && !product.coverImage.startsWith('/images/');
  const priceMatch = outcome.match(/(\d+)/);
  const price = priceMatch ? priceMatch[1] : null;

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);
  useEffect(() => {
    document.body.classList.add('overflow-hidden');
    return () => { document.body.classList.remove('overflow-hidden'); };
  }, []);
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300" style={{ opacity: visible ? 1 : 0 }} onClick={onClose} />

      <div className="relative max-w-3xl w-full max-h-[92vh] overflow-y-auto rounded-3xl bg-card/98 backdrop-blur-xl border border-border/50 shadow-2xl transition-all duration-400"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(12px)' }}>

        <button onClick={onClose}
          className="absolute top-4 end-4 z-30 w-10 h-10 rounded-xl bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors">
          <X size={18} />
        </button>

        <div className="md:flex">
          {/* ── Image Gallery ── */}
          <div className="md:w-1/2 relative">
            <div className="relative h-[280px] sm:h-[320px] md:h-full md:min-h-[520px] overflow-hidden rounded-t-3xl md:rounded-s-3xl md:rounded-te-none">
              {hasImage ? (
                <Image src={allImages[activeImage] || product.coverImage} alt={title} fill
                  className="object-cover transition-all duration-500" sizes="(max-width:768px) 100vw, 50vw" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-700/30 flex items-center justify-center">
                  <WheatIcon size={64} className="text-amber-500/20" />
                </div>
              )}
              <div className="absolute inset-0 product-overlay" />

              <div className="absolute top-4 start-4 z-20 flex flex-wrap gap-2">
                <span className="px-3 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg">{category}</span>
                {product.featured && (
                  <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/90 text-white text-xs font-bold shadow-md">
                    <Star size={11} fill="currentColor" />{isRTL ? 'الأكثر طلباً' : 'Best Seller'}
                  </span>
                )}
              </div>

              {price && (
                <div className="absolute bottom-16 start-4 z-20">
                  <div className="flex items-baseline gap-1.5 px-4 py-2.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10">
                    <span className="text-xs text-white/60">{isRTL ? 'يبدأ من' : 'From'}</span>
                    <span className="text-2xl font-extrabold text-white">{price}</span>
                    <span className="text-xs text-white/60">{isRTL ? 'ر.س' : 'SAR'}</span>
                  </div>
                </div>
              )}

              <div className="absolute bottom-16 end-4 z-20">
                <button onClick={() => setIsLiked(!isLiked)}
                  className={`w-11 h-11 rounded-xl backdrop-blur-md flex items-center justify-center transition-all shadow-lg ${
                    isLiked ? 'bg-red-500 text-white scale-110' : 'bg-black/40 text-white hover:bg-red-500'
                  }`}>
                  <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="absolute bottom-3 start-0 end-0 z-20 px-4">
                  <div className="flex gap-2 justify-center">
                    {allImages.slice(0, 5).map((img, i) => (
                      <button key={i} onClick={() => setActiveImage(i)}
                        className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                          activeImage === i ? 'border-white shadow-lg scale-110' : 'border-white/30 hover:border-white/60'
                        }`}>
                        <Image src={img} alt={`${title} ${i + 1}`} width={48} height={48} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Content ── */}
          <div className="md:w-1/2 p-6 sm:p-8 flex flex-col">
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mb-3">{title}</h2>

            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/50 text-xs font-medium border border-border/30">
                <MapPin size={13} className="text-amber-500" />{location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/50 text-xs font-medium border border-border/30">
                <Clock size={13} className="text-amber-500" />{duration}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/50 text-xs font-medium border border-border/30">
                <Users size={13} className="text-amber-500" />{clientType}
              </span>
            </div>

            {/* Details sections */}
            {[
              { icon: ChefHat, title: isRTL ? 'المكونات' : 'Ingredients', text: scope },
              { icon: Flame, title: isRTL ? 'ما يميزه' : 'What Makes It Special', text: challenge },
              { icon: BadgeCheck, title: isRTL ? 'طريقة التحضير' : 'Preparation', text: solution },
            ].map((section, i) => (
              <div key={i} className="mb-4">
                <h4 className="flex items-center gap-2 text-xs font-bold text-foreground mb-1.5">
                  <section.icon size={14} className="text-amber-500" />{section.title}
                </h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed ps-6">{section.text}</p>
              </div>
            ))}

            {/* Ingredients tags */}
            {product.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5">
                {product.technologies.map((tech, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-amber-500/8 text-orange-600 dark:text-amber-400 border border-amber-500/15">
                    <Flame size={8} />{tech}
                  </span>
                ))}
              </div>
            )}

            {/* Price box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/8 to-orange-600/5 border border-amber-500/15 mb-5">
              <h4 className="text-xs font-bold text-foreground mb-1.5">{isRTL ? 'السعر والتوفر' : 'Price & Availability'}</h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{outcome}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 mt-auto">
              <button onClick={() => { onAddToCart(product); onClose(); }}
                className="btn-press shine-effect flex-1 inline-flex items-center justify-center gap-2 text-sm font-bold px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:-translate-y-0.5 shadow-lg shadow-amber-500/25 transition-all duration-300">
                <ShoppingBag size={17} />{isRTL ? 'أضف للسلة' : 'Add to Cart'}
              </button>
              <Link href={`/${locale}/projects/${product.slug}`}
                className="btn-press inline-flex items-center justify-center gap-2 text-sm font-bold px-6 py-3.5 rounded-xl border-2 border-border text-foreground hover:border-amber-500 hover:text-amber-500 hover:-translate-y-0.5 transition-all duration-300">
                <ExternalLink size={14} />{isRTL ? 'التفاصيل' : 'Details'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
