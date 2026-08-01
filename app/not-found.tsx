import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-white/40">404</p>
      <h1 className="font-serif text-4xl text-white sm:text-6xl">Page Not Found</h1>
      <p className="max-w-md text-sm text-white/50">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        href="/"
        className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors"
      >
        Back to Home
      </Link>
    </main>
  )
}
