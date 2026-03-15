'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import {
  X, Minus, Plus, Trash2, ShoppingBag, MessageCircle,
  ArrowRight, ArrowLeft, Sparkles, Package, ChefHat,
} from 'lucide-react';
import { WheatIcon } from './BakeryDecorations';
import type { Locale } from '@/lib/types';
import type { CartItem } from './ShopPage';

interface CartDrawerProps {
  items: CartItem[];
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartDrawer({ items, locale, isOpen, onClose, onUpdateQuantity, onRemove }: CartDrawerProps) {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isRTL = locale === 'ar';
  const lang = locale as 'ar' | 'en';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setVisible(true));
      document.body.classList.add('overflow-hidden');
    } else {
      setVisible(false);
      document.body.classList.remove('overflow-hidden');
    }
    return () => { document.body.classList.remove('overflow-hidden'); };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const buildWhatsAppMessage = () => {
    if (items.length === 0) return '';
    const header = isRTL ? '🛒 طلب جديد من فرن الديرة:\n\n' : '🛒 New order from Al Deera Bakery:\n\n';
    const productLines = items.map(item => `• ${item.product.title[lang]} × ${item.quantity}`).join('\n');
    const footer = isRTL ? '\n\n📍 أرجو التواصل لتأكيد الطلب والتوصيل' : '\n\n📍 Please confirm order and delivery';
    return encodeURIComponent(header + productLines + footer);
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300" style={{ opacity: visible ? 1 : 0 }} onClick={onClose} />

      <div
        className={`absolute top-0 ${isRTL ? 'start-0' : 'end-0'} h-full w-full max-w-md bg-card/98 backdrop-blur-xl border-s border-border/50 shadow-2xl flex flex-col transition-transform duration-300 ease-out`}
        style={{ transform: visible ? 'translateX(0)' : isRTL ? 'translateX(-100%)' : 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border/50 bg-gradient-to-b from-amber-500/5 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/15 to-amber-600/10 flex items-center justify-center">
              <ShoppingBag size={18} className="text-amber-500" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-foreground">{isRTL ? 'سلة الطلبات' : 'Your Cart'}</h2>
              <p className="text-[11px] text-muted-foreground">{items.length} {isRTL ? 'منتجات' : 'items'}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-24 h-24 rounded-3xl bg-amber-500/8 flex items-center justify-center mb-5">
                <WheatIcon size={40} className="text-amber-500/30" />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-2">{isRTL ? 'السلة فارغة' : 'Cart is empty'}</h3>
              <p className="text-xs text-muted-foreground mb-5">{isRTL ? 'أضف بعض المنتجات الشهية' : 'Add some delicious products'}</p>
              <button onClick={onClose}
                className="btn-press inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold border border-amber-500/20 hover:bg-amber-500 hover:text-white transition-all">
                <ChefHat size={14} />
                {isRTL ? 'تصفح المنتجات' : 'Browse Products'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item, i) => {
                const title = item.product.title[lang];
                const category = item.product.category[lang];
                const hasImage = item.product.coverImage && !item.product.coverImage.startsWith('/images/');
                const priceMatch = item.product.outcome[lang].match(/(\d+)/);
                const price = priceMatch ? priceMatch[1] : null;

                return (
                  <div key={item.product.id} className="cart-item-enter flex gap-3 p-3 rounded-2xl bg-muted/30 border border-border/30 group hover:border-amber-500/20 transition-all"
                    style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 ring-1 ring-border/30">
                      {hasImage ? (
                        <Image src={item.product.coverImage} alt={title} fill className="object-cover" sizes="80px" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-amber-600/30 flex items-center justify-center">
                          <WheatIcon size={20} className="text-amber-500/30" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-foreground line-clamp-1 mb-0.5">{title}</h4>
                      <p className="text-[10px] text-muted-foreground mb-1">{category}</p>
                      {price && (
                        <div className="flex items-baseline gap-0.5 mb-2">
                          <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400">{price}</span>
                          <span className="text-[9px] text-muted-foreground">{isRTL ? 'ر.س' : 'SAR'}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5">
                          <button onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg bg-background border border-border/60 flex items-center justify-center text-muted-foreground hover:border-amber-500/40 hover:text-amber-500 transition-colors">
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-foreground">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg bg-background border border-border/60 flex items-center justify-center text-muted-foreground hover:border-amber-500/40 hover:text-amber-500 transition-colors">
                            <Plus size={12} />
                          </button>
                        </div>
                        <button onClick={() => onRemove(item.product.id)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-border/50 space-y-3 bg-gradient-to-t from-amber-500/3 to-transparent">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-bold text-foreground">{isRTL ? 'الإجمالي' : 'Total Items'}</span>
              <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
                {items.reduce((sum, item) => sum + item.quantity, 0)} {isRTL ? 'منتج' : 'items'}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground text-center">
              {isRTL ? 'سيتم تأكيد الأسعار عبر الواتساب' : 'Prices confirmed via WhatsApp'}
            </p>
            <a href={`https://wa.me/?text=${buildWhatsAppMessage()}`} target="_blank" rel="noopener noreferrer"
              className="btn-press shine-effect w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] text-white text-sm font-bold shadow-lg shadow-[#25D366]/25 hover:shadow-[#25D366]/40 hover:-translate-y-0.5 transition-all duration-300">
              <MessageCircle size={18} />
              {isRTL ? 'اطلب عبر واتساب' : 'Order via WhatsApp'}
            </a>
            <Link href={`/${locale}/quote`} onClick={onClose}
              className="btn-press w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-border/80 text-foreground text-sm font-bold hover:border-amber-500/40 hover:bg-amber-500/5 transition-all duration-300">
              {isRTL ? 'اطلب عبر الموقع' : 'Order via Website'}
              <Arrow size={14} />
            </Link>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
