import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
      <div>
        <p className="font-display text-8xl font-bold text-brand-light">404</p>
        <p className="mt-3 text-lg">That page does not exist.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-brand px-7 py-4 font-bold">Back to the homepage</Link>
      </div>
    </main>
  );
}
