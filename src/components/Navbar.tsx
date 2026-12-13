"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const MAIN_LINKS = [
  { href: "/#home", sectionId: "home", matchPath: "/", label: "Home" },
  { href: "/#about", sectionId: "about", matchPath: "/about", label: "About" },
  {
    href: "/#events",
    sectionId: "events",
    matchPath: "/events",
    label: "Events",
    children: [
      { href: "/#events", label: "Event Highlights & Recent" },
      { href: "/events", label: "Browse All Events & Archive" },
      { href: "/initiatives", label: "13-Month Strategic Roadmap" },
      { href: "/constitution", label: "Club Constitution" },
    ],
  },
  { href: "/#upcoming-events", sectionId: "upcoming-events", matchPath: "/initiatives", label: "Upcoming Events" },
  { href: "/#notices", sectionId: "notices", matchPath: "#notices", label: "Notices" },
  { href: "/#team", sectionId: "team", matchPath: "/committee", label: "Team" },
  { href: "/#wings", sectionId: "wings", matchPath: "#wings", label: "Wings" },
  { href: "/#collaborations", sectionId: "collaborations", matchPath: "/partnerships", label: "Collaborations" },
  { href: "/#contact", sectionId: "contact", matchPath: "/contact", label: "Contact" },
];

const SCROLL_SPY_SECTIONS = [
  "about",
  "events",
  "upcoming-events",
  "notices",
  "team",
  "wings",
  "collaborations",
  "contact",
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScrollAndSpy = () => {
      setScrolled(window.scrollY > 12);

      if (pathname !== "/") return;

      // If scrolled to the very bottom, highlight Contact CTA section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const triggerY = 175; // Just below the sticky 81px navbar
      let current = "home";
      for (const id of SCROLL_SPY_SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= triggerY) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    updateScrollAndSpy();
    window.addEventListener("scroll", updateScrollAndSpy, { passive: true });
    window.addEventListener("hashchange", updateScrollAndSpy);
    return () => {
      window.removeEventListener("scroll", updateScrollAndSpy);
      window.removeEventListener("hashchange", updateScrollAndSpy);
    };
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setEventsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-all duration-300 border-b border-[#CDE0DD]",
        scrolled && "shadow-[0_10px_30px_-14px_rgba(35,41,53,0.22)]"
      )}
    >
      {/* Top 3px Brand Accent Line echoing GSTUCC Letterhead (Forest Teal -> Primary Teal -> Deep Navy) */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935]" />

      <div className="relative flex min-h-[70px] sm:min-h-[78px] w-full items-stretch justify-between overflow-x-clip">
        {/* Full-width Nav Bar so right angled wedge fills cleanly to viewport edge */}
        <div className="flex w-full items-center justify-between gap-4 pl-4 pr-3 sm:pl-6 sm:pr-4 lg:pl-10 lg:pr-0">
          {/* Official GSTUCC Horizontal Lockup Logo + Tagline (Branding PDF p. 3 — undistorted) */}
          <Link
            href="/"
            className="flex shrink-0 items-center py-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17595D] rounded-lg"
            aria-label="GSTU Career Club Home"
          >
            <div className="relative h-10 w-[144px] sm:h-12 sm:w-[172px] shrink-0">
              <Image
                src="/images/brand/gstucc_logo_horizontal.webp"
                alt="GSTU Career Club — Join and Grow With Us"
                fill
                sizes="180px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Primary Links (Exact Order: Home, About, Events, Upcoming Events, Notices, Team, Wings, Collaborations, Contact) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1 mx-auto min-w-0"
          >
            {MAIN_LINKS.map((item) => {
              const isEvents = item.label === "Events";
              const active =
                pathname === "/"
                  ? activeSection === item.sectionId
                  : pathname === item.matchPath || (isEvents && pathname === "/constitution");

              if (isEvents && item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setEventsOpen(true)}
                    onMouseLeave={() => setEventsOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={() => {
                          setActiveSection(item.sectionId);
                          setEventsOpen(false);
                        }}
                        className={cn(
                          "relative whitespace-nowrap pl-2 xl:pl-2.5 pr-1 py-2 text-[13px] xl:text-sm font-medium transition-colors cursor-pointer",
                          active
                            ? "text-[#17595D] font-semibold"
                            : "text-[#232935] hover:text-[#17595D]"
                        )}
                      >
                        {item.label}
                        {active && (
                          <span className="absolute right-1 bottom-0.5 left-2 xl:left-2.5 h-0.5 rounded-full bg-[#17595D]" />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setEventsOpen((p) => !p)}
                        aria-expanded={eventsOpen}
                        aria-label="Toggle Events menu"
                        className="pr-2 py-2 text-[#232935] hover:text-[#17595D] transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            eventsOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    {eventsOpen && (
                      <div className="absolute left-0 top-full z-50 w-64 pt-1.5">
                        <div className="rounded-xl border border-[#CDE0DD] bg-white p-1.5 shadow-xl shadow-[#232935]/12">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setEventsOpen(false)}
                              className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-medium text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D] transition-colors cursor-pointer"
                            >
                              <span>{sub.label}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveSection(item.sectionId)}
                  className={cn(
                    "relative whitespace-nowrap px-2 xl:px-2.5 py-2 text-[13px] xl:text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "text-[#17595D] font-semibold"
                      : "text-[#232935] hover:text-[#17595D]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute right-2 xl:right-2.5 bottom-0.5 left-2 xl:left-2.5 h-0.5 rounded-full bg-[#17595D]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Signature Letterhead Wedge + CTA (extends flush to viewport right edge) */}
          <div className="hidden lg:flex items-stretch self-stretch shrink-0 ml-2">
            {/* Angled Silver-White Stripes */}
            <div
              aria-hidden="true"
              className="bg-brand-stripes relative -mr-6 w-24 shrink-0"
              style={{ clipPath: "polygon(0 0, 60% 0, 100% 100%, 40% 100%)" }}
            />
            {/* Dark Teal-to-Navy Polygon Container filled edge-to-edge on the right */}
            <div
              className="flex items-center bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] pl-12 pr-8 xl:pr-12"
              style={{ clipPath: "polygon(26px 0, 100% 0, 100% 100%, 0 100%)" }}
            >
              <Link
                href="/join"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/60 bg-[#063F38]/65 px-5 py-2 text-xs xl:text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-[#1ECAD3] hover:bg-[#17595D] cursor-pointer"
              >
                <span>Join the Club</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Mobile Compact CTA + Menu Button */}
          <div className="flex lg:hidden items-center gap-2 pr-1">
            <Link
              href="/join"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#17595D] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#063F38] transition-colors cursor-pointer"
            >
              <span>Join the Club</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CDE0DD] bg-[#E7F1EF]/60 text-[#232935] hover:bg-[#E7F1EF] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#CDE0DD] bg-white px-4 pb-5 pt-3 shadow-lg space-y-1 max-h-[80vh] overflow-y-auto">
          {[
            { href: "/#home", label: "Home" },
            { href: "/#about", label: "About" },
            { href: "/#events", label: "Events & Highlights" },
            { href: "/#upcoming-events", label: "Upcoming Events" },
            { href: "/#notices", label: "Notices" },
            { href: "/#team", label: "Team & Executive Board" },
            { href: "/#wings", label: "Six Specialized Wings" },
            { href: "/#collaborations", label: "Collaborations" },
            { href: "/#contact", label: "Contact" },
          ].map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[#17595D] text-white"
                    : "text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/join"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            <span>Join the Club · Membership Form</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
