import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';

interface FaqFinalCtaSectionProps {
  whatsappNumber: string;
}

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Berapa lama proses pembuatan 1 video animasi 3D maskot?',
    answer:
      'Proses pengerjaan standar memakan waktu 2–3 hari kerja setelah DP 50% dan brief kami terima. Jika Anda membutuhkan konten mendadak, tersedia Layanan Express 24 Jam Jadi.',
  },
  {
    id: 'faq-2',
    question: 'Saya belum punya maskot dan naskah sama sekali, apakah dibantu?',
    answer:
      'Ya, kami bantu dari nol. Setiap paket video sudah termasuk pembuatan desain maskot 3D khusus sesuai seragam atau warna brand Anda, lengkap dengan penulisan naskah persuasif.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana jika ada bagian yang kurang cocok, apakah bisa revisi?',
    answer:
      'Anda mendapatkan garansi gratis 2x revisi minor untuk penyesuaian teks subtitle, tempo atau intonasi audio, maupun detail visual sebelum file HD final dikirim.',
  },
  {
    id: 'faq-4',
    question: 'Apa saja bahan yang perlu saya kirim setelah transfer DP 50%?',
    answer:
      'Cukup kirimkan logo usaha, foto produk atau seragam yang ingin dijadikan referensi karakter maskot, serta poin promo atau pesan utama yang ingin disampaikan lewat WhatsApp.',
  },
  {
    id: 'faq-5',
    question: 'Apakah karakter maskot yang dibuat bisa dipakai lagi untuk order berikutnya?',
    answer:
      'Bisa. Karakter maskot brand Anda tersimpan di arsip studio kami sehingga pemesanan video selanjutnya jauh lebih cepat dan identitas visual konten Anda tetap konsisten.',
  },
];

export const FaqFinalCtaSection: React.FC<FaqFinalCtaSectionProps> = ({ whatsappNumber }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Halo NJR Motion, saya ingin mengamankan slot jadwal produksi video animasi 3D maskot.'
  )}`;

  return (
    <section id="faq" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* FAQ Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
              PERTANYAAN UMUM (FAQ)
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-3xl [text-wrap:balance]">
              Masih Ada Pertanyaan Sebelum Memesan?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
              Temukan jawaban cepat seputar durasi produksi, revisi, bahan brief, hingga penggunaan
              ulang karakter maskot brand Anda.
            </p>
          </div>

          <div className="divide-y divide-[#1F2937] overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#090D16]/35 sm:px-6 sm:py-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#39FF14]"
                  >
                    <span className="font-display text-sm font-bold text-[#F9FAFB] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#39FF14] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#1F2937]/70 bg-[#090D16]/25 px-5 py-4 text-sm leading-relaxed text-[#9CA3AF] sm:px-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final Conversion CTA Banner */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#39FF14]/45 bg-[#111827] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#39FF14]/12 blur-[90px]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
                MULAI PRODUKSI SEKARANG
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#F9FAFB] sm:text-3xl [text-wrap:balance]">
                Slot Produksi Mingguan Terbatas — Amankan Jadwal Video Brand Anda Hari Ini!
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Pilih paket layanan yang paling sesuai atau konsultasikan konsep maskot Anda secara
                gratis dengan tim NJR Motion.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#paket"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#39FF14] px-6 py-3.5 text-sm font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap neon-glow-sm"
              >
                <span>Pilih Paket Layanan</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F2937] bg-[#090D16] px-5 py-3.5 text-sm font-semibold text-[#F9FAFB] transition-colors duration-150 hover:border-[#39FF14]/60 hover:text-[#39FF14] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#39FF14]" aria-hidden="true" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
