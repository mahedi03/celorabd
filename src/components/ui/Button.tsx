import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
  external?: undefined;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "h-12 px-4 bg-primary text-ink hover:bg-[#00b85d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  secondary:
    "h-12 px-4 bg-transparent text-canvas border border-surface-3 hover:border-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas",
  ghost:
    "h-12 px-4 bg-transparent text-ink border border-hairline hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
};

export default function Button(props: ButtonProps) {
  const { variant = "primary", children, className = "" } = props;
  const baseClasses = `type-button-md inline-flex items-center justify-center gap-2 rounded-[6px] transition-colors duration-200 cursor-pointer whitespace-nowrap ${VARIANT_CLASSES[variant]} ${className}`;

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  const { variant: _v, children: _c, className: _cl, ...buttonAttrs } = props;
  return (
    <button className={baseClasses} {...buttonAttrs}>
      {children}
    </button>
  );
}
