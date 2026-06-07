"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
    if (!drawerOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    document.body.classList.remove("overflow-hidden");
  };

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "SERVICES", href: "/services" },
    { name: "MEMBERSHIPS", href: "/memberships" },
    { name: "FACILITY", href: "/facility" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 h-20 transition-all duration-300 border-b ${
          scrolled
            ? "bg-black/80 border-white/10 backdrop-blur-lg shadow-[0_0_24px_rgba(207,255,0,0.15)]"
            : "bg-[#061414]/60 border-transparent backdrop-blur-md"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-container-margin h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={closeDrawer}>
            <svg
              className="w-8 h-8 text-primary fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M20.57 14.86L22 13.43l-3.57-3.57L17 11.29l1.43 1.43-2.14 2.14-1.43-1.43-1.43 1.43 1.43 1.43-2.14 2.14-1.43-1.43L9.29 18.5l1.43 1.43-2.14 2.14-1.43-1.43-3.57 3.57L2.14 22.8l3.57-3.57-1.43-1.43 2.14-2.14 1.43 1.43 2.14-2.14-1.43-1.43 1.43-1.43 1.43 1.43 2.14-2.14-1.43-1.43 3.57-3.57 1.43 1.43-1.43 1.43 2.14 2.14 1.43-1.43zM9.86 3.43L8.43 2 4.86 5.57 6.29 7l1.43-1.43 2.14 2.14-1.43 1.43 1.43 1.43 1.43-1.43 2.14 2.14-1.43 1.43 2.14 2.14 1.43-1.43 2.14 2.14-1.43 1.43 3.57-3.57-1.43-1.43-2.14 2.14-1.43-1.43 2.14-2.14 1.43 1.43-1.43-1.43-1.43 1.43-2.14-2.14 1.43-1.43-3.57-3.57z" />
            </svg>
            <span className="font-display text-2xl font-black text-on-surface tracking-tighter">
              ONYX ATHLETICS
            </span>
          </Link>

          {/* Right Action Block */}
          <div className="flex items-center gap-8">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-label-bold text-sm tracking-widest pb-1 nav-link-container transition-all duration-300 ${
                    isActive(link.href)
                      ? "text-primary active-link"
                      : "text-on-surface/70 hover:text-primary"
                  }`}
                >
                  {link.name}
                  <span
                    className="nav-link-indicator"
                    style={{
                      width: isActive(link.href) ? "100%" : undefined,
                      left: isActive(link.href) ? "0%" : undefined,
                    }}
                  ></span>
                </Link>
              ))}
            </nav>

            <Link
              href="/facility"
              className="hidden sm:inline-block bg-primary text-black font-label-bold px-6 py-3 btn-morph hover:scale-95 transition-all duration-200 neon-glow-blue uppercase tracking-wider text-sm text-center"
            >
              JOIN THE CLUB
            </Link>

            {/* Hamburger Menu Toggle */}
            <button
              onClick={toggleDrawer}
              className="md:hidden text-on-surface flex items-center justify-center p-2 rounded-lg hover:bg-white/10 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="w-8 h-8 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {drawerOpen ? (
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                ) : (
                  <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[98] transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
      ></div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${drawerOpen ? "open" : ""}`}>
        <div className="flex flex-col gap-6 text-left">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeDrawer}
              className={`text-xl font-label-bold tracking-widest transition-all duration-300 ${
                isActive(link.href)
                  ? "text-primary active-link"
                  : "text-on-surface/70 hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/facility"
            onClick={closeDrawer}
            className="bg-primary text-black font-label-bold px-6 py-4 btn-morph neon-glow-blue uppercase tracking-widest text-center w-full mt-8 block"
          >
            JOIN THE CLUB
          </Link>
        </div>
      </div>
    </>
  );
}
