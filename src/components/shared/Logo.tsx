import Link from "next/link";

interface LogoProps {
  className?: string;
  textSize?: string;
}

export default function Logo({
  className = "",
  textSize = "text-2xl",
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="PixelMart Home"
      className={`inline-flex items-center font-bold tracking-tight ${textSize} ${className}`}
    >
      <span className="text-brand-purple">Pixel</span>
      <span className="text-brand-cyan">Mart</span>
      <span className="ml-1.5 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-primary">
        Marketplace
      </span>
    </Link>
  );
}