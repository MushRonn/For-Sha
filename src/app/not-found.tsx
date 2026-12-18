import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center paper">
      <p className="font-serif text-6xl text-charcoal mb-4">404</p>
      <p className="text-charcoal/70 mb-8">
        This page seems to have drifted away, like a memory.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 bg-charcoal text-ivory rounded-sm text-sm tracking-widest uppercase hover:bg-brown transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
