export default function Loading() {
  return (
    <div role="status" className="grid min-h-[60vh] place-items-center text-gold">
      <svg viewBox="0 0 100 125" className="h-20 w-16" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M0 125V52C0 27 31 19 50 0C69 19 100 27 100 52V125Z" pathLength={1} className="draw" /></svg>
      <span className="sr-only">Loading</span>
    </div>
  );
}
