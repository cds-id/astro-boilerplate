import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from "react";
import { buttonVariants, type ButtonVariants } from "@/lib/variants/button";
import { cn } from "@/lib/utils";

type BaseProps = ButtonVariants & {
  children: ReactNode;
  href?: string;
  className?: string;
};

type Props = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps>;

/**
 * React variant of Button, for use inside islands only.
 * Shares buttonVariants with Button.astro so styling never drifts.
 * Prefer Button.astro for non-interactive buttons (zero JS).
 */
export default function Button({
  variant,
  size,
  children,
  href,
  className,
  ...props
}: Props) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
