import {
  LOGO_EMBLEM,
  LOGO_FOOTER_TAGLINE,
  LOGO_NAV,
} from "../../data/brand";

const logoSrc = {
  nav: LOGO_NAV,
  emblem: LOGO_EMBLEM,
  footer: LOGO_FOOTER_TAGLINE,
};

/** Intrinsic dimensions used for layout stability (display size controlled by CSS) */
const intrinsic = {
  nav: { width: 220, height: 50 },
  emblem: { width: 40, height: 40 },
  footer: { width: 320, height: 72 },
};

const sizeClasses = {
  nav: "h-[34px] w-auto max-w-[min(100%,220px)] sm:h-[38px] md:h-[44px] lg:h-[48px] xl:h-[50px]",
  emblem:
    "h-[34px] w-[34px] sm:h-[36px] sm:w-[36px] md:h-[40px] md:w-[40px]",
  footer:
    "h-[56px] w-auto max-w-[min(100%,320px)] sm:h-[64px] md:h-[72px]",
};

const imgBase =
  "block shrink-0 bg-transparent object-contain object-left select-none";

/**
 * Dark-surface logos only (white/blue wordmark).
 * A midnight-navy light-surface wordmark is not available in this repository.
 */
export default function Logo({
  variant = "nav",
  className = "",
  size,
}) {
  const resolved = size ?? (variant === "footer" ? "footer" : variant);
  const src = logoSrc[variant] ?? logoSrc.nav;
  const dims = intrinsic[resolved] ?? intrinsic.nav;

  return (
    <img
      src={src}
      alt="Ourion"
      width={dims.width}
      height={dims.height}
      decoding="async"
      className={`${imgBase} ${sizeClasses[resolved] ?? sizeClasses.nav} ${className}`}
      style={{ objectFit: "contain" }}
    />
  );
}

/** Horizontal logo for the navbar — fixed height, contained, no stretch */
export function NavbarLogo({ className = "" }) {
  return (
    <img
      src={LOGO_NAV}
      alt="Ourion"
      width={150}
      height={36}
      decoding="async"
      className={`block h-[30px] max-h-[30px] w-auto max-w-[120px] select-none object-contain object-left md:h-[36px] md:max-h-[36px] md:max-w-[150px] ${className}`}
      style={{ objectFit: "contain" }}
    />
  );
}
