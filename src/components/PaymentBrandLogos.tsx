import React, { useState } from 'react';
import { Landmark, Smartphone } from 'lucide-react';

interface LogoImageBadgeProps {
  src: string;
  alt: string;
  title: string;
  containerClass: string;
  fallbackText: string;
}

const LogoImageBadge: React.FC<LogoImageBadgeProps> = ({
  src,
  alt,
  title,
  containerClass,
  fallbackText,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-lg bg-white px-2 py-1 shadow-xs ${containerClass}`}
      title={title}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="text-[11px] font-bold text-[#090D16]">{fallbackText}</span>
      )}
    </div>
  );
};

interface BankBrandLogoProps {
  bankName: string;
}

export const BankBrandLogo: React.FC<BankBrandLogoProps> = ({ bankName }) => {
  const normalized = bankName.toLowerCase();

  if (normalized.includes('mandiri')) {
    return (
      <LogoImageBadge
        src="/assets/logos/mandiri.svg"
        alt="Logo Resmi Bank Mandiri"
        title="Bank Mandiri"
        containerClass="h-7 w-12"
        fallbackText="Mandiri"
      />
    );
  }

  if (normalized.includes('bri')) {
    return (
      <LogoImageBadge
        src="/assets/logos/bri.svg"
        alt="Logo Resmi Bank BRI"
        title="Bank BRI"
        containerClass="h-7 w-12"
        fallbackText="BRI"
      />
    );
  }

  if (normalized.includes('seabank') || normalized.includes('sea bank')) {
    return (
      <LogoImageBadge
        src="/assets/logos/seabank.svg"
        alt="Logo Resmi SeaBank"
        title="SeaBank"
        containerClass="h-7 w-12"
        fallbackText="SeaBank"
      />
    );
  }

  return (
    <div
      className="flex h-7 w-12 shrink-0 items-center justify-center rounded-md border border-[#1F2937] bg-[#090D16] text-[#39FF14]"
      title={bankName}
    >
      <Landmark className="h-4 w-4" aria-hidden="true" />
    </div>
  );
};

interface EWalletBrandLogosProps {
  provider: string;
}

export const EWalletBrandLogos: React.FC<EWalletBrandLogosProps> = ({ provider }) => {
  const normalized = provider.toLowerCase();

  const showDana = normalized.includes('dana');
  const showGopay = normalized.includes('gopay');
  const showOvo = normalized.includes('ovo');
  const showShopee = normalized.includes('shopee');

  const hasKnown = showDana || showGopay || showOvo || showShopee;

  if (!hasKnown) {
    return (
      <div
        className="flex h-7 w-9 shrink-0 items-center justify-center rounded-md border border-[#1F2937] bg-[#090D16] text-[#39FF14]"
        title={provider}
      >
        <Smartphone className="h-4 w-4" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-label="Logo E-Wallet Resmi">
      {showDana && (
        <LogoImageBadge
          src="/assets/logos/dana.png"
          alt="Logo Resmi DANA"
          title="DANA"
          containerClass="h-6 w-12"
          fallbackText="DANA"
        />
      )}

      {showGopay && (
        <LogoImageBadge
          src="/assets/logos/gopay.svg"
          alt="Logo Resmi GoPay"
          title="GoPay"
          containerClass="h-6 w-12"
          fallbackText="GoPay"
        />
      )}

      {showOvo && (
        <LogoImageBadge
          src="/assets/logos/ovo.svg"
          alt="Logo Resmi OVO"
          title="OVO"
          containerClass="h-6 w-11"
          fallbackText="OVO"
        />
      )}

      {showShopee && (
        <LogoImageBadge
          src="/assets/logos/shopeepay.png"
          alt="Logo Resmi ShopeePay"
          title="ShopeePay"
          containerClass="h-6 w-14"
          fallbackText="ShopeePay"
        />
      )}
    </div>
  );
};
