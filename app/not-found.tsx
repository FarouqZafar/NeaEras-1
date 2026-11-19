import Link from "next/link";

export default function NotFound() {
  return (
    <section className="guides flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display font-extrabold leading-[0.8] tracking-[-0.05em] text-[40vw] md:text-[28vw]">
        404
      </h1>
      <p className="mt-6 text-xl md:text-2xl">This page is not here.</p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-ink px-6 py-3 text-xs font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent"
      >
        Back to the home page →
      </Link>
    </section>
  );
}
