import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact & Support", href: "/contact-us" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200/70/70 bg-[#FAF8F5]/80 text-zinc-500 backdrop-blur-xl">
      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="inline-block w-fit rounded-lg"
              aria-label="AskEase Home"
            >
              <Image
                src="/askease-logo-full.jpg"
                alt="AskEase"
                width={120}
                height={34}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-zinc-500">
              Find Your Space. Live Your Way.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="text-zinc-500 transition-colors hover:text-[#1E3A8A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-stone-200/70/70 pt-5 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 AskEase. All rights reserved.</p>
          <p>
            An initiative by Adhritverse Technologies and VyorAI, in
            collaboration with Realty Dreams.
          </p>
        </div>
      </div>
    </footer>
  );
}
