interface MonoEyebrowProps {
  children: string;
  theme?: "dark" | "light";
  className?: string;
}

export default function MonoEyebrow({
  children,
  theme = "light",
  className = "",
}: MonoEyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      {/* Adyen spec: 8px square mint indicator-dot (never circular) */}
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 shrink-0 rounded-none bg-primary"
      />
      <span
        className={`type-mono-eyebrow ${
          theme === "dark" ? "text-canvas" : "text-ink"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
