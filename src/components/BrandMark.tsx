interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 30 }: BrandMarkProps) {
  return (
    <span className="brand__mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" width={size} height={size}>
        <rect width="64" height="64" rx="16" fill="#17130f" />
        <rect x="13" y="18" width="38" height="10" rx="5" fill="#ff5a2b" />
        <rect x="13" y="32" width="28" height="8" rx="4" fill="#f7f0e4" opacity=".88" />
        <rect x="13" y="44" width="17" height="6" rx="3" fill="#f7f0e4" opacity=".42" />
        <circle cx="46.5" cy="36" r="3.5" fill="#ffb340" />
      </svg>
    </span>
  );
}
