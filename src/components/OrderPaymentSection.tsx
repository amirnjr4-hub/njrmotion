import React from 'react';

const ORDER_STEPS = [
  {
    step: '01',
    title: 'Pilih Paket & Isi Brief',
    description:
      'Pilih paket video atau maskot sesuai kebutuhan, lalu lengkapi data singkat brand Anda di formulir keranjang.',
  },
  {
    step: '02',
    title: 'Transfer DP 50% Resmi',
    description:
      'Lakukan pembayaran DP 50% melalui rekening bank atau E-Wallet resmi yang tampil di Keranjang Pesanan, lalu kirim bukti ke WhatsApp.',
  },
  {
    step: '03',
    title: 'Proses Produksi 3D & VO',
    description:
      'Tim kami merancang maskot 3D, menyusun naskah persuasif, merekam narasi natural, dan merender animasi 60 FPS.',
  },
  {
    step: '04',
    title: 'Preview & Pelunasan HD',
    description:
      'Tinjau hasil video beserta revisi minor, selesaikan pelunasan 50%, lalu terima file HD siap upload.',
  },
];

export const OrderPaymentSection: React.FC = () => {
  return (
    <section id="pembayaran" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
            CARA ORDER · ALUR 4 LANGKAH MUDAH
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl [text-wrap:balance]">
            Alur Pemesanan Mudah &amp; Transparan
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            Mulai produksi video animasi 3D maskot bisnis Anda hanya dalam empat langkah praktis.
            Rincian rekening bank dan E-Wallet resmi tersedia langsung di dalam{' '}
            <span className="font-semibold text-[#F9FAFB]">Keranjang Pesanan</span> saat Anda
            memilih paket.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-colors duration-150 hover:border-[#39FF14]/35"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-[#39FF14]">
                Langkah {item.step}
              </span>
              <h3 className="mt-2.5 font-display text-lg font-bold text-[#F9FAFB]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
