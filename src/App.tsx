import { useState } from 'react';
import { ArrowDownRight, ShoppingBag } from 'lucide-react';
import { CreativeLightbox } from './components/CreativeLightbox';
import {
  DeviceMockupsSection,
  ShoppingBagDrawer,
} from './components/DeviceMockupsAndStoreDrawer';
import { ResilientImage } from './components/ResilientImage';
import { SocialAndWebDeliverables } from './components/SocialAndWebDeliverables';
import { StrategyAndMoodboard } from './components/StrategyAndMoodboard';
import {
  CAMPAIGN_COPY,
  CAMPAIGN_IMAGES,
  type SocialCreative,
} from './data/campaignData';

export default function App() {
  const [keyVisualMode, setKeyVisualMode] = useState<'overlay' | 'clean'>('overlay');
  const [inspectedCreative, setInspectedCreative] = useState<SocialCreative | null>(null);
  const [bagQuantity, setBagQuantity] = useState<number>(1);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);

  const handleShopCollection = () => {
    if (bagQuantity === 0) {
      setBagQuantity(1);
    }
    setIsBagOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#231B16]">
      {/* Top Navigation — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#231B16]/10">
        <div className="mx-auto max-w-6xl h-full px-6 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-editorial text-2xl tracking-tight font-medium text-[#231B16] whitespace-nowrap shrink-0"
          >
            {CAMPAIGN_COPY.brand}
          </a>

          <nav
            aria-label="Campaign sections"
            className="hidden md:flex items-center gap-7 text-sm text-[#64544A]"
          >
            <a
              href="#overview"
              className="hover:text-[#231B16] transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#key-visual"
              className="hover:text-[#231B16] transition-colors whitespace-nowrap shrink-0"
            >
              Key Visual
            </a>
            <a
              href="#social-ads"
              className="hover:text-[#231B16] transition-colors whitespace-nowrap shrink-0"
            >
              Social Ads
            </a>
            <a
              href="#web-banners"
              className="hover:text-[#231B16] transition-colors whitespace-nowrap shrink-0"
            >
              Web Banners
            </a>
            <a
              href="#mockups"
              className="hover:text-[#231B16] transition-colors whitespace-nowrap shrink-0"
            >
              Mockups
            </a>
          </nav>

          <button
            type="button"
            onClick={handleShopCollection}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">
              {bagQuantity > 0 ? `Shop Demo (${bagQuantity})` : 'Shop Collection'}
            </span>
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero Split & Main Campaign Key Visual (Deliverable A) */}
        <section id="key-visual" className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Campaign Typography & Offer */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs text-[#9A6642] font-medium">
                  {CAMPAIGN_COPY.conceptLabel} · US, UK &amp; Australia
                </p>

                <h1 className="mt-4 font-editorial text-5xl sm:text-6xl leading-[1.02] tracking-tight text-[#231B16] font-medium">
                  {CAMPAIGN_COPY.campaignName}
                </h1>

                <p className="mt-5 font-editorial italic text-2xl sm:text-[1.75rem] leading-snug text-[#9A6642]">
                  {CAMPAIGN_COPY.mainMessage}
                </p>

                <p className="mt-4 text-base text-[#64544A] leading-relaxed max-w-md">
                  {CAMPAIGN_COPY.supportingMessage}
                </p>
              </div>

              <div className="mt-8 pt-7 border-t border-[#231B16]/10">
                <p className="text-xs text-[#9A6642] font-medium uppercase tracking-[0.1em]">
                  {CAMPAIGN_COPY.promotionalOffer}
                </p>
                <div className="mt-1.5 flex items-baseline gap-3">
                  <span className="text-2xl font-medium text-[#231B16] tabular-nums">
                    ${CAMPAIGN_COPY.launchPrice.toFixed(2)}
                  </span>
                  <span className="text-sm text-[#64544A] line-through tabular-nums">
                    ${CAMPAIGN_COPY.regularPrice.toFixed(2)}
                  </span>
                  <span className="text-xs text-[#64544A]">
                    · Code <span className="font-mono text-[#231B16]">{CAMPAIGN_COPY.promoCode}</span>
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleShopCollection}
                    className="px-6 py-3 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {CAMPAIGN_COPY.cta}
                  </button>
                  <a
                    href="#social-ads"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg border border-[#231B16]/15 text-xs font-medium text-[#231B16] hover:bg-[#F3ECE2] transition-colors whitespace-nowrap"
                  >
                    Explore Deliverables
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Main Campaign Key Visual Plate */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs text-[#64544A]">
                  Deliverable A · Main Campaign Key Visual
                </span>
                <div
                  role="group"
                  aria-label="Key visual overlay toggle"
                  className="inline-flex items-center gap-1 p-0.5 rounded-md bg-[#F3ECE2]"
                >
                  <button
                    type="button"
                    onClick={() => setKeyVisualMode('overlay')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      keyVisualMode === 'overlay'
                        ? 'bg-white text-[#231B16] shadow-xs'
                        : 'text-[#64544A] hover:text-[#231B16]'
                    }`}
                  >
                    Campaign Layout
                  </button>
                  <button
                    type="button"
                    onClick={() => setKeyVisualMode('clean')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      keyVisualMode === 'clean'
                        ? 'bg-white text-[#231B16] shadow-xs'
                        : 'text-[#64544A] hover:text-[#231B16]'
                    }`}
                  >
                    Clean Studio Plate
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[360px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-[#F3ECE2] border border-[#231B16]/10">
                <ResilientImage
                  src={CAMPAIGN_IMAGES.heroGiftSet}
                  alt="Aurelia Beauty The Glow Collection 4-piece skincare gift set arranged on warm travertine stone"
                  className="w-full h-full object-cover"
                />

                {keyVisualMode === 'overlay' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#231B16]/82 via-[#231B16]/30 to-transparent flex flex-col justify-between p-6 sm:p-10 text-[#FAF7F2]">
                    <div className="flex items-center justify-between text-xs tracking-[0.14em] uppercase">
                      <span>Aurelia Beauty</span>
                      <span className="text-[#F2D2BE]">Limited Launch · 20% Off</span>
                    </div>

                    <div className="max-w-sm">
                      <p className="text-xs text-[#F2D2BE] font-medium">
                        {CAMPAIGN_COPY.campaignName}
                      </p>
                      <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl leading-[1.06] font-medium">
                        {CAMPAIGN_COPY.mainMessage}
                      </h2>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#FAF7F2]/85 leading-relaxed">
                        {CAMPAIGN_COPY.supportingMessage}
                      </p>
                      <div className="mt-5 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={handleShopCollection}
                          className="px-5 py-2.5 rounded-md bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {CAMPAIGN_COPY.cta}
                        </button>
                        <span className="text-xs text-[#F2D2BE] tabular-nums">
                          $118.40 <span className="line-through opacity-75">$148</span>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-column Campaign Summary Strip below Hero Split */}
          <div className="mt-12 pt-8 border-t border-[#231B16]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-[#64544A]">Product &amp; Format</p>
              <p className="mt-1 text-base font-medium text-[#231B16]">
                4-Piece Skincare Gift Set
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64544A]">Target Audience</p>
              <p className="mt-1 text-base font-medium text-[#231B16]">
                Women 22–40 · US, UK, AU
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64544A]">Promotional Offer</p>
              <p className="mt-1 text-base font-medium text-[#231B16] tabular-nums">
                20% Off Launch ($118.40)
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64544A]">Campaign Scope</p>
              <p className="mt-1 text-base font-medium text-[#231B16]">
                Key Visual · 7 Social · 3 Web · 4 Product
              </p>
            </div>
          </div>
        </section>

        {/* Sections 01–03: Overview, Audience, Strategy, Moodboard */}
        <StrategyAndMoodboard />

        {/* Sections 04–06: Social Ads, Web Banners, Product Promotional Graphics */}
        <SocialAndWebDeliverables
          onInspectCreative={(creative) => setInspectedCreative(creative)}
          onShopCollection={handleShopCollection}
        />

        {/* Section 07: Realistic Device & Storefront Mockups */}
        <DeviceMockupsSection
          onAddToBag={handleShopCollection}
          bagQuantity={bagQuantity}
          onOpenBag={() => setIsBagOpen(true)}
        />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#231B16]/10 bg-[#F3ECE2]/60">
        <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-editorial text-2xl text-[#231B16] font-medium">
              {CAMPAIGN_COPY.brand} — {CAMPAIGN_COPY.campaignName}
            </p>
            <p className="mt-1 text-xs text-[#64544A]">
              Concept Project · Fictional beauty brand and e-commerce advertising campaign portfolio.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#64544A]">
            <a href="#overview" className="hover:text-[#231B16] transition-colors">
              Overview
            </a>
            <a href="#moodboard" className="hover:text-[#231B16] transition-colors">
              Moodboard
            </a>
            <a href="#social-ads" className="hover:text-[#231B16] transition-colors">
              Social Ads
            </a>
            <a href="#web-banners" className="hover:text-[#231B16] transition-colors">
              Banners
            </a>
            <a href="#mockups" className="hover:text-[#231B16] transition-colors">
              Mockups
            </a>
          </div>
        </div>
      </footer>

      {/* Creative Lightbox Inspector */}
      <CreativeLightbox
        creative={inspectedCreative}
        onClose={() => setInspectedCreative(null)}
        onShopCollection={handleShopCollection}
      />

      {/* Interactive Storefront Bag Drawer */}
      <ShoppingBagDrawer
        isOpen={isBagOpen}
        quantity={bagQuantity}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={setBagQuantity}
      />
    </div>
  );
}
