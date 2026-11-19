import Link from "next/link";
import Logo from "./Logo";
import { services } from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex min-h-[100svh] flex-col justify-between bg-black px-5 pb-4 pt-24 text-white">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-base md:grid-cols-12">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-5">
          <span>Helsinki, Finland</span>
          <a href="mailto:hello@neaeras.com" className="w-fit hover:underline">
            hello@neaeras.com
          </a>
          <span>Designed and built by NeaEras ©{year}</span>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2">
          <Link href="/work" className="w-fit hover:underline">Our work</Link>
          <Link href="/#services" className="w-fit hover:underline">How we help</Link>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2">
          <Link href="/about" className="w-fit hover:underline">The studio</Link>
          <Link href="/contact" className="w-fit hover:underline">Get in touch</Link>
        </div>

        <div className="col-span-2 flex flex-col gap-4 md:col-span-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="w-fit hover:underline">
              {s.title}
            </Link>
          ))}
        </div>
      </div>

      <Link href="/" aria-label="NeaEras — home" className="mt-24 block">
        <Logo className="block h-auto w-full" />
      </Link>
    </footer>
  );
}
