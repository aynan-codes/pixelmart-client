interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionTitleProps) {
  return (
    <div
      className={`mb-10 ${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}

      <div
        className={`mt-4 flex ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-1 w-16 rounded-full bg-brand-purple" />
        <span className="h-1 w-8 rounded-full bg-brand-cyan" />
      </div>
    </div>
  );
}