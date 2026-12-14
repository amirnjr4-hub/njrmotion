import React, { useState } from 'react';
import { Check, Copy, Landmark, MessageCircle, ShieldCheck, Smartphone } from 'lucide-react';
import { PaymentConfig } from '../types';
import { BankBrandLogo, EWalletBrandLogos } from './PaymentBrandLogos';

interface OrderPaymentSectionProps {
  paymentConfig: PaymentConfig;
}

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
      'Lakukan pembayaran DP 50% melalui rekening bank atau E-Wallet resmi NJR Motion, lalu kirim bukti ke WhatsApp.',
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

export const OrderPaymentSection: React.FC<OrderPaymentSectionProps> = ({ paymentConfig }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyNumber = async (key: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = number;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2500);
  };

  const waConfirmUrl = `https://wa.me/${paymentConfig.whatsappNumber}?text=${encodeURIComponent(
    'Halo NJR Motion, saya ingin mengonfirmasi bukti transfer pembayaran.'
  )}`;

  return (
    <section id="pembayaran" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
            CARA ORDER &amp; PEMBAYARAN RESMI
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl [text-wrap:balance]">
            Alur Pemesanan Mudah &amp; Transparan
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF]">
            Mulai produksi video animasi 3D maskot bisnis Anda hanya dalam empat langkah praktis.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Clean Split Payment Ledger (Single Elevation, Zero Nested Boxes) */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#1F2937] pt-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Summary & Security Note */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
              SALURAN PEMBAYARAN RESMI
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-3xl [text-wrap:balance]">
              Transfer Bank &amp; E-Wallet Resmi NJR Motion
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
              Pilih salah satu rekening bank atau E-Wallet di samping untuk melakukan transfer DP
              50% maupun pelunasan akhir. Klik tombol salin untuk menyalin nomor secara instan.
            </p>

            {/* Hairline Security Notice */}
            <div className="mt-6 flex items-start gap-3 border-t border-[#1F2937] pt-6">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#39FF14]" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#9CA3AF]">
                <p className="font-semibold text-[#F9FAFB]">Verifikasi &amp; Keamanan Transaksi</p>
                <p className="mt-1">
                  Semua transaksi resmi hanya ditujukan atas nama{' '}
                  <strong className="text-[#F9FAFB]">Amir Nurjaman</strong>. Setelah transfer,
                  kirimkan bukti pembayaran ke WhatsApp resmi{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#39FF14]">
                    {paymentConfig.whatsappDisplay}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={waConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827] px-5 py-3 text-sm font-semibold text-[#F9FAFB] transition-colors duration-150 hover:border-[#39FF14]/60 hover:text-[#39FF14] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#39FF14]" aria-hidden="true" />
                <span>Konfirmasi Bukti Transfer</span>
              </a>
            </div>
          </div>

          {/* Right Unified Payment Ledger Card */}
          <div className="overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] lg:col-span-7">
            {/* Bank Accounts Section */}
            {paymentConfig.bankAccounts.length > 0 && (
              <div>
                <div className="flex items-center justify-between border-b border-[#1F2937] bg-[#090D16]/45 px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F9FAFB]">
                    <Landmark className="h-4 w-4 text-[#39FF14]" aria-hidden="true" />
                    <span>TRANSFER BANK RESMI</span>
                  </div>
                  <span className="text-xs text-[#9CA3AF]">a.n. AMIR NURJAMAN</span>
                </div>

                <div className="divide-y divide-[#1F2937]">
                  {paymentConfig.bankAccounts.map((bank) => {
                    const copyId = `bank-${bank.id}`;
                    const isCopied = copiedKey === copyId;
                    return (
                      <div
                        key={bank.id}
                        className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#090D16]/30 sm:flex-row sm:items-center sm:px-6"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <BankBrandLogo bankName={bank.bankName} />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#F9FAFB]">{bank.bankName}</p>
                            <p className="text-xs text-[#9CA3AF]">a.n. {bank.accountName}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className="font-mono text-base font-bold tracking-wide tabular-nums text-[#39FF14] sm:text-lg">
                            {bank.number}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleCopyNumber(copyId, bank.number)}
                            aria-label={`Salin nomor rekening ${bank.bankName}`}
                            className={`inline-flex min-w-[6.5rem] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                              isCopied
                                ? 'border-[#39FF14] bg-[#39FF14] text-[#090D16]'
                                : 'border-[#1F2937] bg-[#090D16] text-[#F9FAFB] hover:border-[#39FF14]/60 hover:text-[#39FF14]'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* E-Wallet Section */}
            {paymentConfig.ewallets.length > 0 && (
              <div className={paymentConfig.bankAccounts.length > 0 ? 'border-t border-[#1F2937]' : ''}>
                <div className="flex items-center justify-between border-b border-[#1F2937] bg-[#090D16]/45 px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F9FAFB]">
                    <Smartphone className="h-4 w-4 text-[#39FF14]" aria-hidden="true" />
                    <span>E-WALLET RESMI</span>
                  </div>
                  <span className="text-xs text-[#9CA3AF]">Bebas Biaya Admin</span>
                </div>

                <div className="divide-y divide-[#1F2937]">
                  {paymentConfig.ewallets.map((wallet) => {
                    const copyId = `ewallet-${wallet.id}`;
                    const isCopied = copiedKey === copyId;
                    return (
                      <div
                        key={wallet.id}
                        className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#090D16]/30 sm:flex-row sm:items-center sm:px-6"
                      >
                        <div className="min-w-0 space-y-2">
                          <EWalletBrandLogos provider={wallet.provider} />
                          <div>
                            <p className="text-sm font-semibold text-[#F9FAFB]">{wallet.provider}</p>
                            <p className="text-xs text-[#9CA3AF]">a.n. {wallet.accountName}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className="font-mono text-base font-bold tracking-wide tabular-nums text-[#39FF14] sm:text-lg">
                            {wallet.number}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleCopyNumber(copyId, wallet.number)}
                            aria-label={`Salin nomor E-Wallet ${wallet.provider}`}
                            className={`inline-flex min-w-[6.5rem] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                              isCopied
                                ? 'border-[#39FF14] bg-[#39FF14] text-[#090D16]'
                                : 'border-[#39FF14]/50 bg-[#090D16] text-[#39FF14] hover:bg-[#39FF14] hover:text-[#090D16]'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Subtle Copy Confirmation Footer Bar */}
            {copiedKey && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center justify-center gap-2 border-t border-[#39FF14]/30 bg-[#39FF14]/10 px-5 py-2.5 text-xs font-semibold text-[#39FF14]"
              >
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {copiedKey.startsWith('ewallet-')
                    ? 'Nomor E-Wallet berhasil disalin!'
                    : 'Nomor rekening berhasil disalin!'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
