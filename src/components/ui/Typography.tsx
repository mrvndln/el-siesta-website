import { cn } from "@/lib/utils";

type HeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export function H1({ children, className }: HeadingProps) {
  return (
    <h1
      className={cn(
        "font-serif text-5xl font-semibold leading-tight lg:text-7xl",
        className
      )}
    >
      {children}
    </h1>
  );
}

export function H2({ children, className }: HeadingProps) {
  return (
    <h2
      className={cn("font-serif text-4xl font-semibold lg:text-5xl", className)}
    >
      {children}
    </h2>
  );
}

export function Paragraph({ children, className }: HeadingProps) {
  return (
    <p className={cn("text-lg leading-8 text-gray-600", className)}>
      {children}
    </p>
  );
}
