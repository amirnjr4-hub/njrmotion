export type PackageCategory =
  | 'Paket Satuan'
  | 'Paket Bulanan UMKM'
  | 'Add-On & Aset'
  | 'Website & Bundling';

export interface ServicePackage {
  id: string;
  title: string;
  category: PackageCategory;
  price: number;
  description: string;
  benefits?: string[];
  highlight?: string;
}

export type VideoFormat = '9:16 Shorts' | '16:9 HD';

export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  format: VideoFormat;
  youtubeId: string;
  badge?: string;
  hook?: string;
  ctaText?: string;
  ctaMessage?: string;
  thumbnailUrl?: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  number: string;
  accountName: string;
}

export interface EWalletAccount {
  id: string;
  provider: string;
  number: string;
  accountName: string;
}

export interface PaymentConfig {
  bankAccounts: BankAccount[];
  ewallets: EWalletAccount[];
  whatsappNumber: string;
  whatsappDisplay: string;
}

export interface CartItem {
  pkg: ServicePackage;
  quantity: number;
}

export interface ClientBrief {
  clientName: string;
  brandName: string;
  businessField: string;
  targetPlatforms?: string[];
  visualStyle: string;
  notes: string;
}
