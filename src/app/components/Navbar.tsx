import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Бүтээгдэхүүн", href: "#products" },
    { label: "Давуу тал", href: "#features" },
    { label: "Галерей", href: "#gallery" },
    { label: "Холбоо барих", href: "#contact" },
  ];

  return (
    <nav
      style={{ fontFamily: "'Noto Sans', sans-serif" }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#141719]/95 backdrop-blur border-b border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-primary rounded flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="2" width="10" height="16" rx="1" fill="#141719" />
              <rect x="3" y="2" width="2" height="16" fill="#141719" opacity="0.3" />
              <circle cx="11" cy="10" r="1.5" fill="#141719" />
            </svg>
          </div>
          <div>
            <div className="text-primary leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "0.04em" }}>
              ХИШИГТ МОНГОЛ
            </div>
            <div className="text-muted-foreground" style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}>
              ХААЛГА ХХК
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
              style={{ fontSize: "0.9rem", letterSpacing: "0.02em" }}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Phone size={14} className="text-primary" />
          <span className="text-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.04em" }}>
            9500-6668
          </span>
        </div>

        {/* Mobile burger */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#1F2428] border-t border-white/8 px-4 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-foreground py-2 border-b border-white/5"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="tel:95006668" className="flex items-center gap-2 text-primary mt-2">
            <Phone size={14} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}>9500-6668 / 9900-0711</span>
          </a>
        </div>
      )}
    </nav>
  );
}
