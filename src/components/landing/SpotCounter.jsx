function SpotCounter({ spotsRemaining = 7 }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-outline-variant bg-white px-5 py-3 text-sm font-semibold text-primary">
      <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-hidden="true" />
      <span>{spotsRemaining} consultation spots left this week</span>
    </div>
  );
}

export default SpotCounter;
