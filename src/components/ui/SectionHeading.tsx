import MonoEyebrow from "./MonoEyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  size?: "md" | "lg";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  theme = "light",
  align = "left",
  size = "md",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  return (
    <div
      className={`${
        isCentered ? "mx-auto max-w-[720px] text-center" : "max-w-[684px]"
      } ${className}`}
    >
      <MonoEyebrow theme={theme} className="mb-4">
        {eyebrow}
      </MonoEyebrow>
      <h2
        className={`${
          size === "lg" ? "type-display-lg" : "type-display-md"
        } ${theme === "dark" ? "text-canvas" : "text-ink"}`}
      >
        {heading}
      </h2>
      {description ? (
        <p
          className={`type-heading-md mt-4 ${
            theme === "dark" ? "text-ink-tertiary" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
