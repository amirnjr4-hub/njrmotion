import React, { useMemo, useState } from 'react';
import { ExternalLink, Film, MessageCircle, Play, Sparkles } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioSectionProps {
  items: PortfolioItem[];
  whatsappNumber?: string;
}

interface VideoCardMediaProps {
  item: PortfolioItem;
  isPlaying: boolean;
  onPlay: () => void;
  aspectClass: string;
}

const VideoCardMedia: React.FC<VideoCardMediaProps> = ({
  item,
  isPlaying,
  onPlay,
  aspectClass,
}) => {
  const [thumbQuality, setThumbQuality] = useState<'maxresdefault' | 'hqdefault' | 'fallback'>(
    'hqdefault'
  );

  const defaultThumb =
    thumbQuality === 'maxresdefault'
      ? `https://i.ytimg.com/vi/${item.youtubeId}/maxresdefault.jpg`
      : `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;

  const thumbUrl = item.thumbnailUrl || defaultThumb;

  if (isPlaying) {
    return (
      <div className={`relative w-full overflow-hidden bg-black ${aspectClass}`}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Putar video: ${item.title}`}
      className={`group relative block w-full overflow-hidden bg-[#090D16] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] ${aspectClass}`}
    >
      {thumbQuality !== 'fallback' ? (
        <img
          src={thumbUrl}
          alt={item.title}
          referrerPolicy="no-referrer"
          onError={() => {
            if (thumbQuality === 'maxresdefault') {
              setThumbQuality('hqdefault');
            } else {
              setThumbQuality('fallback');
            }
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#111827] via-[#0B111D] to-[#05080E] p-4 text-center select-none">
          {/* Subtle grid and radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(57,255,20,0.18)_0,transparent_65%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:16px_16px]" />

          {/* Top tag */}
          <div className="relative z-10 w-full flex justify-between items-center text-[10px] text-[#9CA3AF]">
            <span className="font-semibold text-[#39FF14]">{item.badge || 'NJR MOTION 3D'}</span>
            <span className="font-mono text-[#9CA3AF]">{item.format}</span>
          </div>

          {/* Center: Glowing 3D Mascot Character */}
          <div className="relative z-10 flex flex-col items-center my-auto py-2">
            <div className="relative">
              <img
                src="/assets/aistudio/njr_motion_mascot_transparent.png"
                alt="NJR Motion Mascot 3D"
                className="h-28 w-28 sm:h-32 sm:w-32 object-contain drop-shadow-[0_0_24px_rgba(57,255,20,0.45)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-2 line-clamp-2 px-3 text-xs font-bold leading-snug text-[#F9FAFB]">
              {item.title}
            </p>
          </div>

          {/* Bottom badge */}
          <div className="relative z-10 w-full pb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39FF14]/40 bg-[#090D16]/90 px-3 py-1 text-[11px] font-semibold text-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.2)]">
              <Play className="h-3 w-3 fill-current" />
              <span>Klik untuk Putar Video</span>
            </span>
          </div>
        </div>
      )}

      {/* Measured contrast scrim only when thumbQuality !== 'fallback' */}
      {thumbQuality !== 'fallback' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090D16]/90 via-[#090D16]/30 to-transparent transition-opacity duration-200 group-hover:opacity-90"
        />
      )}

      {/* Neon Play Button */}
      {thumbQuality !== 'fallback' && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#39FF14] text-[#090D16] shadow-[0_0_28px_rgba(57,255,20,0.45)] transition-transform duration-200 group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 sm:h-7 sm:w-7 fill-current" aria-hidden="true" />
          </span>
        </span>
      )}

      {/* Top right format pill */}
      {thumbQuality !== 'fallback' && (
        <span className="absolute top-3 right-3 rounded-md bg-[#090D16]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#39FF14] backdrop-blur-xs border border-[#39FF14]/20">
          {item.format}
        </span>
      )}
    </button>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  items,
  whatsappNumber = '6282120000303',
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const cleanWaNumber = (whatsappNumber || '6282120000303').replace(/\D/g, '');

  // Extract distinct categories from portfolio items
  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set);
  }, [items]);

  // Filtered items
  const filteredItems = useMemo(() => {
    if (selectedFilter === 'all') return items;
    return items.filter((item) => item.category === selectedFilter);
  }, [items, selectedFilter]);

  const portraitItems = filteredItems.filter((item) => item.format === '9:16 Shorts');
  const landscapeItems = filteredItems.filter((item) => item.format === '16:9 HD');

  const getWaUrl = (item: PortfolioItem) => {
    const text =
      item.ctaMessage ||
      `Halo NJR Motion, saya tertarik membuat video animasi 3D maskot untuk konsep: ${item.title}`;
    return `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="portofolio" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
              PORTOFOLIO &amp; CONTOH HASIL
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl [text-wrap:balance]">
              Lihat Kualitas Animasi, Narasi &amp; Pacing Video Kami
            </h2>
            <p className="mt-3 text-base text-[#9CA3AF]">
              Putar langsung 4 contoh video vertikal 9:16 di bawah ini untuk melihat hasil visual 3D maskot,
              karakter suara natural, dan alur naskah persuasif kami.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@njrbisa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827] px-5 py-3 text-sm font-semibold text-[#F9FAFB] transition-colors duration-150 hover:border-[#39FF14]/60 hover:text-[#39FF14] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Lihat Semua Karya di YouTube NjR Bisa</span>
            <ExternalLink className="h-4 w-4 shrink-0 text-[#39FF14]" aria-hidden="true" />
          </a>
        </div>

        {/* Client Target Filter Tabs */}
        {categories.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#9CA3AF] mr-1">Target Klien:</span>
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-[#39FF14]/15 border border-[#39FF14] text-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.25)]'
                  : 'bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:text-[#F9FAFB] hover:border-[#39FF14]/40'
              }`}
            >
              Semua Target ({items.length})
            </button>
            {categories.map((cat) => {
              const count = items.filter((i) => i.category === cat).length;
              const isActive = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedFilter(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#39FF14]/15 border border-[#39FF14] text-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.25)]'
                      : 'bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:text-[#F9FAFB] hover:border-[#39FF14]/40'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* 9:16 Shorts Grid */}
        {portraitItems.length > 0 && (
          <div
            className={`mt-8 grid gap-6 sm:gap-8 ${
              portraitItems.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : portraitItems.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                : portraitItems.length === 3
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4'
            }`}
          >
            {portraitItems.map((item) => {
              const isPlaying = playingId === item.id;
              const waUrl = getWaUrl(item);

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] p-4 sm:p-5 shadow-xl transition-all duration-200 hover:border-[#39FF14]/50 group"
                >
                  {/* Top: Category & Badge Bar */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF]">
                        <span className="h-2 w-2 rounded-full bg-[#39FF14]" aria-hidden="true" />
                        <span>{item.category}</span>
                      </span>

                      {item.badge && (
                        <span className="rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#39FF14]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Vertical Player Box (9:16 Proportional Embed) */}
                    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-xl border border-[#1F2937] bg-black shadow-lg">
                      <VideoCardMedia
                        item={item}
                        isPlaying={isPlaying}
                        onPlay={() => setPlayingId(item.id)}
                        aspectClass="aspect-[9/16]"
                      />
                    </div>

                    {/* Video Info & Hook */}
                    <div className="mt-4">
                      <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-[#F9FAFB]">
                        {item.title}
                      </h3>

                      {item.hook && (
                        <div className="mt-2.5 rounded-xl border border-[#1F2937]/80 bg-[#090D16]/60 p-3 text-xs leading-relaxed text-[#D1D5DB]">
                          <div className="flex items-start gap-1.5">
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#39FF14]" aria-hidden="true" />
                            <p className="italic text-[#E5E7EB]">
                              &ldquo;{item.hook}&rdquo;
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom: Play Controls & Conversion Action CTA */}
                  <div className="mt-6 space-y-3 border-t border-[#1F2937] pt-4">
                    <div className="flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => setPlayingId(isPlaying ? null : item.id)}
                        className="font-semibold text-[#39FF14] hover:underline cursor-pointer flex items-center gap-1.5"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>{isPlaying ? 'Tutup Pemutar' : 'Putar Video (9:16)'}</span>
                      </button>

                      <a
                        href={`https://www.youtube.com/shorts/${item.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#9CA3AF] hover:text-[#F9FAFB]"
                      >
                        <span>Buka di Shorts</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    {/* Direct WhatsApp Order CTA Button */}
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#39FF14] px-4 py-3 text-center text-sm font-bold text-[#090D16] shadow-[0_0_20px_rgba(57,255,20,0.25)] transition-all duration-150 hover:brightness-105 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.ctaText || 'Pesan Versi Ini →'}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 16:9 HD Landscape Feature Cards (if present) */}
        {landscapeItems.length > 0 && (
          <div className="mt-10 space-y-6">
            <h4 className="text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
              Format Video Panjang 16:9 Landscape
            </h4>
            <div className="grid grid-cols-1 gap-6">
              {landscapeItems.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] transition-colors duration-150 hover:border-[#39FF14]/40 lg:grid lg:grid-cols-12"
                >
                  <div className="lg:col-span-7">
                    <VideoCardMedia
                      item={item}
                      isPlaying={playingId === item.id}
                      onPlay={() => setPlayingId(item.id)}
                      aspectClass="aspect-video"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#9CA3AF]">
                        <span className="text-[#39FF14]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.format}</span>
                        {item.badge && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#39FF14] font-semibold">{item.badge}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F9FAFB] sm:text-2xl [text-wrap:balance]">
                        {item.title}
                      </h3>
                      {item.hook ? (
                        <p className="mt-3 text-sm italic leading-relaxed text-[#D1D5DB]">
                          &ldquo;{item.hook}&rdquo;
                        </p>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                          Format video lanskap HD 60 fps yang dirancang untuk konten edukasi mendalam,
                          storytelling teknologi, serta profil resmi brand atau instansi di YouTube.
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#1F2937] pt-4 text-sm">
                      <button
                        type="button"
                        onClick={() => setPlayingId(playingId === item.id ? null : item.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#39FF14] px-4 py-2 text-xs font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>{playingId === item.id ? 'Tutup Pemutar' : 'Putar Video 16:9'}</span>
                      </button>
                      <a
                        href={getWaUrl(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#39FF14]/50 bg-[#39FF14]/10 px-4 py-2 text-xs font-semibold text-[#39FF14] hover:bg-[#39FF14]/20"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.ctaText || 'Pesan Versi Ini →'}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
