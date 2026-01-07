import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
  background?: string;
  delay?: number; // For animation delay
}

export function Section({ 
  children, 
  className, 
  fullWidth = false, 
  background,
  delay = 0,
  ...props 
}: SectionProps) {
  
  const content = fullWidth ? (
    children
  ) : (
    <div className="max-w-[1440px] mx-auto">
      {children}
    </div>
  );

  return (
    <section 
      className={cn(
        "px-6 lg:px-12 py-20 relative overflow-hidden animate-in",
        background,
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
      {...props}
    >
      {content}
    </section>
  );
}
