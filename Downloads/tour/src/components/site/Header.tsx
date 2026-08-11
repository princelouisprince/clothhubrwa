import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { business } from "@/data/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/tours", label: "Tours" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/90 py-3 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex flex-col leading-none">
          <span className="text-lg font-bold uppercase tracking-[0.2em] text-gold">
            {business.name}
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">
            Rubavu · Gisenyi · Lake Kivu
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-gold ${
                scrolled ? "text-muted-foreground" : "text-parchment/85"
              }`}
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/booking"
            className="rounded-full bg-gold px-5 py-2 text-xs uppercase tracking-[0.18em] text-forest transition-transform hover:scale-105"
          >
            Book Now
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className={`text-xs uppercase tracking-[0.2em] lg:hidden ${
            scrolled ? "text-foreground" : "text-parchment"
          }`}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="mt-4 flex flex-col gap-4 border-t border-border bg-background px-6 py-6 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.18em] text-muted-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/booking"
            onClick={() => setOpen(false)}
            className="rounded-full bg-forest px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-parchment"
          >
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
