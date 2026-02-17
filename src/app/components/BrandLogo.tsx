import { useState } from "react";

type BrandLogoProps = {
  className?: string;
  alt?: string;
};

export function BrandLogo({
  className = "h-12 w-auto max-w-[220px] object-contain shrink-0",
  alt = "Ib Design",
}: BrandLogoProps) {
  const logoCandidates = [
    "/images/logo.png",
    "/images/logo.jpg",
    "/images/logo.jpeg",
    "/images/logo.webp",
    "/image/logo.png",
  ];
  const [logoIndex, setLogoIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const handleImageError = () => {
    if (logoIndex < logoCandidates.length - 1) {
      setLogoIndex((prev) => prev + 1);
      return;
    }

    setHasError(true);
  };

  if (hasError) {
    return (
      <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
        Ib Design
      </span>
    );
  }

  return (
    <img
      src={logoCandidates[logoIndex]}
      alt={alt}
      className={className}
      loading="eager"
      decoding="async"
      onError={handleImageError}
    />
  );
}
