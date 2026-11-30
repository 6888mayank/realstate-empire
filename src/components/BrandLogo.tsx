import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'badge' | 'symbol';
  className?: string;
  imgClassName?: string;
}

export function BrandLogo({
  variant = 'navbar',
  className = '',
  imgClassName = '',
}: BrandLogoProps) {
  if (variant === 'badge') {
    return (
      <Link to="/" className={`inline-block group ${className}`}>
        <img
          src="/logo-gold.png"
          alt="AVYAAVATI REALTORS"
          className={`h-28 sm:h-36 w-auto object-contain drop-shadow-[0_4px_24px_rgba(224,176,100,0.25)] transition-transform duration-300 group-hover:scale-105 ${imgClassName}`}
        />
      </Link>
    );
  }

  if (variant === 'footer') {
    return (
      <Link to="/" className={`block group ${className}`}>
        <div className="flex flex-col items-start gap-3">
          <img
            src="/logo-gold.png"
            alt="AVYAAVATI REALTORS — Fostering Trust Transparency and Value"
            className={`h-24 sm:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_4px_20px_rgba(224,176,100,0.2)] ${imgClassName}`}
          />
        </div>
      </Link>
    );
  }

  if (variant === 'symbol') {
    return (
      <Link to="/" className={`inline-flex items-center group ${className}`}>
        <img
          src="/logo-symbol.png"
          alt="AVYAAVATI REALTORS Emblem"
          className={`h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_2px_10px_rgba(224,176,100,0.3)] ${imgClassName}`}
        />
      </Link>
    );
  }

  // Default 'navbar' variant: Authentic official logo as-is without fragmented text
  return (
    <Link to="/" className={`flex items-center group py-0.5 ${className}`}>
      <img
        src="/logo-gold.png"
        alt="AVYAAVATI REALTORS"
        className={`h-12 sm:h-14 xl:h-[3.65rem] w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_12px_rgba(224,176,100,0.25)] ${imgClassName}`}
      />
    </Link>
  );
}
