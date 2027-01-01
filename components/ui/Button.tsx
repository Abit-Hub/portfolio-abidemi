import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
        variant === "primary"
          ? "bg-foreground text-background hover:opacity-90"
          : "border border-line text-foreground hover:border-foreground",
      )}
    >
      {children}
    </a>
  );
}
