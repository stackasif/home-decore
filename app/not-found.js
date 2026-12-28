import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 py-24 text-center">
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="font-serif text-5xl sm:text-7xl text-charcoal mb-6">
        A Quiet Corner
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-taupe mb-10">
        The page you are looking for may have been moved, renamed, or quietly
        retired from our collection.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="btn-primary">
          Return Home
        </Link>
        <Link href="/shop" className="btn-secondary">
          Explore Shop
        </Link>
      </div>
    </main>
  );
}
