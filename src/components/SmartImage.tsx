import { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  onLoadComplete?: () => void;
}

export function SmartImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  eager = false,
  onLoadComplete,
}: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('loaded');
      onLoadComplete?.();
    } else if (el && el.complete && el.naturalWidth === 0) {
      setStatus('error');
    } else {
      setStatus('loading');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  if (status === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE3DC] via-[#EAE4DA] to-[#DDE7DF] px-4 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,253,249,0.7),transparent_60%)]"
        />
        <Sparkles className="relative mb-2 h-5 w-5 text-[#4F5B4B]/70" aria-hidden="true" />
        <span className="relative font-serif text-base font-medium leading-snug text-[#23201B] sm:text-lg">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE5DA] ${className}`}>
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="skeleton-bone absolute inset-0 z-0 backdrop-blur-md"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => {
          setStatus('loaded');
          onLoadComplete?.();
        }}
        onError={() => setStatus('error')}
        className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-500 ease-out ${
          status === 'loaded' ? 'scale-100 opacity-100 blur-0' : 'scale-[1.03] opacity-0 blur-md'
        } ${imgClassName}`}
      />
    </div>
  );
}
