import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  CAMPAIGN_COPY,
  CAMPAIGN_IMAGES,
  COLOR_PALETTE,
  CREATIVE_ANGLES,
  GIFT_SET_ITEMS,
  type CreativeAngle,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

export function StrategyAndMoodboard() {
  const [selectedAngle, setSelectedAngle] = useState<CreativeAngle>('Product-Focused');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeStrategy =
    CREATIVE_ANGLES.find((item) => item.angle === selectedAngle) ?? CREATIVE_ANGLES[0];

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  return (
    <>
      {/* 01. Campaign Overview & Target Audience */}
      <section
        id="overview"
        className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
                01. Campaign Overview &amp; Target Audience
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#231B16] font-medium">
                Designed for effortless daily radiance across US, UK &amp; Australian rituals
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#64544A] max-w-2xl">
                {CAMPAIGN_COPY.brand} introduces <span className="text-[#231B16] font-medium">{CAMPAIGN_COPY.campaignName}</span>—a
                four-piece botanical skincare gift set crafted to simplify high-performance morning and
                evening care. Developed as a comprehensive direct-to-consumer launch campaign, every visual
                balances warm editorial intimacy with disciplined conversion hierarchy.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#231B16]/10 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-editorial text-2xl text-[#231B16] font-medium">
                  Audience Profile
                </h3>
                <p className="mt-2 text-sm text-[#64544A] leading-relaxed">
                  Modern women aged <span className="text-[#231B16] font-medium tabular-nums">22–40</span>{' '}
                  in metropolitan hubs across the United States, United Kingdom, and Australia who favor
                  considered minimalism over cluttered 10-step routines.
                </p>
                <div className="mt-4 space-y-2 text-sm text-[#231B16]">
                  <p>Primary Mindset · Calm luxury &amp; ingredient transparency</p>
                  <p>Purchase Trigger · Gifting appeal &amp; 20% launch privilege</p>
                  <p>Media Touchpoints · Instagram Feed, Stories &amp; D2C Web</p>
                </div>
              </div>

              <div>
                <h3 className="font-editorial text-2xl text-[#231B16] font-medium">
                  The 4-Piece Gift Set
                </h3>
                <div className="mt-3 space-y-3">
                  {GIFT_SET_ITEMS.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-baseline justify-between gap-4 pb-2 border-b border-[#231B16]/8 text-sm"
                    >
                      <span className="text-[#231B16] font-medium">
                        <span className="font-mono text-xs text-[#9A6642] mr-2 tabular-nums">
                          {item.step}
                        </span>
                        {item.name}
                      </span>
                      <span className="font-mono text-xs text-[#64544A] whitespace-nowrap shrink-0 tabular-nums">
                        {item.volume}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[380px] rounded-xl overflow-hidden bg-[#F3ECE2]">
              <ResilientImage
                src={CAMPAIGN_IMAGES.editorialPortrait}
                alt="Editorial beauty portrait of a radiant woman in warm sunlight representing Aurelia Beauty's target audience"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Audience Editorial Portrait"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02. Creative Strategy & 3 Ad Angles */}
      <section
        id="strategy"
        className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
              02. Creative Strategy &amp; Ad Angles
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-[#231B16] font-medium">
              Three performance angles built for full-funnel conversion
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Creative Strategy Angles"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3ECE2] self-start md:self-auto"
          >
            {CREATIVE_ANGLES.map((item) => {
              const active = item.angle === selectedAngle;
              return (
                <button
                  key={item.angle}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedAngle(item.angle)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#231B16] text-[#FAF7F2]'
                      : 'text-[#64544A] hover:text-[#231B16]'
                  }`}
                >
                  {item.index}. {item.angle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CREATIVE_ANGLES.map((item) => {
            const isSelected = item.angle === selectedAngle;
            return (
              <button
                key={item.angle}
                type="button"
                onClick={() => setSelectedAngle(item.angle)}
                className={`text-left p-7 rounded-xl transition-all duration-150 cursor-pointer border ${
                  isSelected
                    ? 'bg-white border-[#9A6642]/45 shadow-[0_8px_28px_rgba(35,27,22,0.06)]'
                    : 'bg-[#F3ECE2]/60 border-[#231B16]/8 hover:bg-[#F3ECE2]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#64544A]">
                  <span className="font-mono text-[#9A6642] tabular-nums">Angle {item.index}</span>
                  <span>{isSelected ? 'Active Focus' : 'Inspect Angle'}</span>
                </div>
                <h3 className="mt-3 font-editorial text-2xl text-[#231B16] font-medium">
                  {item.angle}
                </h3>
                <p className="mt-3 text-sm text-[#64544A] leading-relaxed">{item.objective}</p>
                <div className="mt-5 pt-4 border-t border-[#231B16]/8 space-y-2 text-xs">
                  <p className="text-[#231B16]">
                    <span className="text-[#64544A]">Visual Direction: </span>
                    {item.visualFocus}
                  </p>
                  <p className="text-[#231B16]">
                    <span className="text-[#64544A]">Primary Role: </span>
                    {item.kpiFocus}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl bg-[#F6E5DA]/75 border border-[#231B16]/8 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[#231B16]">
            <span className="font-medium">{activeStrategy.angle} Hook: </span>
            <span className="text-[#64544A]">“{activeStrategy.copyHook}”</span>
          </div>
          <span className="font-mono text-xs text-[#9A6642] whitespace-nowrap shrink-0">
            CTA · {CAMPAIGN_COPY.cta}
          </span>
        </div>
      </section>

      {/* 03. Art Direction & Moodboard */}
      <section
        id="moodboard"
        className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
      >
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
            03. Editorial Moodboard &amp; Visual System
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-[#231B16] font-medium">
            Warm ivory surfaces, soft peach light, and timeless serif poise
          </h2>
          <p className="mt-4 text-base text-[#64544A] leading-relaxed">
            Every photograph and ad template follows a disciplined 60-30-10 tonal hierarchy: honed
            travertine, diffused morning window shadows, and frosted champagne glass framed by generous
            negative space.
          </p>
        </div>

        {/* Interactive Color Palette Swatches */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {COLOR_PALETTE.map((swatch) => {
            const isLight =
              swatch.hex === '#FAF7F2' || swatch.hex === '#F3ECE2' || swatch.hex === '#F2D2BE';
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group text-left rounded-xl overflow-hidden border border-[#231B16]/10 bg-white transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                <div
                  className="h-24 w-full flex items-end justify-between p-3"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`font-mono text-xs ${
                      isLight ? 'text-[#231B16]' : 'text-[#FAF7F2]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                  <span
                    className={`p-1 rounded transition-opacity ${
                      isLight ? 'text-[#231B16]' : 'text-[#FAF7F2]'
                    }`}
                    aria-hidden="true"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-sm font-medium text-[#231B16]">
                    {isCopied ? 'Hex Copied' : swatch.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64544A]">{swatch.role}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Typography Specimen + 4-Tile Moodboard Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-xl bg-white border border-[#231B16]/10 p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#64544A]">Typography Pairing</p>
              <p className="mt-4 font-editorial text-4xl leading-[1.08] text-[#231B16]">
                Cormorant Garamond
              </p>
              <p className="mt-2 font-editorial italic text-xl text-[#9A6642]">
                “Your Everyday Glow Starts Here.”
              </p>
              <p className="mt-5 text-sm text-[#64544A] leading-relaxed">
                Paired with <span className="text-[#231B16] font-medium">Plus Jakarta Sans</span> for
                clean, high-legibility offer hierarchy, ingredient notes, and responsive e-commerce CTAs.
              </p>
            </div>
            <div className="mt-8 pt-5 border-t border-[#231B16]/10 flex items-center justify-between text-xs text-[#64544A]">
              <span>Lighting · Soft Morning Sunbeams</span>
              <span className="font-mono">35mm Editorial</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="col-span-2 aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE2]">
              <ResilientImage
                src={CAMPAIGN_IMAGES.serumMacro}
                alt="Serum bottle macro moodboard frame"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE2]">
              <ResilientImage
                src={CAMPAIGN_IMAGES.bundleFlatlay}
                alt="Gift set flatlay moodboard frame"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 aspect-square rounded-xl overflow-hidden bg-[#F3ECE2]">
              <ResilientImage
                src={CAMPAIGN_IMAGES.textureSwatch}
                alt="Cream and golden serum botanical texture study"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 aspect-square rounded-xl overflow-hidden bg-[#F3ECE2]">
              <ResilientImage
                src={CAMPAIGN_IMAGES.editorialPortrait}
                alt="Luminous skin beauty editorial portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
