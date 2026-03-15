'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Eye,
  Heart,
  Star,
  Clock,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { WheatIcon } from './BakeryDecorations';
import type { Project, Locale } from '@/lib/types';

interface ProductCardProps {
  product: Project;
  locale: Locale;
  viewMode: 'grid' | 'list';
  index: number;
  onAddToCart: (product: Project) => void;
  onQuickView: (product: Project) => void;
  dict: any;
}

export function ProductCard({ product, locale, viewMode, index, onAddToCart, onQuickView }: ProductCardProps) {
  const isRTL = locale === 'ar';
  const lang = locale as 'ar' | 'en';
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const title = product.title[lang];
  const category = product.category[lang];
  const location = product.location[lang];
  const duration = product.duration[lang];
  const scope = product.scope[lang];
  const outcome = product.outcome[lang];

  const priceMatch = outcome.match(/(\d+)/);
  const price = priceMatch ? priceMatch[1] : null;
  const hasImage = product.coverImage && !product.coverImage.startsWith('/images/');

  // ─── LIST VIEW ───
  if (viewMode === 'list') {
    return (
      <div
        className="group relative flex bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-amber-400/40 hover:shadow-lg transition-all duration-400"
        style={{ animation: `fadeSlideUp 0.4s cubic-bezier(0.22,1,0.36,1) ${index * 0.05}s both` }}
      >
        <div className="relative w-44 sm:w-56 flex-shrink-0 overflow-hidden">
          {hasImage ? (
            <Image src={product.coverImage} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="224px" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-600/30 flex items-center justify-center">
              <WheatIcon size={36} className="text-amber-500/30" />
            </div>
          )}
          <div className="absolute inset-0 product-overlay z-10" />
          <div className="absolute top-2.5 start-2.5 z-20">
            <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md">{category}</span>
          </div>
          {price && (
            <div className="absolute bottom-2.5 start-2.5 z-20">
              <div className="flex items-baseline gap-1 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-md">
                <span className="text-lg font-extrabold text-white">{price}</span>
                <span className="text-[10px] text-white/70">{isRTL ? 'ر.س' : 'SAR'}</span>
              </div>
            </div>
          )}
        </div>
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex items-start justify-between mb-1.5">
            <Link href={`/${locale}/projects/${product.slug}`}>
              <h3 className="text-sm font-bold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">{title}</h3>
            </Link>
            <button onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
              className={`p-1.5 rounded-full transition-colors flex-shrink-0 ms-2 ${isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-400'}`}>
              <Heart size={15} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground line-clamp-2 mb-2.5 leading-relaxed">{scope}</p>
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {product.technologies.slice(0, 4).map((tech, i) => (
              <span key={i} className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-amber-500/8 text-amber-700 dark:text-amber-400 border border-amber-500/15">{tech}</span>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-2.5">
            <span className="flex items-center gap-1"><MapPin size={11} className="text-amber-500" /> {location}</span>
            <span className="flex items-center gap-1"><Clock size={11} className="text-amber-500" /> {duration}</span>
          </div>
          <div className="flex items-center gap-2 mt-auto">
            <button onClick={() => onQuickView(product)} className="p-2 rounded-xl border border-border/60 text-muted-foreground hover:border-amber-500/40 hover:text-amber-500 transition-all">
              <Eye size={15} />
            </button>
            <button onClick={() => onAddToCart(product)}
              className="btn-press flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all duration-300">
              <ShoppingBag size={14} />
              {isRTL ? 'أضف للسلة' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── GRID VIEW ───
  return (
    <div
      className="group relative"
      style={{ animation: `fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) ${index * 0.06}s both` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bakery-card relative rounded-2xl overflow-hidden h-full flex flex-col hover:scale-[1.02] transition-transform duration-300">
        {/* ── Image ── */}
        <div className="relative h-52 overflow-hidden">
          {hasImage ? (
            <>
              {!imageLoaded && <div className="absolute inset-0 image-shimmer" />}
              <Image
                src={product.coverImage}
                alt={title}
                fill
                loading={index < 2 ? 'eager' : 'lazy'}
                className={`object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
                onLoad={() => setImageLoaded(true)}
              />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-600/30 flex items-center justify-center">
              <WheatIcon size={56} className="text-amber-500/20" />
            </div>
          )}

          {/* Warm overlay */}
          <div className="absolute inset-0 product-overlay z-10" />

          {/* Category */}
          <div className="absolute top-3 start-3 z-20">
            <span className="px-3 py-1.5 text-[10px] font-bold rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-600/25 backdrop-blur-sm">
              {category}
            </span>
          </div>

          {/* Hover actions */}
          <div className={`absolute top-3 end-3 z-20 flex flex-col gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}>
            <button onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
              className={`w-9 h-9 rounded-xl backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-lg ${
                isLiked ? 'bg-red-500 text-white scale-110' : 'bg-black/40 text-white hover:bg-red-500 hover:scale-110'
              }`}>
              <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button onClick={(e) => { e.preventDefault(); onQuickView(product); }}
              className="w-9 h-9 rounded-xl bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-amber-500 hover:scale-110 transition-all duration-300 shadow-lg">
              <Eye size={14} />
            </button>
          </div>

          {/* Price badge */}
          {price && (
            <div className="absolute bottom-3 start-3 z-20">
              <div className="flex items-baseline gap-1 px-3 py-1.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10">
                <span className="text-lg font-extrabold text-white">{price}</span>
                <span className="text-[10px] text-white/60 font-medium">{isRTL ? 'ر.س' : 'SAR'}</span>
              </div>
            </div>
          )}

          {/* Featured */}
          {product.featured && (
            <div className="absolute bottom-3 end-3 z-20">
              <span className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/90 text-white text-[10px] font-bold shadow-lg backdrop-blur-sm">
                <Star size={10} fill="currentColor" />
                {isRTL ? 'مميز' : 'Best Seller'}
              </span>
            </div>
          )}
        </div>

        {/* ── Content ── */}
        <div className="p-4 flex-1 flex flex-col">
          <Link href={`/${locale}/projects/${product.slug}`}>
            <h3 className="text-sm font-bold text-foreground mb-1.5 line-clamp-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              {title}
            </h3>
          </Link>

          <p className="text-[11px] text-muted-foreground line-clamp-2 mb-3 leading-relaxed">{scope}</p>

          {/* Ingredients */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.technologies.slice(0, 3).map((tech, i) => (
              <span key={i} className="px-2 py-0.5 text-[9px] font-semibold rounded-full bg-amber-500/8 text-amber-700 dark:text-amber-400 border border-amber-500/12">
                {tech}
              </span>
            ))}
            {product.technologies.length > 3 && (
              <span className="px-2 py-0.5 text-[9px] font-semibold rounded-full bg-muted/60 text-muted-foreground">+{product.technologies.length - 3}</span>
            )}
          </div>

          {/* Info */}
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-3">
            <span className="flex items-center gap-1"><Clock size={10} className="text-amber-500/60" /> {duration}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="flex items-center gap-1"><MapPin size={10} className="text-amber-500/60" /> {location}</span>
          </div>

          {/* Add to cart */}
          <div className="mt-auto pt-3 border-t border-border/30">
            <button onClick={() => onAddToCart(product)}
              className="btn-press w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 border-2 group/btn
                bg-amber-500/8 text-amber-700 dark:text-amber-400 border-amber-500/20
                hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-600 hover:text-white hover:border-amber-500
                hover:shadow-lg hover:shadow-amber-500/25 hover:scale-[1.02]">
              <ShoppingBag size={15} className="transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-[-8deg]" />
              {isRTL ? 'أضف للسلة' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
