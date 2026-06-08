import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn("border-b section-soft", className)}>
      <div className="container py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="text-sm font-medium text-muted-foreground">{eyebrow}</p>
          )}
          <h1 className="mt-2 text-3xl font-semibold tracking-tighter text-balance sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}
