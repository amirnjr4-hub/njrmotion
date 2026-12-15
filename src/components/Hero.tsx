import React, { useState } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';

interface HeroProps {
  whatsappNumber: string;
}

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Maskot 3D Eksklusif',
    description: 'Karakter khusus sesuai seragam & warna brand usaha Anda.',
  },
  {
    index: '02',
    title: 'Suara Narator Natural',
    description: 'Host muda Indonesia santai & meyakinkan, bukan suara robot kaku.',
  },
  {
    index: '03',
    title: 'Audio-First 60 FPS',
    description: 'Animasi mulus, subtitle neon rapi, siap langsung upload.',
  },
];

export const Hero: React.FC<HeroProps> = ({ whatsappNumber }) => {
  const [imgError, setImgError] = useState(false);

  const consultationUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Halo NJR Motion, saya tertarik konsultasi pembuatan video animasi 3D maskot.'
  )}`;

  return (
    <section id="beranda" className="relative overflow-hidden border-b border-[#1F2937]">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[#39FF14]/[0.07] blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-0 sm:grid-cols-12 sm:gap-6 lg:items-stretch lg:gap-12">
          {/* Mascot Visual Column: top on mobile (<640px), right side on tablet/desktop */}
          <div className="order-first mb-3 flex items-center justify-center sm:order-last sm:col-span-5 sm:mb-0">
            {!imgError ? (
              <img
                src="/assets/aistudio/njr_motion_mascot_transparent.png"
                alt="Maskot 3D Resmi NJR Motion — Studio Animasi Edukasi & Promosi"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="max-h-[155px] w-auto object-contain drop-shadow-[0_18px_38px_rgba(0,0,0,0.7)] sm:max-h-[210px] lg:max-h-[440px]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center sm:py-12">
                <span className="font-display text-2xl font-bold text-[#39FF14]">NJR MOTION</span>
                <span className="mt-2 text-sm text-[#9CA3AF]">
                  Studio Animasi 3D Maskot · Ciamis, Jawa Barat
                </span>
              </div>
            )}
          </div>

          {/* Copy Column */}
          <div className="flex flex-col justify-center text-center sm:col-span-7 sm:text-left">
            <p className="text-[11px] font-semibold tracking-wider text-[#39FF14] sm:text-xs">
              STUDIO ANIMASI 3D MASKOT · UMKM & KREATOR
            </p>

            <h1 className="mt-2 font-display text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-[#F9FAFB] [text-wrap:balance] sm:mt-3.5 sm:text-3xl md:text-4xl lg:text-[3.25rem] lg:leading-[1.1]">
              Bikin Bisnis Makin Dipercaya Lewat Video Animasi 3D Maskot!
            </h1>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:mt-4 sm:text-base lg:text-lg">
              Solusi konten promosi &amp; edukasi siap tayang untuk TikTok, Instagram Reels, YouTube Shorts, Facebook Reels, X (Twitter), hingga WhatsApp Story tanpa perlu ribet tampil di depan kamera. Lengkap dengan desain maskot khusus brand, naskah persuasif, suara narator natural, dan subtitle rapi.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:justify-start sm:gap-4">
              <a
                href="#paket"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#39FF14] px-5 py-3 text-sm font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap shrink-0 neon-glow sm:px-6 sm:py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16]"
              >
                <span>Pilih Paket Layanan</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827] px-5 py-3 text-sm font-semibold text-[#F9FAFB] transition-colors duration-150 hover:border-[#39FF14]/60 hover:text-[#39FF14] whitespace-nowrap shrink-0 sm:px-6 sm:py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#39FF14]" aria-hidden="true" />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Highlights Row below split */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-3 lg:mt-12 lg:gap-6">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.index}
              className="rounded-xl border border-[#1F2937] bg-[#111827] p-6 transition-colors duration-150 hover:border-[#39FF14]/35"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#39FF14]">
                  {item.index}
                </span>
                <span aria-hidden="true" className="text-[#1F2937]">
                  /
                </span>
                <h2 className="font-display text-lg font-bold text-[#F9FAFB]">{item.title}</h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
