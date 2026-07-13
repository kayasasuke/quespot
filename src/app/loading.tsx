export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 animate-pulse">
      <div className="h-64 md:h-96 rounded-3xl bg-muted mb-6" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={`loading-card-${index + 1}`} className="h-24 rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
