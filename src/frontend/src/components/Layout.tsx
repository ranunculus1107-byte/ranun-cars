import { Link, useRouterState } from "@tanstack/react-router";
import {
  Car,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Vehicles", to: "/vehicles" },
  { label: "Buy Inquiry", to: "/buyer-form" },
  { label: "Safety", to: "/safety" },
  { label: "About", to: "/about" },
];

function NavLink({
  to,
  label,
  active,
  onClick,
}: { to: string; label: string; active: boolean; onClick?: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative text-sm font-medium tracking-wide transition-all duration-300 px-1 py-0.5 group ${
        active ? "text-[#FFD700]" : "text-[#f5f5f5]/80 hover:text-[#FFD700]"
      }`}
    >
      {label}
      <span
        className={`absolute -bottom-1 left-0 h-0.5 bg-[#FFD700] transition-all duration-300 ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </Link>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0f0f1e" }}
    >
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "navbar-blur shadow-gold" : "bg-transparent"
        }`}
        data-ocid="main.nav"
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group"
              data-ocid="nav.logo_link"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                }}
              >
                <Car className="w-5 h-5" style={{ color: "#0f0f1e" }} />
              </div>
              <span
                className="text-xl font-bold tracking-widest uppercase font-display transition-all duration-300 group-hover:opacity-80"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span
                  className="text-gold-gradient"
                  style={{
                    background: "linear-gradient(135deg, #FFD700, #FFE44D)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  RANUN
                </span>
                <span style={{ color: "#f5f5f5" }}> CARS</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  label={link.label}
                  active={currentPath === link.to}
                />
              ))}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-4">
              <Link
                to="/buyer-form"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                  color: "#0f0f1e",
                }}
                data-ocid="nav.buy_now_button"
              >
                Buy Now
              </Link>
              <button
                type="button"
                className="lg:hidden p-2 rounded-lg transition-colors duration-200"
                style={{ color: "#FFD700" }}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                data-ocid="nav.mobile_menu_toggle"
              >
                {menuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden transition-all duration-400 overflow-hidden ${
              menuOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-1 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPath === link.to
                      ? "bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30"
                      : "text-[#f5f5f5]/80 hover:bg-white/5 hover:text-[#FFD700]"
                  }`}
                  data-ocid={`nav.mobile.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/buyer-form"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-3 rounded-lg text-sm font-semibold text-center transition-all duration-200"
                style={{
                  background:
                    "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                  color: "#0f0f1e",
                }}
                data-ocid="nav.mobile.buy_now_button"
              >
                Buy Now
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16 lg:pt-20">{children}</main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#1a1a2e",
          borderTop: "1px solid rgba(255,215,0,0.15)",
        }}
        data-ocid="main.footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Top grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand col */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  }}
                >
                  <Car className="w-4 h-4" style={{ color: "#0f0f1e" }} />
                </div>
                <span
                  className="text-lg font-bold tracking-widest uppercase"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#FFD700",
                  }}
                >
                  RANUN CARS
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#f5f5f5", opacity: 0.6 }}
              >
                India's premier luxury vehicle marketplace. We connect
                discerning buyers with the finest cars, bikes and heavy vehicles
                across the nation. Drive your dream today.
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-3">
                {[
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                    style={{
                      border: "1px solid rgba(255,215,0,0.3)",
                      color: "#FFD700",
                      backgroundColor: "rgba(255,215,0,0.05)",
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4
                className="text-sm font-semibold tracking-widest uppercase mb-6"
                style={{ color: "#FFD700" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Home", to: "/" },
                  { label: "Browse Vehicles", to: "/vehicles" },
                  { label: "Buy a Vehicle", to: "/buyer-form" },
                  { label: "Safety Measures", to: "/safety" },
                  { label: "About Us", to: "/about" },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors duration-200 hover:text-[#FFD700] flex items-center gap-2 group"
                      style={{ color: "rgba(245,245,245,0.6)" }}
                    >
                      <span
                        className="w-4 h-px transition-all duration-300 group-hover:w-6"
                        style={{ backgroundColor: "#FFD700" }}
                      />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4
                className="text-sm font-semibold tracking-widest uppercase mb-6"
                style={{ color: "#FFD700" }}
              >
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    style={{ color: "#FFD700" }}
                  />
                  <span
                    className="text-sm"
                    style={{ color: "rgba(245,245,245,0.6)" }}
                  >
                    12, MG Road, Bengaluru, Karnataka 560001
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "#FFD700" }}
                  />
                  <a
                    href="tel:+918001234567"
                    className="text-sm transition-colors duration-200 hover:text-[#FFD700]"
                    style={{ color: "rgba(245,245,245,0.6)" }}
                  >
                    +91 800 123 4567
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "#FFD700" }}
                  />
                  <a
                    href="mailto:info@ranuncars.in"
                    className="text-sm transition-colors duration-200 hover:text-[#FFD700]"
                    style={{ color: "rgba(245,245,245,0.6)" }}
                  >
                    info@ranuncars.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div
            className="h-px mb-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,215,0,0.3), transparent)",
            }}
          />

          {/* Copyright */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
            style={{ color: "rgba(245,245,245,0.4)" }}
          >
            <p>
              © {new Date().getFullYear()} Ranun Cars. All rights reserved.
              Designed with ♥ in India.
            </p>
            <p>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-[#FFD700]"
                style={{ color: "rgba(255,215,0,0.5)" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
