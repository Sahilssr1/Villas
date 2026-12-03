import Link from "next/link";
import { skandicProperty } from "@/data/skandic";

const exploreLinks = [
  { href: "#house", label: "The house" },
  { href: "#space", label: "Included in every stay" },
  { href: "#area", label: "What is around it" },
  { href: "#faq", label: "Questions & answers" },
];

const bookingLinks = [
  { href: "#booking", label: "How booking works" },
  { href: "#rates", label: "Rates" },
];

const headingCls = "text-xs font-semibold uppercase tracking-[0.3em] text-[#171a1c]";
const linkCls = "transition hover:text-[#171a1c] hover:underline hover:underline-offset-4";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white py-16 text-sm text-[#5b6770]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Location */}
          <div className="md:col-span-5">
            <Link href="#top" className="text-lg font-medium tracking-tight text-[#171a1c]">
              {skandicProperty.name}
            </Link>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em]">
              {skandicProperty.location}
            </p>
            <p className="mt-4 max-w-xs leading-relaxed">{skandicProperty.tagline}</p>
            <p className="mt-2 max-w-xs leading-relaxed">
              A direct rental by {skandicProperty.hosts.names}.
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <p className={headingCls}>Explore</p>
            <ul className="mt-4 space-y-2">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking */}
          <div className="md:col-span-4">
            <p className={headingCls}>Booking</p>
            <ul className="mt-4 space-y-2">
              {bookingLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link
                  href="#enquiry"
                  className="inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#171a1c]"
                >
                  Start an enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-black/10 pt-8 text-xs">
          <p>&copy; {new Date().getFullYear()} {skandicProperty.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
