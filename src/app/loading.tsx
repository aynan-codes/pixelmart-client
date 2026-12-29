export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-brand-purple/20 border-t-brand-cyan" />

      <h2 className="mt-6 text-xl font-bold text-foreground">
        PixelMart
      </h2>

      <p className="mt-2 text-sm text-muted-foreground">
        Loading, please wait...
      </p>
    </div>
  );
}