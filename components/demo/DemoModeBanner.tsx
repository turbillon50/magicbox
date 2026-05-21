import { Sparkles } from "lucide-react";

export function DemoModeBanner() {
  return (
    <div className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-[11px] uppercase tracking-widest text-on-surface-variant shadow-glow-sm backdrop-blur-xl">
      <span className="inline-flex items-center gap-1.5">
        <Sparkles className="h-3 w-3 text-accent-violet" />
        Demo mode — set env vars to enable integrations
      </span>
    </div>
  );
}
