import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { ADMIN_PIN_DEFAULT } from '../data/defaults';
import {
  BankAccount,
  EWalletAccount,
  PackageCategory,
  PaymentConfig,
  PortfolioItem,
  ServicePackage,
  VideoFormat,
} from '../types';
import { extractYouTubeId, formatRupiah } from '../utils/format';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  packages: ServicePackage[];
  portfolio: PortfolioItem[];
  paymentConfig: PaymentConfig;
  onUpdatePackages: (next: ServicePackage[]) => void;
  onResetPackages: () => void;
  onUpdatePortfolio: (next: PortfolioItem[]) => void;
  onResetPortfolio: () => void;
  onUpdatePayment: (next: PaymentConfig) => void;
  onResetPayment: () => void;
}

type AdminTab = 'packages' | 'portfolio' | 'payment';

const PACKAGE_CATEGORIES: PackageCategory[] = [
  'Paket Satuan',
  'Paket Bulanan UMKM',
  'Add-On & Aset',
  'Website & Bundling',
];

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  onClose,
  packages,
  portfolio,
  paymentConfig,
  onUpdatePackages,
  onResetPackages,
  onUpdatePortfolio,
  onResetPortfolio,
  onUpdatePayment,
  onResetPayment,
}) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('packages');
  const [feedback, setFeedback] = useState<string | null>(null);

  // New Package Draft
  const [newPkgTitle, setNewPkgTitle] = useState('');
  const [newPkgCategory, setNewPkgCategory] = useState<PackageCategory>('Paket Satuan');
  const [newPkgPrice, setNewPkgPrice] = useState('150000');
  const [newPkgHighlight, setNewPkgHighlight] = useState('');
  const [newPkgDesc, setNewPkgDesc] = useState('');

  // New Portfolio Draft
  const [newPortUrl, setNewPortUrl] = useState('');
  const [newPortTitle, setNewPortTitle] = useState('');
  const [newPortCategory, setNewPortCategory] = useState('Sekolah & Instansi');
  const [newPortFormat, setNewPortFormat] = useState<VideoFormat>('9:16 Shorts');
  const [newPortBadge, setNewPortBadge] = useState('');
  const [newPortHook, setNewPortHook] = useState('');
  const [newPortCtaText, setNewPortCtaText] = useState('');
  const [newPortCtaMessage, setNewPortCtaMessage] = useState('');
  const [portError, setPortError] = useState<string | null>(null);

  // Payment Draft
  const [bankAccountsDraft, setBankAccountsDraft] = useState<BankAccount[]>(
    paymentConfig.bankAccounts ?? []
  );
  const [ewalletsDraft, setEwalletsDraft] = useState<EWalletAccount[]>(paymentConfig.ewallets);
  const [waNumberDraft, setWaNumberDraft] = useState(paymentConfig.whatsappNumber);
  const [waDisplayDraft, setWaDisplayDraft] = useState(paymentConfig.whatsappDisplay);

  useEffect(() => {
    if (isOpen) {
      setBankAccountsDraft(paymentConfig.bankAccounts ?? []);
      setEwalletsDraft(paymentConfig.ewallets);
      setWaNumberDraft(paymentConfig.whatsappNumber);
      setWaDisplayDraft(paymentConfig.whatsappDisplay);
    } else {
      setPinInput('');
      setPinError(null);
      setFeedback(null);
      setPortError(null);
    }
  }, [isOpen, paymentConfig]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN_DEFAULT) {
      setIsUnlocked(true);
      setPinError(null);
      setPinInput('');
    } else {
      setPinError('PIN tidak sesuai. Silakan coba lagi.');
    }
  };

  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkgTitle.trim()) return;
    const numericPrice = Math.max(0, Number(newPkgPrice) || 0);
    const created: ServicePackage = {
      id: `pkg-${Date.now()}`,
      title: newPkgTitle.trim(),
      category: newPkgCategory,
      price: numericPrice,
      highlight: newPkgHighlight.trim() || undefined,
      description: newPkgDesc.trim() || 'Paket produksi animasi 3D maskot profesional.',
    };
    onUpdatePackages([...packages, created]);
    setNewPkgTitle('');
    setNewPkgPrice('150000');
    setNewPkgHighlight('');
    setNewPkgDesc('');
    notify('Paket layanan baru berhasil ditambahkan.');
  };

  const handlePackageFieldChange = (
    id: string,
    field: keyof ServicePackage,
    value: string | number | string[]
  ) => {
    const next = packages.map((p) => (p.id === id ? { ...p, [field]: value } : p));
    onUpdatePackages(next);
  };

  const handleDeletePackage = (id: string) => {
    onUpdatePackages(packages.filter((p) => p.id !== id));
    notify('Paket layanan dihapus.');
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    setPortError(null);
    const extractedId = extractYouTubeId(newPortUrl);
    if (!extractedId) {
      setPortError('Link atau ID YouTube tidak valid. Tempel link Shorts, Watch, atau youtu.be.');
      return;
    }
    if (!newPortTitle.trim()) {
      setPortError('Judul video portofolio wajib diisi.');
      return;
    }

    const created: PortfolioItem = {
      id: `port-${Date.now()}`,
      category: newPortCategory.trim() || 'Portofolio',
      title: newPortTitle.trim(),
      format: newPortFormat,
      youtubeId: extractedId,
      badge: newPortBadge.trim() || undefined,
      hook: newPortHook.trim() || undefined,
      ctaText: newPortCtaText.trim() || undefined,
      ctaMessage: newPortCtaMessage.trim() || undefined,
    };
    onUpdatePortfolio([created, ...portfolio]);
    setNewPortUrl('');
    setNewPortTitle('');
    setNewPortBadge('');
    setNewPortHook('');
    setNewPortCtaText('');
    setNewPortCtaMessage('');
    notify('Video portofolio berhasil ditambahkan.');
  };

  const handlePortfolioUrlUpdate = (id: string, rawUrlOrId: string) => {
    const extracted = extractYouTubeId(rawUrlOrId);
    if (!extracted) return;
    const next = portfolio.map((item) =>
      item.id === id ? { ...item, youtubeId: extracted } : item
    );
    onUpdatePortfolio(next);
    notify(`ID YouTube diperbarui ke ${extracted}.`);
  };

  const handlePortfolioMetaUpdate = (
    id: string,
    field: keyof PortfolioItem,
    value: string
  ) => {
    const next = portfolio.map((item) =>
      item.id === id ? { ...item, [field]: value.trim() ? value : undefined } : item
    );
    onUpdatePortfolio(next);
  };

  const handleDeletePortfolio = (id: string) => {
    onUpdatePortfolio(portfolio.filter((item) => item.id !== id));
    notify('Video portofolio dihapus.');
  };

  const handleAddBankRow = () => {
    setBankAccountsDraft((prev) => [
      ...prev,
      {
        id: `bank-${Date.now()}`,
        bankName: 'Bank Baru',
        number: '',
        accountName: 'AMIR NURJAMAN',
      },
    ]);
  };

  const handleAddWalletRow = () => {
    setEwalletsDraft((prev) => [
      ...prev,
      {
        id: `ewallet-${Date.now()}`,
        provider: 'DANA / GoPay',
        number: '082120000303',
        accountName: 'Amir Nurjaman',
      },
    ]);
  };

  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedBanks = bankAccountsDraft.filter((b) => b.bankName.trim() && b.number.trim());
    const cleanedWallets = ewalletsDraft.filter((w) => w.number.trim() && w.provider.trim());
    if (cleanedBanks.length === 0 && cleanedWallets.length === 0) return;

    onUpdatePayment({
      bankAccounts: cleanedBanks,
      ewallets: cleanedWallets,
      whatsappNumber: waNumberDraft.replace(/\D/g, '') || '6282120000303',
      whatsappDisplay: waDisplayDraft.trim() || '082120000303',
    });
    notify('Informasi rekening bank, E-Wallet & WhatsApp berhasil disimpan.');
  };

  const extractedPreviewId = extractYouTubeId(newPortUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#090D16] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1F2937] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#39FF14]" aria-hidden="true" />
            <h2 id="admin-portal-title" className="font-display text-lg font-bold text-[#F9FAFB]">
              Portal Pengelola NJR Motion
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup portal pengelola"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-[#9CA3AF] hover:border-[#39FF14]/50 hover:text-[#F9FAFB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {!isUnlocked ? (
          <form onSubmit={handlePinSubmit} className="mx-auto w-full max-w-sm px-6 py-12">
            <h3 className="font-display text-xl font-bold text-[#F9FAFB]">Verifikasi Akses</h3>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Masukkan PIN pengelola untuk mengubah paket layanan, portofolio, dan info pembayaran.
            </p>

            <div className="mt-6">
              <label htmlFor="admin-pin-input" className="block text-xs font-semibold text-[#F9FAFB]">
                PIN Pengelola
              </label>
              <input
                id="admin-pin-input"
                type="password"
                inputMode="numeric"
                autoFocus
                autoComplete="off"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(null);
                }}
                placeholder="Masukkan PIN"
                className="mt-1.5 w-full rounded-xl border border-[#1F2937] bg-[#111827] px-4 py-3 font-mono text-base tracking-widest text-[#F9FAFB] placeholder-[#9CA3AF]/50 focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            {pinError && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{pinError}</span>
              </div>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[#39FF14] px-5 py-3 text-sm font-bold text-[#090D16] hover:brightness-105 cursor-pointer"
            >
              Masuk ke Portal
            </button>
          </form>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#111827] px-6 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('packages')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'packages'
                      ? 'bg-[#39FF14] text-[#090D16]'
                      : 'text-[#9CA3AF] hover:bg-[#090D16] hover:text-[#F9FAFB]'
                  }`}
                >
                  Paket Layanan ({packages.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('portfolio')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'portfolio'
                      ? 'bg-[#39FF14] text-[#090D16]'
                      : 'text-[#9CA3AF] hover:bg-[#090D16] hover:text-[#F9FAFB]'
                  }`}
                >
                  Portofolio YouTube ({portfolio.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('payment')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'payment'
                      ? 'bg-[#39FF14] text-[#090D16]'
                      : 'text-[#9CA3AF] hover:bg-[#090D16] hover:text-[#F9FAFB]'
                  }`}
                >
                  Rekening &amp; E-Wallet
                </button>
              </div>

              {feedback && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#39FF14]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'packages' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#9CA3AF]">
                      Edit langsung nama, kategori, harga, atau tambah paket baru. Tersimpan otomatis.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onResetPackages();
                        notify('Paket layanan dikembalikan ke default.');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:border-[#39FF14]/50 hover:text-[#F9FAFB] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset ke Default</span>
                    </button>
                  </div>

                  {/* Add Package Form */}
                  <form
                    onSubmit={handleAddPackage}
                    className="rounded-xl border border-[#1F2937] bg-[#111827] p-4 space-y-3"
                  >
                    <h4 className="text-xs font-semibold tracking-wider text-[#39FF14]">
                      TAMBAH PAKET BARU
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <input
                        type="text"
                        required
                        value={newPkgTitle}
                        onChange={(e) => setNewPkgTitle(e.target.value)}
                        placeholder="Nama Paket"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none sm:col-span-2"
                      />
                      <select
                        value={newPkgCategory}
                        onChange={(e) => setNewPkgCategory(e.target.value as PackageCategory)}
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      >
                        {PACKAGE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min={0}
                        step={5000}
                        required
                        value={newPkgPrice}
                        onChange={(e) => setNewPkgPrice(e.target.value)}
                        placeholder="Harga (Rp)"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={newPkgHighlight}
                        onChange={(e) => setNewPkgHighlight(e.target.value)}
                        placeholder="Label Highlight (opsional, mis: Terlaris)"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newPkgDesc}
                        onChange={(e) => setNewPkgDesc(e.target.value)}
                        placeholder="Deskripsi singkat fitur paket"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none sm:col-span-2"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#39FF14] px-4 py-2 text-xs font-bold text-[#090D16] hover:brightness-105 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tambah Paket</span>
                    </button>
                  </form>

                  {/* Existing Packages List */}
                  <div className="space-y-3">
                    {packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="rounded-xl border border-[#1F2937] bg-[#111827] p-4 space-y-3"
                      >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                          <div className="sm:col-span-5">
                            <label className="text-[11px] text-[#9CA3AF]">Nama Paket</label>
                            <input
                              type="text"
                              value={pkg.title}
                              onChange={(e) =>
                                handlePackageFieldChange(pkg.id, 'title', e.target.value)
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className="text-[11px] text-[#9CA3AF]">Kategori</label>
                            <select
                              value={pkg.category}
                              onChange={(e) =>
                                handlePackageFieldChange(
                                  pkg.id,
                                  'category',
                                  e.target.value as PackageCategory
                                )
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            >
                              {PACKAGE_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label className="text-[11px] text-[#9CA3AF]">
                              Harga ({formatRupiah(pkg.price)})
                            </label>
                            <input
                              type="number"
                              min={0}
                              step={5000}
                              value={pkg.price}
                              onChange={(e) =>
                                handlePackageFieldChange(
                                  pkg.id,
                                  'price',
                                  Math.max(0, Number(e.target.value) || 0)
                                )
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2 flex items-end justify-between gap-2">
                            <div className="flex-1">
                              <label className="text-[11px] text-[#9CA3AF]">Highlight</label>
                              <input
                                type="text"
                                value={pkg.highlight ?? ''}
                                onChange={(e) =>
                                  handlePackageFieldChange(pkg.id, 'highlight', e.target.value)
                                }
                                placeholder="-"
                                className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-2.5 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeletePackage(pkg.id)}
                              aria-label={`Hapus ${pkg.title}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1F2937] text-[#9CA3AF] hover:border-red-500/40 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="text-[11px] text-[#9CA3AF]">Deskripsi Singkat</label>
                            <input
                              type="text"
                              value={pkg.description}
                              onChange={(e) =>
                                handlePackageFieldChange(pkg.id, 'description', e.target.value)
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] text-[#9CA3AF]">
                              Rincian Benefit (pisahkan dengan koma)
                            </label>
                            <input
                              type="text"
                              value={(pkg.benefits ?? []).join(', ')}
                              onChange={(e) =>
                                handlePackageFieldChange(
                                  pkg.id,
                                  'benefits',
                                  e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean)
                                )
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#9CA3AF]">
                      Tempel URL YouTube Shorts / Watch atau ID 11 karakter; sistem otomatis
                      mengekstrak ID videonya.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onResetPortfolio();
                        notify('Portofolio dikembalikan ke default.');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:border-[#39FF14]/50 hover:text-[#F9FAFB] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset ke Default</span>
                    </button>
                  </div>

                  {/* YouTube Visibility Tip */}
                  <div className="rounded-xl border border-[#39FF14]/30 bg-[#39FF14]/5 p-3.5 text-xs text-[#D1D5DB] flex items-start gap-2.5">
                    <span className="text-base select-none">💡</span>
                    <div>
                      <p className="font-bold text-[#39FF14]">
                        Tips Thumbnail YouTube Otomatis:
                      </p>
                      <p className="mt-0.5 text-[#9CA3AF] leading-relaxed">
                        Pastikan visibilitas video di <strong>YouTube Studio</strong> diatur ke{' '}
                        <strong className="text-[#F9FAFB]">Publik (Public)</strong> agar server YouTube
                        otomatis menyediakan gambar thumbnail untuk pengunjung. Jika video masih bersifat
                        Pribadi (Private), website akan otomatis menampilkan cover poster 3D maskot NJR Motion.
                      </p>
                    </div>
                  </div>

                  {/* Add Portfolio Form */}
                  <form
                    onSubmit={handleAddPortfolio}
                    className="rounded-xl border border-[#1F2937] bg-[#111827] p-4 space-y-3"
                  >
                    <h4 className="text-xs font-semibold tracking-wider text-[#39FF14]">
                      TAMBAH VIDEO PORTOFOLIO
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <input
                          type="text"
                          value={newPortUrl}
                          onChange={(e) => {
                            setNewPortUrl(e.target.value);
                            if (portError) setPortError(null);
                          }}
                          placeholder="Tempel Link YouTube Shorts / Watch atau ID"
                          className="w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                        />
                        {newPortUrl.trim() && (
                          <p className="mt-1 font-mono text-[11px] text-[#9CA3AF]">
                            ID Terdeteksi:{' '}
                            <span className={extractedPreviewId ? 'text-[#39FF14]' : 'text-red-400'}>
                              {extractedPreviewId ?? 'Tidak valid'}
                            </span>
                          </p>
                        )}
                      </div>
                      <input
                        type="text"
                        value={newPortTitle}
                        onChange={(e) => {
                          setNewPortTitle(e.target.value);
                          if (portError) setPortError(null);
                        }}
                        placeholder="Judul Video Portofolio"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none self-start"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={newPortCategory}
                        onChange={(e) => setNewPortCategory(e.target.value)}
                        placeholder="Kategori Target (mis: Sekolah & Instansi / UMKM)"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newPortBadge}
                        onChange={(e) => setNewPortBadge(e.target.value)}
                        placeholder="Badge (mis: PPDB & PROFIL SEKOLAH)"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                      <select
                        value={newPortFormat}
                        onChange={(e) => setNewPortFormat(e.target.value as VideoFormat)}
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      >
                        <option value="9:16 Shorts">9:16 Shorts</option>
                        <option value="16:9 HD">16:9 HD</option>
                      </select>
                    </div>

                    <div>
                      <input
                        type="text"
                        value={newPortHook}
                        onChange={(e) => setNewPortHook(e.target.value)}
                        placeholder="Hook Singkat Video (mis: Sampaikan jadwal gelombang dan fasilitas...)"
                        className="w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={newPortCtaText}
                        onChange={(e) => setNewPortCtaText(e.target.value)}
                        placeholder="Teks Tombol Aksi (mis: Pesan Versi Sekolah / Instansi →)"
                        className="rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newPortCtaMessage}
                          onChange={(e) => setNewPortCtaMessage(e.target.value)}
                          placeholder="Pesan WA Otomatis (mis: Halo NJR Motion, saya tertarik...)"
                          className="flex-1 rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#39FF14] px-4 py-2 text-xs font-bold text-[#090D16] hover:brightness-105 cursor-pointer shrink-0"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Tambah Video</span>
                        </button>
                      </div>
                    </div>

                    {portError && <p className="text-xs text-red-400">{portError}</p>}
                  </form>

                  {/* Portfolio List */}
                  <div className="space-y-4">
                    {portfolio.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#1F2937] bg-[#111827] p-4 space-y-3"
                      >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                          <div className="sm:col-span-5">
                            <label className="text-[11px] text-[#9CA3AF]">Judul Video</label>
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) =>
                                handlePortfolioMetaUpdate(item.id, 'title', e.target.value)
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className="text-[11px] text-[#9CA3AF]">Kategori Target</label>
                            <input
                              type="text"
                              value={item.category}
                              onChange={(e) =>
                                handlePortfolioMetaUpdate(item.id, 'category', e.target.value)
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="text-[11px] text-[#9CA3AF]">Format</label>
                            <select
                              value={item.format}
                              onChange={(e) =>
                                handlePortfolioMetaUpdate(item.id, 'format', e.target.value)
                              }
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            >
                              <option value="9:16 Shorts">9:16 Shorts</option>
                              <option value="16:9 HD">16:9 HD</option>
                            </select>
                          </div>
                          <div className="sm:col-span-2 flex items-end justify-end">
                            <button
                              type="button"
                              onClick={() => handleDeletePortfolio(item.id)}
                              aria-label={`Hapus ${item.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2937] text-[#9CA3AF] hover:border-red-500/40 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="text-[11px] text-[#9CA3AF]">Badge / Highlight Label</label>
                            <input
                              type="text"
                              value={item.badge ?? ''}
                              onChange={(e) =>
                                handlePortfolioMetaUpdate(item.id, 'badge', e.target.value)
                              }
                              placeholder="mis: PPDB & PROFIL SEKOLAH"
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] text-[#9CA3AF]">
                              Ganti Link / ID YouTube (Aktif:{' '}
                              <span className="font-mono text-[#39FF14]">{item.youtubeId}</span>)
                            </label>
                            <input
                              type="text"
                              defaultValue={item.youtubeId}
                              onBlur={(e) => handlePortfolioUrlUpdate(item.id, e.target.value)}
                              placeholder="Tempel URL YouTube baru lalu klik di luar kolom"
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] text-[#9CA3AF]">Hook Singkat</label>
                          <input
                            type="text"
                            value={item.hook ?? ''}
                            onChange={(e) =>
                              handlePortfolioMetaUpdate(item.id, 'hook', e.target.value)
                            }
                            placeholder="Hook persuasif video..."
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="text-[11px] text-[#9CA3AF]">Teks Tombol Aksi</label>
                            <input
                              type="text"
                              value={item.ctaText ?? ''}
                              onChange={(e) =>
                                handlePortfolioMetaUpdate(item.id, 'ctaText', e.target.value)
                              }
                              placeholder="mis: Pesan Versi Usaha Anda →"
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] text-[#9CA3AF]">Pesan WhatsApp Otomatis</label>
                            <input
                              type="text"
                              value={item.ctaMessage ?? ''}
                              onChange={(e) =>
                                handlePortfolioMetaUpdate(item.id, 'ctaMessage', e.target.value)
                              }
                              placeholder="mis: Halo NJR Motion, saya tertarik membuat video..."
                              className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] text-[#9CA3AF]">
                            Custom Thumbnail URL (Opsional — kosongkan jika ingin cover YouTube otomatis)
                          </label>
                          <input
                            type="text"
                            value={item.thumbnailUrl ?? ''}
                            onChange={(e) =>
                              handlePortfolioMetaUpdate(item.id, 'thumbnailUrl', e.target.value)
                            }
                            placeholder="https://... atau /assets/..."
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'payment' && (
                <form onSubmit={handleSavePayment} className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#9CA3AF]">
                      Kelola daftar rekening bank resmi, E-Wallet, dan nomor WhatsApp konfirmasi.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onResetPayment();
                        notify('Pengaturan rekening & E-Wallet dikembalikan ke default.');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:border-[#39FF14]/50 hover:text-[#F9FAFB] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset ke Default</span>
                    </button>
                  </div>

                  {/* Bank Accounts Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold tracking-wider text-[#39FF14]">
                      REKENING BANK RESMI
                    </h4>
                    {bankAccountsDraft.map((bank, index) => (
                      <div
                        key={bank.id}
                        className="grid grid-cols-1 gap-3 rounded-xl border border-[#1F2937] bg-[#111827] p-4 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-4">
                          <label className="text-[11px] text-[#9CA3AF]">Nama Bank</label>
                          <input
                            type="text"
                            required
                            value={bank.bankName}
                            onChange={(e) =>
                              setBankAccountsDraft((prev) =>
                                prev.map((b, idx) =>
                                  idx === index ? { ...b, bankName: e.target.value } : b
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-4">
                          <label className="text-[11px] text-[#9CA3AF]">Nomor Rekening</label>
                          <input
                            type="text"
                            required
                            value={bank.number}
                            onChange={(e) =>
                              setBankAccountsDraft((prev) =>
                                prev.map((b, idx) =>
                                  idx === index ? { ...b, number: e.target.value } : b
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <label className="text-[11px] text-[#9CA3AF]">Atas Nama</label>
                          <input
                            type="text"
                            required
                            value={bank.accountName}
                            onChange={(e) =>
                              setBankAccountsDraft((prev) =>
                                prev.map((b, idx) =>
                                  idx === index ? { ...b, accountName: e.target.value } : b
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-1 flex items-end justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              setBankAccountsDraft((prev) => prev.filter((_, idx) => idx !== index))
                            }
                            aria-label="Hapus Rekening Bank"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2937] text-[#9CA3AF] hover:border-red-500/40 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={handleAddBankRow}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 py-2 text-xs font-semibold text-[#F9FAFB] hover:border-[#39FF14]/50 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#39FF14]" aria-hidden="true" />
                      <span>Tambah Rekening Bank</span>
                    </button>
                  </div>

                  {/* E-Wallets Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold tracking-wider text-[#39FF14]">
                      E-WALLET RESMI
                    </h4>
                    {ewalletsDraft.map((wallet, index) => (
                      <div
                        key={wallet.id}
                        className="grid grid-cols-1 gap-3 rounded-xl border border-[#1F2937] bg-[#111827] p-4 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-4">
                          <label className="text-[11px] text-[#9CA3AF]">Nama E-Wallet</label>
                          <input
                            type="text"
                            required
                            value={wallet.provider}
                            onChange={(e) =>
                              setEwalletsDraft((prev) =>
                                prev.map((w, idx) =>
                                  idx === index ? { ...w, provider: e.target.value } : w
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-4">
                          <label className="text-[11px] text-[#9CA3AF]">Nomor E-Wallet</label>
                          <input
                            type="text"
                            required
                            value={wallet.number}
                            onChange={(e) =>
                              setEwalletsDraft((prev) =>
                                prev.map((w, idx) =>
                                  idx === index ? { ...w, number: e.target.value } : w
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <label className="text-[11px] text-[#9CA3AF]">Atas Nama</label>
                          <input
                            type="text"
                            required
                            value={wallet.accountName}
                            onChange={(e) =>
                              setEwalletsDraft((prev) =>
                                prev.map((w, idx) =>
                                  idx === index ? { ...w, accountName: e.target.value } : w
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-1 flex items-end justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              setEwalletsDraft((prev) => prev.filter((_, idx) => idx !== index))
                            }
                            aria-label="Hapus E-Wallet"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2937] text-[#9CA3AF] hover:border-red-500/40 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={handleAddWalletRow}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 py-2 text-xs font-semibold text-[#F9FAFB] hover:border-[#39FF14]/50 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#39FF14]" aria-hidden="true" />
                      <span>Tambah E-Wallet Lain</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#1F2937] bg-[#111827] p-4 sm:grid-cols-2">
                    <div>
                      <label className="text-[11px] text-[#9CA3AF]">
                        Nomor WhatsApp Format wa.me (awalan 62)
                      </label>
                      <input
                        type="text"
                        required
                        value={waNumberDraft}
                        onChange={(e) => setWaNumberDraft(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-[#9CA3AF]">
                        Nomor WhatsApp Tampilan
                      </label>
                      <input
                        type="text"
                        required
                        value={waDisplayDraft}
                        onChange={(e) => setWaDisplayDraft(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#1F2937] bg-[#090D16] px-3 py-2 font-mono text-xs text-[#F9FAFB] focus:border-[#39FF14] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#39FF14] px-5 py-3 text-sm font-bold text-[#090D16] hover:brightness-105 cursor-pointer"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>Simpan Pengaturan Pembayaran</span>
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
