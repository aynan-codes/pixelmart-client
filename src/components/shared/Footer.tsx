import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Products", href: "/explore" },
  { name: "Become a Seller", href: "/become-seller" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const supportLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "My Profile", href: "/profile" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0F172A] text-white">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Top Gradient Line */}
      <div className="h-1 w-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-400" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {/* Brand */}
        <div>
          <Link href="/" className="text-3xl font-extrabold tracking-tight">
            <span className="text-purple-400">Pixel</span>
            <span className="text-cyan-400">Mart</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-8 text-slate-300">
            Your trusted digital marketplace. Discover, buy, and sell premium
            digital products in one place.
          </p>

          <div className="mt-6 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-xs font-medium tracking-wide text-slate-400">
              Your Creative Marketplace
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Quick Links
          </h3>

          <div className="mb-5 h-1 w-10 rounded-full bg-purple-500" />

          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-300 transition-all duration-200 hover:translate-x-1 hover:text-cyan-400"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Support
          </h3>

          <div className="mb-5 h-1 w-10 rounded-full bg-cyan-400" />

          <ul className="space-y-4">
            {supportLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-300 transition-all duration-200 hover:translate-x-1 hover:text-purple-400"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Connect With Us
          </h3>

          <div className="mb-5 h-1 w-10 rounded-full bg-pink-400" />

          <p className="text-sm leading-8 text-slate-300">
            Have questions or need support? Get in touch with our team.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Contact Us <span>→</span>
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row">
          <p className="text-sm text-slate-400">
            © 2026 <span className="font-semibold text-purple-400">PixelMart</span>.
            All rights reserved.
          </p>

          <p className="text-sm text-slate-400">
            Made with <span className="text-pink-400">♥</span> for the digital
            creator community.
          </p>
        </div>
      </div>
    </footer>
  );
}