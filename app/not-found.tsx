import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <span className="font-display text-6xl text-clay-300">404</span>
      <h1 className="mt-4 font-display text-2xl font-medium text-ink-900">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center rounded-full bg-ink-900 px-7 py-3 text-sm font-medium text-cream-50 hover:bg-clay-500"
      >
        Back to Home
      </Link>
    </section>
  );
}
