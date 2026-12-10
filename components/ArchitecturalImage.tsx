import {useState} from 'react';
import {Building2} from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  title,
  className = '',
  loading = 'eager',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17171C] via-[#101014] to-[#08080A] text-[#9E9A90] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-7 h-7 mb-2.5 text-[#C9A96E]/70" strokeWidth={1.25} />
        {title && (
          <span className="font-serif text-lg text-[#F4F1EA]/85 tracking-wide">{title}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
