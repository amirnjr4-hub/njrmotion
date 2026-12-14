import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, ClientBrief, PaymentConfig } from '../types';
import { formatRupiah } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  paymentConfig: PaymentConfig;
  onUpdateQuantity: (packageId: string, delta: number) => void;
  onRemoveItem: (packageId: string) => void;
  onClearCart: () => void;
}

const INITIAL_BRIEF: ClientBrief = {
  clientName: '',
  brandName: '',
  businessField: '',
  visualStyle: 'Hijau Neon (#39FF14)',
  notes: '',
};

const VISUAL_PRESETS = [
  'Hijau Neon (#39FF14)',
  'Biru Profesional & Putih',
  'Merah / Oranye Kuliner',
  'Emas & Hitam Elegan',
  'Sesuai Warna Logo Brand',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  paymentConfig,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [brief, setBrief] = useState<ClientBrief>(INITIAL_BRIEF);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + item.pkg.price * item.quantity, 0);
  const dpAmount = Math.round(totalAmount * 0.5);

  const primaryWallet = paymentConfig.ewallets[0] ?? {
    id: 'default',
    provider: 'DANA / GoPay / OVO / ShopeePay',
    number: '082120000303',
    accountName: 'Amir Nurjaman',
  };

  const buildWhatsAppUrl = (): string => {
    const packageLines = cart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.pkg.title} (x${item.quantity}) — ${formatRupiah(
            item.pkg.price * item.quantity
          )}`
      )
      .join('\n');

    const bankLines = (paymentConfig.bankAccounts ?? [])
      .map((b) => `• ${b.bankName}: ${b.number} (a.n. ${b.accountName})`)
      .join('\n');

    const walletLines = paymentConfig.ewallets
      .map((w) => `• ${w.provider}: ${w.number} (a.n. ${w.accountName})`)
      .join('\n');

    const message = [
      'Halo *NJR Motion*, saya ingin memesan pembuatan video animasi 3D maskot dengan rincian berikut:',
      '',
      '*DAFTAR PAKET DIPILIH:*',
      packageLines,
      '',
      `*Total Biaya:* ${formatRupiah(totalAmount)}`,
      `*Estimasi DP 50%:* ${formatRupiah(dpAmount)}`,
      '',
      '*DATA BRIEF KLIEN:*',
      `• Nama Klien / Pemilik: ${brief.clientName.trim()}`,
      `• Nama Brand / Toko / Channel: ${brief.brandName.trim()}`,
      `• Bidang Usaha & Produk Utama: ${brief.businessField.trim() || '-'}`,
      `• Gaya Visual / Warna Brand: ${brief.visualStyle.trim() || 'Hijau Neon (#39FF14)'}`,
      `• Catatan / Link Referensi: ${brief.notes.trim() || '-'}`,
      '',
      '*INFO PEMBAYARAN RESMI (BANK & E-WALLET):*',
      bankLines,
      walletLines || `• E-Wallet: ${primaryWallet.number} (a.n. ${primaryWallet.accountName})`,
      '',
      'Mohon informasi ketersediaan slot produksi agar saya bisa segera transfer DP 50%. Terima kasih!',
    ]
      .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
      .join('\n');

    return `https://wa.me/${paymentConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (cart.length === 0) {
      setErrorMsg('Pilih minimal 1 paket layanan terlebih dahulu sebelum mengirim pesanan.');
      return;
    }

    if (!brief.clientName.trim() || !brief.brandName.trim()) {
      setErrorMsg('Nama Klien / Pemilik Usaha dan Nama Brand / Toko / Channel wajib diisi.');
      return;
    }

    const waUrl = buildWhatsAppUrl();
    setSubmittedWaUrl(waUrl);

    // Open WhatsApp without window.open
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} aria-hidden="true" />

      <div className="flex h-full w-full max-w-xl flex-col border-l border-[#1F2937] bg-[#090D16] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#1F2937] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#39FF14]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-display text-lg font-bold text-[#F9FAFB]">
              Keranjang Pesanan &amp; Brief
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang pesanan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-[#9CA3AF] transition-colors hover:border-[#39FF14]/50 hover:text-[#F9FAFB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Selected Packages List */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-[#9CA3AF]">
                PAKET DIPILIH
              </h3>
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#9CA3AF] hover:text-red-400 cursor-pointer"
                >
                  Kosongkan Keranjang
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="mt-3 rounded-xl border border-[#1F2937] bg-[#111827] p-6 text-center">
                <p className="text-sm text-[#9CA3AF]">
                  Keranjang pesanan Anda masih kosong.
                </p>
                <a
                  href="#paket"
                  onClick={onClose}
                  className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#39FF14] px-4 py-2 text-xs font-bold text-[#090D16] hover:brightness-105"
                >
                  Lihat Katalog Paket
                </a>
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.pkg.id}
                    className="flex flex-col gap-3 rounded-xl border border-[#1F2937] bg-[#111827] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#39FF14]">{item.pkg.category}</p>
                      <p className="mt-0.5 text-sm font-bold text-[#F9FAFB]">{item.pkg.title}</p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-[#9CA3AF]">
                        {formatRupiah(item.pkg.price)} / item
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="inline-flex items-center rounded-lg border border-[#1F2937] bg-[#090D16]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.pkg.id, -1)}
                          aria-label={`Kurangi jumlah ${item.pkg.title}`}
                          className="flex h-8 w-8 items-center justify-center text-[#9CA3AF] hover:text-[#F9FAFB] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center font-mono text-xs font-semibold tabular-nums text-[#F9FAFB]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.pkg.id, 1)}
                          aria-label={`Tambah jumlah ${item.pkg.title}`}
                          className="flex h-8 w-8 items-center justify-center text-[#9CA3AF] hover:text-[#F9FAFB] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-mono text-sm font-semibold tabular-nums text-[#F9FAFB]">
                          {formatRupiah(item.pkg.price * item.quantity)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.pkg.id)}
                        aria-label={`Hapus ${item.pkg.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Totals summary */}
                <div className="rounded-xl border border-[#39FF14]/35 bg-[#111827] p-4">
                  <div className="flex items-center justify-between text-sm text-[#9CA3AF]">
                    <span>Total Biaya Layanan</span>
                    <span className="font-mono text-base font-bold tabular-nums text-[#F9FAFB]">
                      {formatRupiah(totalAmount)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-[#1F2937] pt-2 text-sm">
                    <span className="font-semibold text-[#39FF14]">Estimasi DP 50%</span>
                    <span className="font-mono text-lg font-bold tabular-nums text-[#39FF14]">
                      {formatRupiah(dpAmount)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                    Transfer resmi via Bank (Mandiri / BRI / SeaBank) atau E-Wallet{' '}
                    <span className="font-mono text-[#F9FAFB]">{primaryWallet.number}</span> a.n.{' '}
                    <span className="text-[#F9FAFB]">{primaryWallet.accountName}</span>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Client Brief Form */}
          <form id="client-brief-form" onSubmit={handleSubmit} className="mt-7 space-y-4">
            <h3 className="border-t border-[#1F2937] pt-6 text-xs font-semibold tracking-wider text-[#9CA3AF]">
              DATA BRIEF SINGKAT KLIEN
            </h3>

            <div>
              <label htmlFor="brief-client-name" className="block text-xs font-semibold text-[#F9FAFB]">
                Nama Klien / Pemilik Usaha <span className="text-[#39FF14]">*</span>
              </label>
              <input
                id="brief-client-name"
                type="text"
                required
                value={brief.clientName}
                onChange={(e) => {
                  setBrief((prev) => ({ ...prev, clientName: e.target.value }));
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Contoh: Budi Santoso"
                className="mt-1.5 w-full rounded-xl border border-[#1F2937] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder-[#9CA3AF]/50 focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="brief-brand-name" className="block text-xs font-semibold text-[#F9FAFB]">
                Nama Brand / Toko / Channel <span className="text-[#39FF14]">*</span>
              </label>
              <input
                id="brief-brand-name"
                type="text"
                required
                value={brief.brandName}
                onChange={(e) => {
                  setBrief((prev) => ({ ...prev, brandName: e.target.value }));
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Contoh: Bakso Mas Budi / Channel TechID"
                className="mt-1.5 w-full rounded-xl border border-[#1F2937] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder-[#9CA3AF]/50 focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="brief-business-field" className="block text-xs font-semibold text-[#F9FAFB]">
                Bidang Usaha &amp; Produk Utama
              </label>
              <input
                id="brief-business-field"
                type="text"
                value={brief.businessField}
                onChange={(e) => setBrief((prev) => ({ ...prev, businessField: e.target.value }))}
                placeholder="Contoh: Kuliner UMKM, Konter HP & Aksesoris, Edukasi Bisnis"
                className="mt-1.5 w-full rounded-xl border border-[#1F2937] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder-[#9CA3AF]/50 focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="brief-visual-style" className="block text-xs font-semibold text-[#F9FAFB]">
                Pilihan Gaya Visual / Warna Brand
              </label>
              <input
                id="brief-visual-style"
                type="text"
                value={brief.visualStyle}
                onChange={(e) => setBrief((prev) => ({ ...prev, visualStyle: e.target.value }))}
                placeholder="Hijau Neon (#39FF14)"
                className="mt-1.5 w-full rounded-xl border border-[#1F2937] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder-[#9CA3AF]/50 focus:border-[#39FF14] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {VISUAL_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBrief((prev) => ({ ...prev, visualStyle: preset }))}
                    className={`rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                      brief.visualStyle === preset
                        ? 'border-[#39FF14] bg-[#39FF14]/15 text-[#39FF14]'
                        : 'border-[#1F2937] bg-[#111827] text-[#9CA3AF] hover:text-[#F9FAFB]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="brief-notes" className="block text-xs font-semibold text-[#F9FAFB]">
                Catatan Tambahan / Link Referensi
              </label>
              <textarea
                id="brief-notes"
                rows={3}
                value={brief.notes}
                onChange={(e) => setBrief((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Tuliskan seragam maskot, target audiens, atau tautan referensi video jika ada..."
                className="mt-1.5 w-full rounded-xl border border-[#1F2937] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder-[#9CA3AF]/50 focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {submittedWaUrl && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-[#39FF14]/40 bg-[#39FF14]/10 p-3.5 text-xs text-[#F9FAFB]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39FF14]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#39FF14]">
                    Pesanan &amp; Brief siap dikirim ke WhatsApp!
                  </p>
                  <a
                    href={submittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-semibold underline hover:text-[#39FF14]"
                  >
                    <span>Buka WhatsApp secara manual jika tab tidak terbuka</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Drawer Sticky Footer Action */}
        <div className="border-t border-[#1F2937] bg-[#090D16] px-5 py-4 sm:px-6">
          <button
            type="submit"
            form="client-brief-form"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#39FF14] px-5 py-3.5 text-sm font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer neon-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Kirim Pesanan &amp; Brief ke WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
