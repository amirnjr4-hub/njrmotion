import { PaymentConfig, PortfolioItem, ServicePackage } from '../types';

export const DEFAULT_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-starter-umkm',
    title: 'Paket Starter UMKM (1 Video 45–60 Detik)',
    category: 'Paket Satuan',
    price: 150000,
    highlight: 'Paling Hemat untuk Mulai',
    description: 'Paket uji coba lengkap untuk UMKM yang ingin langsung tampil profesional.',
    benefits: [
      '1 desain maskot 3D sesuai seragam usaha',
      'Naskah promosi edukatif persuasif',
      'Suara narator natural + BGM & SFX',
      'Subtitle neon rapi + 2x revisi minor',
    ],
  },
  {
    id: 'pkg-edukasi-kreator',
    title: 'Paket Edukasi / Konten Kreator (1 Video 60–90 Detik)',
    category: 'Paket Satuan',
    price: 225000,
    description: 'Dirancang khusus untuk retensi tinggi di Reels, TikTok, dan Shorts.',
    benefits: [
      '14 adegan visual 3D spesifik & dinamis',
      'Narasi santai 125–135 KPM + lip-sync presisi',
      'Gratis paket judul, caption & thumbnail',
      'Garansi 2x revisi minor',
    ],
  },
  {
    id: 'pkg-youtube-16-9',
    title: 'Paket Video Panjang YouTube 16:9 (4–5 Menit)',
    category: 'Paket Satuan',
    price: 550000,
    description: 'Format lanskap HD 60 fps untuk edukasi mendalam atau profil usaha lengkap.',
    benefits: [
      'Format YouTube 16:9 Full HD 60 FPS',
      'Naskah storytelling terstruktur 4–5 menit',
      'Suara narator natural + BGM & SFX',
      'Desain thumbnail YouTube + 2x revisi minor',
    ],
  },
  {
    id: 'pkg-hemat-rutin',
    title: 'Paket Hemat Rutin (4 Video / Bulan)',
    category: 'Paket Bulanan UMKM',
    price: 550000,
    description: 'Konsistensi upload mingguan untuk menjaga brand tetap aktif.',
    benefits: [
      '1 video baru setiap minggu (4 video/bulan)',
      'Konsisten memakai maskot 3D brand klien',
      'Bebas request topik edukasi atau promo',
      'Lengkap subtitle neon, VO & BGM',
    ],
  },
  {
    id: 'pkg-bisnis-aktif',
    title: 'Paket Bisnis Aktif (8 Video / Bulan)',
    category: 'Paket Bulanan UMKM',
    price: 1000000,
    highlight: 'Rekomendasi UMKM Serius',
    description: 'Solusi paling laris untuk akselerasi omzet di TikTok, Reels, dan Shorts.',
    benefits: [
      '2 video setiap minggu (8 video/bulan)',
      'Prioritas pengerjaan lebih cepat (2 hari jadi)',
      'Gratis riset ide konten relevan tiap bulan',
      'Maskot 3D konsisten + garansi 2x revisi minor',
    ],
  },
  {
    id: 'pkg-dominasi-konten',
    title: 'Paket Dominasi Konten (12 Video / Bulan)',
    category: 'Paket Bulanan UMKM',
    price: 1450000,
    description: 'Produksi intensif untuk dominasi algoritma dan kesadaran merek maksimal.',
    benefits: [
      '3 video setiap minggu (12 video/bulan)',
      'Manajemen naskah penuh oleh tim kreatif',
      'Gratis desain thumbnail untuk setiap video',
      'Prioritas jadwal produksi & revisi',
    ],
  },
  {
    id: 'pkg-maskot-eksklusif',
    title: 'Pembuatan Karakter Maskot 3D Eksklusif (5 Pose + Lip-Sync Ready)',
    category: 'Add-On & Aset',
    price: 100000,
    description: 'Aset karakter maskot brand milik penuh klien untuk berbagai kebutuhan media.',
    benefits: [
      '5 pose ekspresif berbeda sesuai seragam brand',
      'Siap pakai untuk animasi lip-sync',
      'File PNG transparan resolusi tinggi',
      'Hak milik penuh untuk keperluan promosi Anda',
    ],
  },
  {
    id: 'pkg-naskah-vo',
    title: 'Jasa Penulisan Naskah & Voice Over (VO) Natural Saja',
    category: 'Add-On & Aset',
    price: 60000,
    description: 'Cocok jika Anda sudah memiliki footage video dan butuh narasi profesional.',
    benefits: [
      'Penulisan naskah hook + isi persuasif',
      'Suara host muda Indonesia 25 tahun natural',
      'Sudah termasuk mixing musik latar (BGM)',
      'File audio jernih siap edit',
    ],
  },
  {
    id: 'pkg-express-24',
    title: 'Layanan Express 24 Jam Jadi',
    category: 'Add-On & Aset',
    price: 50000,
    description: 'Tambahan jalur kilat untuk kebutuhan promo mendadak atau kampanye terbatas.',
    benefits: [
      'Prioritas antrean render studio',
      'Selesai maksimal dalam 1x24 jam',
      'Tetap menjaga kualitas 60 FPS Full HD',
    ],
  },
];

export const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'port-1',
    category: 'Fakta Teknologi',
    title: 'Baru Sadar! Ternyata Simbol Tombol Power Gabungan Dua Angka Rahasia Ini!',
    format: '9:16 Shorts',
    youtubeId: '8IKJPfbpL98',
  },
  {
    id: 'port-2',
    category: 'Edukasi Keuangan',
    title: 'Dana Darurat Itu Berapa? Jangan Ikut Angka Orang Kaya!',
    format: '9:16 Shorts',
    youtubeId: 'M9e27WhuYAQ',
  },
  {
    id: 'port-3',
    category: 'Fakta Bisnis & UMKM',
    title: 'Kenapa Harga Barang Selalu Berakhir .900 Nggak Dibulatkan? Ternyata Ini Triknya!',
    format: '9:16 Shorts',
    youtubeId: 'sPtkDWhSBzA',
  },
  {
    id: 'port-4',
    category: 'Video Panjang 16:9',
    title: 'Asal-Usul Terciptanya Kabel Micro-USB, Lightning & USB Type-C! Siapa Penciptanya?',
    format: '16:9 HD',
    youtubeId: '5XznIdxI5MI',
  },
];

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  bankAccounts: [
    {
      id: 'bank-mandiri',
      bankName: 'Bank Mandiri',
      number: '1770006594391',
      accountName: 'AMIR NURJAMAN',
    },
    {
      id: 'bank-bri',
      bankName: 'Bank BRI',
      number: '401301009880537',
      accountName: 'AMIR NURJAMAN',
    },
    {
      id: 'bank-seabank',
      bankName: 'SeaBank',
      number: '901145905769',
      accountName: 'AMIR NURJAMAN',
    },
  ],
  ewallets: [
    {
      id: 'ewallet-main',
      provider: 'DANA / GoPay / OVO / ShopeePay',
      number: '082120000303',
      accountName: 'Amir Nurjaman',
    },
  ],
  whatsappNumber: '6282120000303',
  whatsappDisplay: '082120000303',
};

export const STORAGE_KEYS = {
  PACKAGES: 'njr_motion_packages_v2',
  PORTFOLIO: 'njr_motion_portfolio_v1',
  PAYMENT: 'njr_motion_payment_v2',
  CART: 'njr_motion_cart_v1',
};

export const ADMIN_PIN_DEFAULT = '240796';
