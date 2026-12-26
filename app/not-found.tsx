import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-svh bg-wall flex items-center">
      <div className="wrap">
        <h1 className="title">This page doesn&apos;t exist</h1>
        <p className="mt-5 text-lg text-ink">The link may be old or mistyped.</p>
        <Link href="/" className="btn btn-ink mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
