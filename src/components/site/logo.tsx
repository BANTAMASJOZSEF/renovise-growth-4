import { cn } from "@/lib/utils";

/**
 * The supplied renovise lockup: blue gradient mark + white wordmark.
 * `variant="dark"` swaps the wordmark to navy for light surfaces.
 */
export function Logo({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <img
      src={variant === "light" ? "/renovise-logo.svg" : "/renovise-logo-dark.svg"}
      alt="renovise"
      width={1085}
      height={220}
      className={cn("h-7 w-auto select-none", className)}
      draggable={false}
    />
  );
}
