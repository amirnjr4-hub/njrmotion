import React from 'react';
import { ArrowDownRight, CheckCircle2 } from 'lucide-react';

const CREDIBILITY_METRICS = [
  {
    value: '60 FPS Full HD',
    label: 'Animasi mulus siap upload TikTok, Reels & Shorts',
  },
  {
    value: '100% Suara Manusia',
    label: 'Narator muda Indonesia natural, bukan robot kaku',
  },
  {
    value: 'Gratis Riset Ide',
    label: 'Dibantu konsep konten relevan untuk audiens usaha Anda',
  },
  {
    value: 'Garansi 2x Revisi',
    label: 'Bebas penyesuaian teks, audio, atau detail visual',
  },
];

const PAIN_POINTS = [
  {
    index: '01',
    title: 'Malu atau Tidak Sempat Tampil Depan Kamera',
    description:
      'Banyak pemilik usaha enggan bicara di depan kamera atau kewalahan meluangkan waktu syuting di tengah operasional toko.',
  },
  {
    index: '02',
    title: 'Kehabisan Ide Naskah Jualan yang Menarik',
    description:
      'Konten sepi penonton karena bingung menyusun kalimat pembuka (hook) dan edukasi yang memancing calon pembeli untuk menyimak.',
  },
  {
    index: '03',
    title: 'Biaya Sewa Talent, Studio & Editor Mahal',
    description:
      'Merekrut host, kameramen, dan editor video secara terpisah membutuhkan anggaran jutaan rupiah setiap bulan.',
  },
];

const SOLUTION_POINTS = [
  'Desain maskot 3D eksklusif sesuai seragam & warna brand Anda',
  'Naskah promosi & edukasi persuasif disusun oleh tim kreatif',
  'Rekaman Voice Over natural + musik latar & efek suara profesional',
  'Editing 60 FPS Full HD + subtitle neon rapi siap langsung posting',
];

export const ConversionSection: React.FC = () => {
  return (
    <section id="solusi" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Compact Social Proof Credibility Strip */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#1F2937] bg-[#1F2937] sm:grid-cols-2 lg:grid-cols-4">
          {CREDIBILITY_METRICS.map((item) => (
            <div key={item.value} className="bg-[#111827] px-5 py-4 sm:px-6">
              <p className="font-display text-base font-bold text-[#39FF14]">{item.value}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Problem & Solution Split */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 3 Common UMKM Problems */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
                MASALAH UMUM KONTEN BISNIS
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-3xl [text-wrap:balance]">
                Kenapa Banyak UMKM Kesulitan Konsisten Bikin Konten?
              </h2>
            </div>

            <div className="mt-6 divide-y divide-[#1F2937] rounded-2xl border border-[#1F2937] bg-[#111827]">
              {PAIN_POINTS.map((pain) => (
                <div key={pain.index} className="flex items-start gap-4 p-5 sm:px-6">
                  <span className="mt-0.5 font-mono text-xs font-bold tabular-nums text-[#39FF14]">
                    {pain.index}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#F9FAFB]">{pain.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                      {pain.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: NJR Motion Solution Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#39FF14]/45 bg-[#111827] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
                SOLUSI NJR MOTION
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#F9FAFB] [text-wrap:balance]">
                Terima Beres dari Naskah sampai Video Siap Upload
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                Anda cukup fokus melayani pelanggan. Biarkan maskot 3D brand Anda yang tampil aktif
                mengedukasi dan meyakinkan calon pembeli setiap hari di media sosial.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#1F2937] pt-5">
                {SOLUTION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#F9FAFB]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#39FF14]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="#paket"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#39FF14] px-5 py-3.5 text-sm font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] neon-glow-sm"
              >
                <span>Lihat Paket Mulai Rp 150rb</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
