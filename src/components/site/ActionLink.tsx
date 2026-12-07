import type { AnchorHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const actionLink = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm font-sans font-semibold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary-dark active:translate-y-px shadow-card",
        outline:
          "border border-border-strong bg-background text-foreground hover:border-primary hover:text-primary",
        ghostLight:
          "border border-primary-foreground/35 text-primary-foreground hover:bg-primary-foreground/10",
        solidLight:
          "bg-primary-foreground text-primary hover:bg-primary-foreground/90 active:translate-y-px",
      },
      size: {
        md: "px-5 py-3 text-sm",
        lg: "px-7 py-4 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof actionLink>;

export function ActionLink({ className, variant, size, ...props }: ActionLinkProps) {
  return <a className={cn(actionLink({ variant, size }), className)} {...props} />;
}
