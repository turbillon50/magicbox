import { Badge } from "@/components/ui/badge";

export function AdminPageHeader({
  title,
  description,
  badge,
}: {
  title: string;
  description?: string;
  badge?: string;
}) {
  return (
    <header className="mb-6 flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <h1 className="text-headline-xl">{title}</h1>
        {badge && <Badge variant="violet">{badge}</Badge>}
      </div>
      {description && <p className="text-sm text-on-surface-variant">{description}</p>}
    </header>
  );
}
