import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Monitor,
  Plus,
  ShoppingBag,
  Smartphone,
  X,
} from 'lucide-react';
import {
  CAMPAIGN_COPY,
  CAMPAIGN_IMAGES,
  GIFT_SET_ITEMS,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface DeviceMockupsProps {
  onAddToBag: () => void;
  bagQuantity: number;
  onOpenBag: () => void;
}

export function DeviceMockupsSection({
  onAddToBag,
  bagQuantity,
  onOpenBag,
}: DeviceMockupsProps) {
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedRegion, setSelectedRegion] = useState<'US' | 'UK' | 'AU'>('US');

  const priceDisplay =
    selectedRegion === 'US'
      ? { reg: '$148.00', sale: '$118.40', ship: 'Free US Express Shipping' }
      : selectedRegion === 'UK'
        ? { reg: '£118.00', sale: '£94.40', ship: 'Free UK Next-Day Delivery' }
        : { reg: 'A$225.00', sale: 'A$180.00', ship: 'Free Australia Express Post' };

  return (
    <section
      id="mockups"
      className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
            07. Realistic E-Commerce &amp; Device Mockups
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-[#231B16] font-medium">
            In-situ desktop storefront and mobile social placements
          </h2>
          <p className="mt-3 text-base text-[#64544A] leading-relaxed">
            Switch between the live desktop product landing experience and mobile Instagram Story &amp;
            PDP mockups. Interactive buttons connect directly to the campaign shopping bag.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Device mockup view"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3ECE2] self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={deviceView === 'desktop'}
            onClick={() => setDeviceView('desktop')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              deviceView === 'desktop'
                ? 'bg-[#231B16] text-[#FAF7F2]'
                : 'text-[#64544A] hover:text-[#231B16]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Desktop Storefront
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deviceView === 'mobile'}
            onClick={() => setDeviceView('mobile')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              deviceView === 'mobile'
                ? 'bg-[#231B16] text-[#FAF7F2]'
                : 'text-[#64544A] hover:text-[#231B16]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile &amp; Story Mockups
          </button>
        </div>
      </div>

      {deviceView === 'desktop' ? (
        <div className="mt-10 rounded-2xl border border-[#231B16]/15 bg-white shadow-[0_18px_50px_rgba(35,27,22,0.08)] overflow-hidden">
          {/* Realistic Browser Chrome */}
          <div className="bg-[#F3ECE2] border-b border-[#231B16]/10 px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#231B16]/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#231B16]/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#231B16]/20" />
            </div>
            <div className="px-4 py-1 rounded-md bg-white/80 border border-[#231B16]/8 text-[11px] font-mono text-[#64544A] truncate max-w-sm">
              aureliabeauty.example/collections/the-glow-collection
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] text-[#64544A]">
              {(['US', 'UK', 'AU'] as const).map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-2 py-0.5 rounded font-mono cursor-pointer transition-colors ${
                    selectedRegion === region
                      ? 'bg-[#231B16] text-[#FAF7F2]'
                      : 'hover:text-[#231B16]'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          {/* Slim Promotional Top Strip (<= 40px) */}
          <div className="bg-[#231B16] text-[#FAF7F2] px-6 py-2 text-center text-xs">
            <span>{CAMPAIGN_COPY.promotionalOffer}</span>
            <span aria-hidden="true"> · </span>
            <span className="text-[#F2D2BE] font-mono">Code: {CAMPAIGN_COPY.promoCode}</span>
          </div>

          {/* Simulated Storefront Nav */}
          <div className="px-6 sm:px-10 py-4 border-b border-[#231B16]/8 flex items-center justify-between">
            <span className="font-editorial text-xl text-[#231B16] font-medium">
              Aurelia Beauty
            </span>
            <div className="hidden md:flex items-center gap-6 text-xs text-[#64544A]">
              <span>Skincare</span>
              <span className="text-[#231B16] font-medium">Gift Sets</span>
              <span>Rituals</span>
              <span>Ingredients</span>
            </div>
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#231B16] hover:text-[#9A6642] cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="tabular-nums">Bag ({bagQuantity})</span>
            </button>
          </div>

          {/* Contiguous PDP Showcase */}
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FAF7F2]">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 aspect-[16/10] rounded-xl overflow-hidden bg-[#F3ECE2]">
                <ResilientImage
                  src={CAMPAIGN_IMAGES.heroGiftSet}
                  alt="The Glow Collection 4-piece skincare gift set storefront view"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE2]">
                <ResilientImage
                  src={CAMPAIGN_IMAGES.bundleFlatlay}
                  alt="Unboxing layout of the Glow Collection gift box"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE2]">
                <ResilientImage
                  src={CAMPAIGN_IMAGES.textureSwatch}
                  alt="Velvet cream and serum texture close-up"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs text-[#9A6642] font-medium">
                Limited Release · 4-Piece Skincare Gift Set
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#231B16] font-medium">
                The Glow Collection
              </h3>
              <p className="mt-2 text-sm text-[#64544A] leading-relaxed">
                {CAMPAIGN_COPY.supportingMessage} Full-size Cleanser, Rose Mist, Vitamin C Ampoule
                &amp; Velvet Moisturizer in an embossed ivory linen keepsake box.
              </p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-2xl font-medium text-[#231B16] tabular-nums">
                  {priceDisplay.sale}
                </span>
                <span className="text-sm text-[#64544A] line-through tabular-nums">
                  {priceDisplay.reg}
                </span>
                <span className="text-xs font-medium text-[#9A6642]">20% Launch Savings</span>
              </div>

              <div className="mt-6 pt-5 border-t border-[#231B16]/10 space-y-2.5 text-xs text-[#64544A]">
                {GIFT_SET_ITEMS.map((item) => (
                  <div key={item.step} className="flex justify-between gap-2">
                    <span className="text-[#231B16]">
                      {item.step}. {item.name}
                    </span>
                    <span className="font-mono tabular-nums">{item.volume}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={onAddToBag}
                  className="w-full py-3.5 px-6 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer"
                >
                  {CAMPAIGN_COPY.cta} — {priceDisplay.sale}
                </button>
                <p className="text-center text-xs text-[#64544A]">
                  {priceDisplay.ship} · 30-Day Radiance Guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 justify-items-center">
          {/* Mobile Frame 1: Instagram Story Ad In-Situ */}
          <div className="w-full max-w-[340px]">
            <p className="text-xs text-[#64544A] text-center mb-3">
              Instagram Story Placement · <span className="font-mono">9:16</span>
            </p>
            <div className="rounded-[2.2rem] border-[8px] border-[#231B16] bg-[#231B16] shadow-2xl overflow-hidden">
              <div className="relative aspect-[9/16] bg-[#F3ECE2] overflow-hidden">
                <ResilientImage
                  src={CAMPAIGN_IMAGES.ritualStory}
                  alt="Mobile Instagram Story placement mockup for Aurelia Beauty"
                  className="w-full h-full object-cover"
                />

                {/* IG Story UI Top Chrome */}
                <div className="absolute inset-x-0 top-0 p-3.5 bg-gradient-to-b from-[#231B16]/70 via-[#231B16]/30 to-transparent text-[#FAF7F2]">
                  <div className="grid grid-cols-2 gap-1 mb-2.5">
                    <div className="h-0.5 rounded-full bg-white" />
                    <div className="h-0.5 rounded-full bg-white/40" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#FAF7F2] text-[#231B16] font-editorial text-xs flex items-center justify-center font-semibold">
                        A
                      </span>
                      <div className="leading-tight">
                        <p className="text-xs font-medium">aureliabeauty</p>
                        <p className="text-[10px] opacity-80">Sponsored</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Story Bottom Offer + Swipe CTA */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#231B16]/90 via-[#231B16]/55 to-transparent text-[#FAF7F2] text-center">
                  <p className="text-[11px] text-[#F2D2BE] font-medium">
                    {CAMPAIGN_COPY.promotionalOffer}
                  </p>
                  <h4 className="mt-1 font-editorial text-2xl leading-tight font-medium">
                    {CAMPAIGN_COPY.mainMessage}
                  </h4>
                  <button
                    type="button"
                    onClick={onAddToBag}
                    className="mt-3.5 w-full py-2.5 rounded-lg bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer"
                  >
                    {CAMPAIGN_COPY.cta}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Frame 2: Mobile E-commerce Product Page */}
          <div className="w-full max-w-[340px]">
            <p className="text-xs text-[#64544A] text-center mb-3">
              Mobile Storefront Checkout · <span className="font-mono">390 × 844</span>
            </p>
            <div className="rounded-[2.2rem] border-[8px] border-[#231B16] bg-[#FAF7F2] shadow-2xl overflow-hidden">
              <div className="aspect-[9/16] flex flex-col justify-between bg-[#FAF7F2]">
                <div>
                  <div className="bg-[#231B16] text-[#FAF7F2] text-[10px] text-center py-1.5">
                    20% Off Launch Offer · Code GLOW20
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between border-b border-[#231B16]/10">
                    <span className="font-editorial text-base text-[#231B16] font-medium">
                      Aurelia Beauty
                    </span>
                    <button
                      type="button"
                      onClick={onOpenBag}
                      className="text-[11px] font-medium text-[#231B16] tabular-nums cursor-pointer"
                    >
                      Bag ({bagQuantity})
                    </button>
                  </div>
                  <div className="aspect-[4/3] bg-[#F3ECE2] overflow-hidden">
                    <ResilientImage
                      src={CAMPAIGN_IMAGES.serumMacro}
                      alt="Mobile storefront serum macro product view"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-[#9A6642] font-medium">
                      4-Piece Skincare Gift Set
                    </p>
                    <h4 className="mt-1 font-editorial text-2xl text-[#231B16] font-medium">
                      The Glow Collection
                    </h4>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="text-base font-medium text-[#231B16] tabular-nums">
                        $118.40
                      </span>
                      <span className="text-xs text-[#64544A] line-through tabular-nums">
                        $148.00
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#64544A] leading-relaxed">
                      {CAMPAIGN_COPY.supportingMessage}
                    </p>
                  </div>
                </div>

                {/* Sticky Mobile Bottom Buy Bar */}
                <div className="p-4 border-t border-[#231B16]/10 bg-white">
                  <button
                    type="button"
                    onClick={onAddToBag}
                    className="w-full py-3 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer"
                  >
                    {CAMPAIGN_COPY.cta} · $118.40
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface ShoppingBagDrawerProps {
  isOpen: boolean;
  quantity: number;
  onClose: () => void;
  onUpdateQuantity: (next: number) => void;
}

export function ShoppingBagDrawer({
  isOpen,
  quantity,
  onClose,
  onUpdateQuantity,
}: ShoppingBagDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  if (!isOpen) return null;

  const regularSubtotal = quantity * CAMPAIGN_COPY.regularPrice;
  const discountedSubtotal = quantity * CAMPAIGN_COPY.launchPrice;
  const totalSavings = regularSubtotal - discountedSubtotal;

  const handleCheckout = () => {
    setOrderConfirmed(true);
  };

  const handleResetAndClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Campaign Storefront Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#231B16]/55 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FAF7F2] border-l border-[#231B16]/12 shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#231B16]/10 flex items-center justify-between">
          <div>
            <h3 className="font-editorial text-2xl text-[#231B16] font-medium">
              Campaign Storefront Bag
            </h3>
            <p className="text-xs text-[#64544A]">Interactive D2C Conversion Demo</p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-lg border border-[#231B16]/12 flex items-center justify-center text-[#231B16] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {orderConfirmed ? (
            <div className="rounded-xl bg-white border border-[#231B16]/10 p-6 text-center">
              <CheckCircle2 className="w-9 h-9 text-[#9A6642] mx-auto" />
              <p className="mt-3 text-xs text-[#9A6642] font-medium">
                Concept Checkout Preview
              </p>
              <h4 className="mt-1 font-editorial text-2xl text-[#231B16] font-medium">
                Order #AB-2048 Confirmed
              </h4>
              <p className="mt-2 text-xs text-[#64544A] leading-relaxed">
                Your Glow Collection Gift Set (<span className="tabular-nums">{quantity}×</span>)
                demo order is summarized with launch offer code{' '}
                <span className="font-mono text-[#231B16]">GLOW20</span> applied.
              </p>
              <div className="mt-5 pt-4 border-t border-[#231B16]/10 text-xs flex justify-between">
                <span className="text-[#64544A]">Total Charged (Demo)</span>
                <span className="font-medium text-[#231B16] tabular-nums">
                  ${discountedSubtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 w-full py-2.5 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium cursor-pointer"
              >
                Return to Case Study
              </button>
            </div>
          ) : quantity === 0 ? (
            <div className="py-12 text-center">
              <p className="font-editorial text-2xl text-[#231B16]">Your bag is currently empty</p>
              <p className="mt-2 text-xs text-[#64544A]">
                Add The Glow Collection Gift Set to preview the 20% launch promotion checkout.
              </p>
              <button
                type="button"
                onClick={() => onUpdateQuantity(1)}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium cursor-pointer"
              >
                Add Gift Set ($118.40)
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex gap-4 pb-6 border-b border-[#231B16]/10">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-[#F3ECE2] shrink-0">
                  <ResilientImage
                    src={CAMPAIGN_IMAGES.bundleFlatlay}
                    alt="The Glow Collection 4-piece gift set thumbnail"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-editorial text-xl text-[#231B16] font-medium">
                        The Glow Collection
                      </h4>
                      <span className="text-sm font-medium text-[#231B16] tabular-nums">
                        ${discountedSubtotal.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-[#64544A]">
                      4-Piece Skincare Gift Set · Ivory Linen Box
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#231B16]/15 rounded-md bg-white">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQuantity(Math.max(0, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-[#231B16] hover:bg-[#F3ECE2] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-medium tabular-nums">{quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQuantity(quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#231B16] hover:bg-[#F3ECE2] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-xs text-[#9A6642] font-medium">20% Off Applied</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#F6E5DA]/70 px-4 py-3 text-xs text-[#231B16] flex items-center justify-between">
                <span>Launch Offer Code</span>
                <span className="font-mono font-medium text-[#9A6642]">
                  {CAMPAIGN_COPY.promoCode} (-20%)
                </span>
              </div>
            </div>
          )}
        </div>

        {!orderConfirmed && quantity > 0 && (
          <div className="p-6 border-t border-[#231B16]/10 bg-white space-y-3">
            <div className="flex justify-between text-xs text-[#64544A]">
              <span>Regular Value</span>
              <span className="tabular-nums line-through">${regularSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#9A6642]">
              <span>Launch Savings (20% Off)</span>
              <span className="tabular-nums">-${totalSavings.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-medium text-[#231B16] pt-2 border-t border-[#231B16]/8">
              <span>Estimated Total</span>
              <span className="tabular-nums">${discountedSubtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer"
            >
              Simulate Concept Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
