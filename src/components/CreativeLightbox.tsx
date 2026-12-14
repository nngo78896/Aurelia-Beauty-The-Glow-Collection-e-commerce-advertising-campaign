import { useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import type { SocialCreative } from '../data/campaignData';
import { ResilientImage } from './ResilientImage';

interface CreativeLightboxProps {
  creative: SocialCreative | null;
  onClose: () => void;
  onShopCollection: () => void;
}

export function CreativeLightbox({
  creative,
  onClose,
  onShopCollection,
}: CreativeLightboxProps) {
  useEffect(() => {
    if (!creative) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [creative, onClose]);

  if (!creative) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={creative.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B16]/75 backdrop-blur-xs p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF7F2] border border-[#231B16]/12 shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close creative preview"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-[#FAF7F2]/90 hover:bg-white text-[#231B16] flex items-center justify-center border border-[#231B16]/12 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:col-span-6 bg-[#F3ECE2] p-6 flex items-center justify-center">
          <div className={`relative w-full max-w-[340px] ${creative.aspectClass} rounded-xl overflow-hidden shadow-lg`}>
            <ResilientImage
              src={creative.image}
              alt={creative.imageAlt}
              className={`w-full h-full object-cover ${creative.objectPosition ?? 'object-center'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#231B16]/85 via-[#231B16]/25 to-transparent flex flex-col justify-between p-5 text-[#FAF7F2]">
              <div className="text-[11px] tracking-[0.12em] uppercase opacity-90">
                {creative.kicker}
              </div>
              <div>
                <p className="text-[11px] tracking-[0.08em] uppercase text-[#F2D2BE]">
                  {creative.offerLine}
                </p>
                <h4 className="mt-1 font-editorial text-2xl leading-tight font-medium">
                  {creative.headline}
                </h4>
                <p className="mt-1.5 text-xs text-[#FAF7F2]/85 leading-relaxed">
                  {creative.supportingCopy}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onShopCollection();
                  }}
                  className="mt-3.5 inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#FAF7F2] text-[#231B16] text-xs font-medium hover:bg-[#F2D2BE] transition-colors cursor-pointer"
                >
                  {creative.ctaLabel}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#9A6642] font-medium">
              {creative.format} · {creative.angle}
            </p>
            <h3 className="mt-2 font-editorial text-3xl text-[#231B16] font-medium">
              {creative.title}
            </h3>

            <dl className="mt-6 space-y-4 border-t border-[#231B16]/10 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#64544A]">Export Dimensions</dt>
                <dd className="font-mono text-xs text-[#231B16] tabular-nums">
                  {creative.dimensions}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#64544A]">Creative Angle</dt>
                <dd className="text-[#231B16] font-medium">{creative.angle}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#64544A]">Offer Hierarchy</dt>
                <dd className="text-[#231B16]">{creative.offerLine}</dd>
              </div>
            </dl>

            <div className="mt-6 pt-5 border-t border-[#231B16]/10">
              <p className="text-xs text-[#64544A] uppercase tracking-[0.1em]">
                Primary Ad Copy
              </p>
              <p className="mt-2 text-sm text-[#231B16] leading-relaxed">
                {creative.primaryCaption}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#231B16]/10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onShopCollection();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#231B16] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Test Collection Checkout
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-[#231B16]/15 text-xs font-medium text-[#231B16] hover:bg-[#F3ECE2] transition-colors cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
