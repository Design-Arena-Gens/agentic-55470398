import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-light/70 px-4 py-1 text-xs font-semibold text-brand-dark backdrop-blur",
        className
      )}
    >
      {children}
    </span>
  );
}
