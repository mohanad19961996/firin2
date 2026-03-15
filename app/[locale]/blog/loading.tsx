export default function Loading() {
  return (
    <div className="min-h-[60vh] py-16 animate-pulse">
      <div className="container-premium">
        {/* Header skeleton */}
        <div className="text-center mb-12">
          <div className="h-4 w-24 bg-electric-500/10 rounded-full mx-auto mb-4" />
          <div className="h-8 w-64 bg-muted/60 rounded-lg mx-auto mb-3" />
          <div className="h-4 w-96 max-w-full bg-muted/40 rounded-lg mx-auto" />
        </div>
        {/* Content skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border/30 bg-card overflow-hidden">
              <div className="h-40 bg-muted/30" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-3/4 bg-muted/40 rounded" />
                <div className="h-3 w-full bg-muted/20 rounded" />
                <div className="h-3 w-2/3 bg-muted/20 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
