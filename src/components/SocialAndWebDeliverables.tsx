import { useState } from 'react';
import { Expand, ArrowUpRight } from 'lucide-react';
import {
  PRODUCT_GRAPHICS,
  SOCIAL_CREATIVES,
  WEB_BANNERS,
  type CreativeAngle,
  type SocialCreative,
  type SocialFormat,
} from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface SocialAndWebDeliverablesProps {
  onInspectCreative: (creative: SocialCreative) => void;
  onShopCollection: () => void;
}

type FormatFilter = 'All' | SocialFormat;
type AngleFilter = 'All' | CreativeAngle;

export function SocialAndWebDeliverables({
  onInspectCreative,
  onShopCollection,
}: SocialAndWebDeliverablesProps) {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('All');
  const [angleFilter, setAngleFilter] = useState<AngleFilter>('All');
  const [activeBannerId, setActiveBannerId] = useState<string>('all');

  const filteredCreatives = SOCIAL_CREATIVES.filter((item) => {
    const matchesFormat = formatFilter === 'All' || item.format === formatFilter;
    const matchesAngle = angleFilter === 'All' || item.angle === angleFilter;
    return matchesFormat && matchesAngle;
  });

  const visibleBanners =
    activeBannerId === 'all'
      ? WEB_BANNERS
      : WEB_BANNERS.filter((banner) => banner.id === activeBannerId);

  return (
    <>
      {/* 04. Social Media Advertising Creatives */}
      <section
        id="social-ads"
        className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
              04. Social Media Advertising
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-[#231B16] font-medium">
              Seven platform-native creatives across Feed, Stories &amp; Square placements
            </h2>
            <p className="mt-3 text-base text-[#64544A] leading-relaxed">
              Includes 3 Instagram feed ads, 2 vertical Instagram story ads, and 2 square
              promotional creatives—select any creative to inspect full copy and export specs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div
              role="group"
              aria-label="Filter by social format"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3ECE2]"
            >
              {(['All', 'Instagram Feed', 'Instagram Story', 'Square Promo'] as FormatFilter[]).map(
                (format) => {
                  const active = formatFilter === format;
                  const label =
                    format === 'All'
                      ? 'All (7)'
                      : format === 'Instagram Feed'
                        ? 'Feed (3)'
                        : format === 'Instagram Story'
                          ? 'Stories (2)'
                          : 'Square (2)';
                  return (
                    <button
                      key={format}
                      type="button"
                      onClick={() => setFormatFilter(format)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#231B16] text-[#FAF7F2]'
                          : 'text-[#64544A] hover:text-[#231B16]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                }
              )}
            </div>

            <div
              role="group"
              aria-label="Filter by creative angle"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3ECE2]"
            >
              {(['All', 'Product-Focused', 'Benefit-Focused', 'Offer-Focused'] as AngleFilter[]).map(
                (angle) => {
                  const active = angleFilter === angle;
                  const shortLabel =
                    angle === 'All'
                      ? 'All Angles'
                      : angle.replace('-Focused', '');
                  return (
                    <button
                      key={angle}
                      type="button"
                      onClick={() => setAngleFilter(angle)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#231B16] shadow-xs'
                          : 'text-[#64544A] hover:text-[#231B16]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>

        {filteredCreatives.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#231B16]/10 bg-white p-12 text-center">
            <p className="font-editorial text-2xl text-[#231B16]">
              No creatives match this format and angle combination
            </p>
            <button
              type="button"
              onClick={() => {
                setFormatFilter('All');
                setAngleFilter('All');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {filteredCreatives.map((creative) => (
              <article key={creative.id} className="group flex flex-col">
                <div className="flex items-center justify-between text-xs text-[#64544A] mb-3">
                  <span>
                    {creative.format} <span aria-hidden="true">·</span> {creative.angle}
                  </span>
                  <span className="font-mono tabular-nums">{creative.dimensions}</span>
                </div>

                <div
                  className={`relative w-full ${creative.aspectClass} rounded-xl overflow-hidden bg-[#F3ECE2] border border-[#231B16]/10`}
                >
                  <ResilientImage
                    src={creative.image}
                    alt={creative.imageAlt}
                    className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
                      creative.objectPosition ?? 'object-center'
                    }`}
                  />

                  {creative.tone === 'ivory-overlay' ? (
                    <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 bg-gradient-to-b from-[#FAF7F2]/90 via-transparent to-[#231B16]/85">
                      <div className="text-[#231B16]">
                        <p className="text-[11px] tracking-[0.14em] uppercase text-[#9A6642] font-medium">
                          {creative.kicker}
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl leading-tight font-medium">
                          {creative.headline}
                        </h3>
                      </div>

                      <div className="text-[#FAF7F2]">
                        <p className="text-xs text-[#F2D2BE] font-medium">{creative.offerLine}</p>
                        <p className="mt-1 text-xs text-[#FAF7F2]/90 leading-relaxed line-clamp-2">
                          {creative.supportingCopy}
                        </p>
                        <div className="mt-3.5 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={onShopCollection}
                            className="px-4 py-2 rounded-md bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {creative.ctaLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => onInspectCreative(creative)}
                            aria-label={`Inspect ${creative.title}`}
                            className="p-2 rounded-md bg-[#231B16]/65 text-[#FAF7F2] hover:bg-[#231B16] transition-colors cursor-pointer"
                          >
                            <Expand className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : creative.tone === 'split-peach' ? (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#231B16]/90 via-[#231B16]/35 to-[#231B16]/10 flex flex-col justify-between p-5 sm:p-6 text-[#FAF7F2]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] tracking-[0.14em] uppercase text-[#FAF7F2]/95">
                          {creative.kicker}
                        </span>
                        <span className="font-mono text-[11px] text-[#F2D2BE] tabular-nums">
                          Save 20%
                        </span>
                      </div>

                      <div>
                        <p className="text-xs text-[#F2D2BE] font-medium">{creative.offerLine}</p>
                        <h3 className="mt-1 font-editorial text-2xl leading-tight font-medium">
                          {creative.headline}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#FAF7F2]/85 leading-relaxed line-clamp-2">
                          {creative.supportingCopy}
                        </p>
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={onShopCollection}
                            className="px-4 py-2 rounded-md bg-[#F2D2BE] text-[#231B16] text-xs font-medium hover:bg-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {creative.ctaLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => onInspectCreative(creative)}
                            aria-label={`Inspect ${creative.title}`}
                            className="p-2 rounded-md bg-[#FAF7F2]/15 text-[#FAF7F2] hover:bg-[#FAF7F2]/25 transition-colors cursor-pointer"
                          >
                            <Expand className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#231B16]/85 via-[#231B16]/25 to-[#231B16]/15 flex flex-col justify-between p-5 sm:p-6 text-[#FAF7F2]">
                      <span className="text-[11px] tracking-[0.14em] uppercase text-[#FAF7F2]/90">
                        {creative.kicker}
                      </span>

                      <div>
                        <p className="text-xs text-[#F2D2BE] font-medium">{creative.offerLine}</p>
                        <h3 className="mt-1 font-editorial text-2xl leading-tight font-medium">
                          {creative.headline}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#FAF7F2]/85 leading-relaxed line-clamp-2">
                          {creative.supportingCopy}
                        </p>
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={onShopCollection}
                            className="px-4 py-2 rounded-md bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {creative.ctaLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => onInspectCreative(creative)}
                            aria-label={`Inspect ${creative.title}`}
                            className="p-2 rounded-md bg-[#FAF7F2]/15 text-[#FAF7F2] hover:bg-[#FAF7F2]/25 transition-colors cursor-pointer"
                          >
                            <Expand className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onInspectCreative(creative)}
                    className="text-left text-sm font-medium text-[#231B16] hover:text-[#9A6642] transition-colors cursor-pointer"
                  >
                    {creative.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectCreative(creative)}
                    className="inline-flex items-center gap-1 text-xs text-[#64544A] hover:text-[#231B16] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inspect <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 05. E-commerce Website Banners */}
      <section
        id="web-banners"
        className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
              05. E-Commerce Website Banners
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-[#231B16] font-medium">
              Proportionally calibrated web banners for storefront conversion
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Website banner selector"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3ECE2] self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setActiveBannerId('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeBannerId === 'all'
                  ? 'bg-[#231B16] text-[#FAF7F2]'
                  : 'text-[#64544A] hover:text-[#231B16]'
              }`}
            >
              All Banners (3)
            </button>
            {WEB_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => setActiveBannerId(banner.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeBannerId === banner.id
                    ? 'bg-[#231B16] text-[#FAF7F2]'
                    : 'text-[#64544A] hover:text-[#231B16]'
                }`}
              >
                {banner.dimensions}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {visibleBanners.map((banner) => (
            <div key={banner.id}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64544A] mb-3">
                <span>
                  <strong className="font-medium text-[#231B16]">{banner.name}</strong>
                  <span aria-hidden="true"> · </span>
                  {banner.placement}
                  <span aria-hidden="true"> · </span>
                  {banner.angle}
                </span>
                <span className="font-mono text-[#9A6642] tabular-nums">{banner.dimensions}</span>
              </div>

              <div
                className="relative w-full overflow-hidden rounded-xl border border-[#231B16]/12 bg-[#F3ECE2] min-h-[260px]"
                style={{ aspectRatio: banner.aspectRatioStyle }}
              >
                <ResilientImage
                  src={banner.image}
                  alt={banner.imageAlt}
                  className="w-full h-full object-cover"
                />

                {banner.layout === 'hero-left' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#231B16]/85 via-[#231B16]/45 to-transparent flex items-center px-6 sm:px-12 lg:px-16">
                    <div className="max-w-lg text-[#FAF7F2]">
                      <p className="text-[11px] tracking-[0.16em] uppercase text-[#F2D2BE]">
                        {banner.kicker}
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl sm:text-4xl lg:text-5xl leading-[1.08] font-medium">
                        {banner.headline}
                      </h3>
                      <p className="mt-3 text-xs sm:text-sm text-[#FAF7F2]/85 leading-relaxed max-w-md hidden sm:block">
                        {banner.supportingText}
                      </p>
                      <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={onShopCollection}
                          className="px-5 py-2.5 rounded-md bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {banner.ctaLabel}
                        </button>
                        <span className="text-xs text-[#F2D2BE] font-medium">
                          {banner.offerText}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {banner.layout === 'promo-split' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/96 via-[#FAF7F2]/88 to-[#FAF7F2]/15 flex items-center px-6 sm:px-12">
                    <div className="max-w-md text-[#231B16]">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#9A6642] font-medium">
                        {banner.kicker}
                      </p>
                      <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl lg:text-4xl leading-tight font-medium">
                        {banner.headline}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#64544A] leading-relaxed hidden sm:block">
                        {banner.supportingText}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={onShopCollection}
                          className="px-5 py-2.5 rounded-md bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {banner.ctaLabel}
                        </button>
                        <span className="text-xs text-[#9A6642] font-medium tabular-nums">
                          {banner.offerText}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {banner.layout === 'category-strip' && (
                  <div className="absolute inset-0 bg-gradient-to-l from-[#231B16]/85 via-[#231B16]/50 to-transparent flex items-center justify-end px-6 sm:px-12">
                    <div className="max-w-md text-right text-[#FAF7F2]">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#F2D2BE]">
                        {banner.kicker}
                      </p>
                      <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl leading-tight font-medium">
                        {banner.headline}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#FAF7F2]/85 leading-relaxed hidden sm:block">
                        {banner.supportingText}
                      </p>
                      <div className="mt-4 flex items-center justify-end gap-4">
                        <span className="text-xs text-[#F2D2BE] font-medium">
                          {banner.offerText}
                        </span>
                        <button
                          type="button"
                          onClick={onShopCollection}
                          className="px-4 py-2 rounded-md bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {banner.ctaLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 06. Product Promotional Graphics */}
      <section
        id="product-graphics"
        className="mx-auto max-w-6xl px-6 py-20 lg:py-24 border-t border-[#231B16]/10"
      >
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.14em] uppercase text-[#9A6642] font-medium">
            06. Product Promotional Graphics
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-[#231B16] font-medium">
            Benefits, bundle architecture, vessel craft &amp; offer clarity
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {PRODUCT_GRAPHICS.map((graphic) => (
            <article
              key={graphic.id}
              className="rounded-xl bg-white border border-[#231B16]/10 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#F3ECE2] overflow-hidden">
                <ResilientImage
                  src={graphic.image}
                  alt={graphic.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231B16]/85 via-[#231B16]/35 to-transparent p-6 text-[#FAF7F2]">
                  <div className="flex items-center justify-between text-xs text-[#F2D2BE]">
                    <span>{graphic.category}</span>
                    <span className="font-mono tabular-nums">{graphic.dimensions}</span>
                  </div>
                  <p className="mt-1 font-editorial text-2xl font-medium">{graphic.callout}</p>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-2xl text-[#231B16] font-medium">
                    {graphic.title}
                  </h3>
                  <div className="mt-4 space-y-3.5">
                    {graphic.highlights.map((hl) => (
                      <div
                        key={hl.label}
                        className="pb-3 border-b border-[#231B16]/8 last:border-none last:pb-0"
                      >
                        <p className="text-sm font-medium text-[#231B16]">{hl.label}</p>
                        <p className="mt-0.5 text-xs text-[#64544A] leading-relaxed">{hl.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
