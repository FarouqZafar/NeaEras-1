import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t hairline mt-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-10 grid gap-8 md:grid-cols-4 text-xs uppercase tracking-widest">
        <div className="md:col-span-2">
          <Link
            href="/"
            className="font-display font-bold tracking-tightest text-2xl normal-case"
          >
            NeaEras<span className="text-gold">.</span>
          </Link>
          <p className="mt-4 text-bone/50 normal-case tracking-normal max-w-sm">
            A two-person studio building web, mobile, and enterprise products
            from Helsinki.
          </p>
        </div>
        <div className="space-y-2">
          <div className="text-bone/40">Navigate</div>
          <div className="flex flex-col gap-1 normal-case tracking-normal">
            <Link href="/work" className="hover:text-gold">Work</Link>
            <Link href="/about" className="hover:text-gold">About</Link>
            <Link href="/contact" className="hover:text-gold">Contact</Link>
          </div>
        </div>
        <div className="space-y-2">
          <div className="text-bone/40">Contact</div>
          <div className="flex flex-col gap-1 normal-case tracking-normal">
            <a href="mailto:hello@neaeras.com" className="hover:text-gold">
              hello@neaeras.com
            </a>
            <span className="text-bone/50">Helsinki, FI</span>
          </div>
        </div>
      </div>
      <div className="border-t hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-4 flex items-center justify-between text-[10px] uppercase tracking-widest text-bone/40">
          <span>© {year} NeaEras</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
