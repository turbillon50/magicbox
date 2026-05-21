export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-60" />
      <div className="relative z-10 w-full max-w-md px-4">{children}</div>
    </div>
  );
}
