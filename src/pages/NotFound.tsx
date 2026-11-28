import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-6 text-center">
      <div className="font-display text-[clamp(5rem,20vw,14rem)] font-semibold leading-none text-surface">
        404
      </div>
      <p className="mt-4 text-paper-dim">This page took a different design direction.</p>
      <Link
        to="/"
        data-cursor="Home"
        className="mt-8 rounded-full bg-flame px-6 py-3 font-medium text-ink transition-colors hover:bg-flame-hi"
      >
        Back home →
      </Link>
    </div>
  );
}
