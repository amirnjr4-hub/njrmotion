import { useEffect, useState } from 'react';
import { AdminPortalModal } from './components/AdminPortalModal';
import { CartDrawer } from './components/CartDrawer';
import { ConversionSection } from './components/ConversionSection';
import { FaqFinalCtaSection } from './components/FaqFinalCtaSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderPaymentSection } from './components/OrderPaymentSection';
import { PackagesSection } from './components/PackagesSection';
import { PortfolioSection } from './components/PortfolioSection';
import {
  DEFAULT_PACKAGES,
  DEFAULT_PAYMENT_CONFIG,
  DEFAULT_PORTFOLIO,
  STORAGE_KEYS,
} from './data/defaults';
import { CartItem, PaymentConfig, PortfolioItem, ServicePackage } from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [packages, setPackages] = useState<ServicePackage[]>(() =>
    readStorage(STORAGE_KEYS.PACKAGES, DEFAULT_PACKAGES)
  );
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() =>
    readStorage(STORAGE_KEYS.PORTFOLIO, DEFAULT_PORTFOLIO)
  );
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(() => {
    const stored = readStorage(STORAGE_KEYS.PAYMENT, DEFAULT_PAYMENT_CONFIG);
    return {
      ...DEFAULT_PAYMENT_CONFIG,
      ...stored,
      bankAccounts: stored.bankAccounts ?? DEFAULT_PAYMENT_CONFIG.bankAccounts,
      ewallets: stored.ewallets ?? DEFAULT_PAYMENT_CONFIG.ewallets,
    };
  });
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage(STORAGE_KEYS.CART, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PACKAGES, JSON.stringify(packages));
    } catch {
      // Ignore storage quota errors
    }
  }, [packages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolio));
    } catch {
      // Ignore storage quota errors
    }
  }, [portfolio]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PAYMENT, JSON.stringify(paymentConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [paymentConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const handleSelectPackage = (pkg: ServicePackage) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.pkg.id === pkg.id);
      if (existing) {
        return prev.map((item) =>
          item.pkg.id === pkg.id ? { ...item, pkg, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { pkg, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (packageId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.pkg.id === packageId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (packageId: string) => {
    setCart((prev) => prev.filter((item) => item.pkg.id !== packageId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F9FAFB]">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero whatsappNumber={paymentConfig.whatsappNumber} />
        <ConversionSection />
        <PortfolioSection items={portfolio} whatsappNumber={paymentConfig.whatsappNumber} />
        <PackagesSection
          packages={packages}
          cart={cart}
          onSelectPackage={handleSelectPackage}
        />
        <OrderPaymentSection />
        <FaqFinalCtaSection whatsappNumber={paymentConfig.whatsappNumber} />
      </main>

      <Footer paymentConfig={paymentConfig} onOpenAdmin={() => setIsAdminOpen(true)} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        paymentConfig={paymentConfig}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AdminPortalModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        packages={packages}
        portfolio={portfolio}
        paymentConfig={paymentConfig}
        onUpdatePackages={setPackages}
        onResetPackages={() => setPackages(DEFAULT_PACKAGES)}
        onUpdatePortfolio={setPortfolio}
        onResetPortfolio={() => setPortfolio(DEFAULT_PORTFOLIO)}
        onUpdatePayment={setPaymentConfig}
        onResetPayment={() => setPaymentConfig(DEFAULT_PAYMENT_CONFIG)}
      />
    </div>
  );
}
