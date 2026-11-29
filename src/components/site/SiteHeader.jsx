import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

const LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Templates", href: "#templates" },
  { label: "How it works", href: "#how" },
  { label: "About", href: "#about" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isLoadingAuth, navigateToLogin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="text-[26px] leading-none text-gold">✳</span>
          <span className="leading-[0.9]">
            <span className="block font-heading text-[21px] font-bold tracking-tight text-ink">
              invitationreel
            </span>
            <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.38em] text-muted-foreground">
              Studio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[12px] text-muted-foreground transition-colors hover:text-gold">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {!isLoadingAuth && (
            <button
              type="button"
              onClick={() => (isAuthenticated ? logout() : navigateToLogin())}
              className="hidden text-[12px] text-muted-foreground transition-colors hover:text-gold sm:block"
            >
              {isAuthenticated ? "Sign out" : "Sign in"}
            </button>
          )}
          <a
            href="#studio"
            className="hidden items-center gap-3 bg-ink px-5 py-3 text-[11px] font-medium text-cream transition-colors hover:bg-[#43332a] sm:inline-flex"
          >
            Create invitation <span className="text-gold-soft">↗</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center text-ink md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-cream px-5 pb-6 pt-2 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/70 py-3.5 font-heading text-lg text-ink"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                if (isAuthenticated) logout();
                else navigateToLogin();
              }}
              className="text-[12px] text-muted-foreground"
            >
              {isAuthenticated ? "Sign out" : "Sign in"}
            </button>
            <a href="#studio" onClick={() => setOpen(false)} className="bg-ink px-5 py-3 text-[11px] text-cream">
              Create invitation ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}