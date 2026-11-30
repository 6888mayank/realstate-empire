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

  // Default 'navbar' variant: Broad, high-resolution horizontal lockup that stays sharp & clear
  return (
    <Link to="/" className={`flex items-center group py-0.5 ${className}`}>
      <img
        src="/logo-horizontal.png"
        alt="AVYAAVATI REALTORS"
        className={`h-11 sm:h-12 xl:h-[3.35rem] w-auto max-w-[210px] sm:max-w-[240px] xl:max-w-[270px] object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_2px_14px_rgba(224,176,100,0.3)] ${imgClassName}`}
      />
    </Link>
  );
}
