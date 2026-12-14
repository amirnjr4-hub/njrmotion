import React, { useState } from 'react';
import { ExternalLink, Film, Play } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioSectionProps {
  items: PortfolioItem[];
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
    'maxresdefault'
  );

  const thumbUrl =
    thumbQuality === 'maxresdefault'
      ? `https://i.ytimg.com/vi/${item.youtubeId}/maxresdefault.jpg`
      : `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;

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
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#111827] to-[#090D16] p-6 text-center">
          <Film className="h-10 w-10 text-[#39FF14]/70" aria-hidden="true" />
          <span className="mt-3 text-xs font-medium text-[#9CA3AF]">{item.title}</span>
        </div>
      )}

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090D16]/85 via-[#090D16]/25 to-transparent transition-opacity duration-200 group-hover:opacity-90"
      />

      {/* Neon Play Button */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#39FF14] text-[#090D16] shadow-[0_0_28px_rgba(57,255,20,0.45)] transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ items }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const portraitItems = items.filter((item) => item.format === '9:16 Shorts');
  const landscapeItems = items.filter((item) => item.format === '16:9 HD');

  return (
    <section id="portofolio" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
              PORTOFOLIO &amp; CONTOH KARYA ASLI
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl [text-wrap:balance]">
              Lihat Kualitas Animasi, Narasi &amp; Pacing Video Kami
            </h2>
            <p className="mt-3 text-base text-[#9CA3AF]">
              Klik tombol putar langsung pada video untuk melihat contoh karya produksi NJR Motion
              yang tayang di kanal resmi NjR Bisa.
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

        {/* 9:16 Shorts Grid */}
        {portraitItems.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portraitItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] transition-colors duration-150 hover:border-[#39FF14]/40"
              >
                <VideoCardMedia
                  item={item}
                  isPlaying={playingId === item.id}
                  onPlay={() => setPlayingId(item.id)}
                  aspectClass="aspect-[9/16]"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#9CA3AF]">
                      <span className="text-[#39FF14]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.format}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#F9FAFB]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#1F2937] pt-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setPlayingId(playingId === item.id ? null : item.id)}
                      className="font-semibold text-[#39FF14] hover:underline cursor-pointer"
                    >
                      {playingId === item.id ? 'Tutup Pemutar' : 'Putar Video'}
                    </button>
                    <a
                      href={`https://www.youtube.com/shorts/${item.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#9CA3AF] hover:text-[#F9FAFB]"
                    >
                      <span>Buka di YouTube</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 16:9 HD Landscape Feature Cards */}
        {landscapeItems.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6">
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
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F9FAFB] sm:text-2xl [text-wrap:balance]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                      Format video lanskap HD 60 fps yang dirancang untuk konten edukasi mendalam,
                      storytelling teknologi, serta profil resmi brand atau UMKM di YouTube.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#1F2937] pt-4 text-sm">
                    <button
                      type="button"
                      onClick={() => setPlayingId(playingId === item.id ? null : item.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#39FF14] px-4 py-2 text-xs font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{playingId === item.id ? 'Tutup Pemutar' : 'Putar Video 16:9'}</span>
                    </button>
                    <a
                      href={`https://www.youtube.com/watch?v=${item.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF] hover:text-[#F9FAFB]"
                    >
                      <span>Tonton di YouTube</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
