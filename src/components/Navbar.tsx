"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { useCms } from "@/components/CmsProvider";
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
  { href: "/#upcoming-events", sectionId: "upcoming-events", matchPath: "/initiatives", label: "Upcoming" },
  { href: "/#notices", sectionId: "notices", matchPath: "#notices", label: "Notices" },
  { href: "/#team", sectionId: "team", matchPath: "/committee", label: "Team" },
  { href: "/#wings", sectionId: "wings", matchPath: "#wings", label: "Wings" },
  { href: "/#blog", sectionId: "blog", matchPath: "/blog", label: "Blog" },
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
  "blog",
  "collaborations",
  "contact",
] as const;

export function Navbar() {
  const { settings } = useCms();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEventsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setEventsOpen(false);
    setMobileOpen(false);

    if (pathname !== "/") return;

    const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

    if (sectionId === "home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior });
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      setActiveSection("home");
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
      setActiveSection(sectionId);
    }
  };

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
        <div className="flex w-full items-center justify-between gap-3 pl-4 pr-3 sm:pl-6 sm:pr-4 xl:pl-10 xl:pr-0">
          {/* Official GSTUCC Horizontal Lockup Logo + Tagline (Branding PDF p. 3 — undistorted) */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex shrink-0 items-center py-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17595D] rounded-lg"
            aria-label="GSTU Career Club Home"
          >
            <div
              id="gstucc-navbar-logo-wrap"
              className="relative h-10 w-[144px] sm:h-12 sm:w-[172px] shrink-0"
            >
              <span
                id="gstucc-navbar-logo-anchor"
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-full aspect-square"
              />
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

          {/* Desktop Primary Links (Switch at xl: 1280px+ so 1024px tablets never overlap or clip) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-0.5 2xl:gap-1.5 mx-auto min-w-0"
          >
            {MAIN_LINKS.map((item) => {
              const isEvents = item.label === "Events";
              const active =
                pathname === "/"
                  ? activeSection === item.sectionId
                  : pathname === item.matchPath ||
                    (item.matchPath === "/blog" && pathname.startsWith("/blog"));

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
                        aria-current={active ? "page" : undefined}
                        onClick={(e) => handleNavClick(e, item.sectionId)}
                        className={cn(
                          "relative whitespace-nowrap pl-2 2xl:pl-2.5 pr-1 py-2 text-[13px] 2xl:text-sm font-medium transition-colors cursor-pointer",
                          active
                            ? "text-[#17595D] font-semibold"
                            : "text-[#232935] hover:text-[#17595D]"
                        )}
                      >
                        {item.label}
                        {active && (
                          <span className="absolute right-1 bottom-0.5 left-2 2xl:left-2.5 h-0.5 rounded-full bg-[#17595D]" />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setEventsOpen((p) => !p)}
                        aria-expanded={eventsOpen}
                        aria-label="Toggle Events menu"
                        className="pr-1.5 py-2 text-[#232935] hover:text-[#17595D] transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            eventsOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {eventsOpen && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? undefined : { opacity: 0, y: 4 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full z-50 w-64 pt-1.5"
                        >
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
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={cn(
                    "relative whitespace-nowrap px-2 2xl:px-2.5 py-2 text-[13px] 2xl:text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "text-[#17595D] font-semibold"
                      : "text-[#232935] hover:text-[#17595D]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute right-2 2xl:right-2.5 bottom-0.5 left-2 2xl:left-2.5 h-0.5 rounded-full bg-[#17595D]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Signature Letterhead Wedge + CTA (extends flush to viewport right edge at xl+) */}
          <div className="hidden xl:flex items-stretch self-stretch shrink-0 ml-1">
            {/* Angled Silver-White Stripes */}
            <div
              aria-hidden="true"
              className="bg-brand-stripes relative -mr-6 w-20 2xl:w-24 shrink-0"
              style={{ clipPath: "polygon(0 0, 60% 0, 100% 100%, 40% 100%)" }}
            />
            {/* Dark Teal-to-Navy Polygon Container filled edge-to-edge on the right */}
            <div
              className="flex items-center bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] pl-10 pr-6 2xl:pl-12 2xl:pr-12"
              style={{ clipPath: "polygon(24px 0, 100% 0, 100% 100%, 0 100%)" }}
            >
              <Link
                href={settings.navbar.joinBtnHref || "/join"}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/60 bg-[#063F38]/65 px-5 py-2 text-xs 2xl:text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-[#1ECAD3] hover:bg-[#17595D] cursor-pointer"
              >
                <span>{settings.navbar.joinBtnLabel || "Join the Club"}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet Compact CTA + Menu Button (below 1280px) */}
          <div className="flex xl:hidden items-center gap-2.5 pr-1">
            <Link
              href={settings.navbar.joinBtnHref || "/join"}
              className="hidden sm:inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#17595D] px-4.5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#063F38] transition-colors cursor-pointer"
            >
              <span>{settings.navbar.joinBtnLabel || "Join the Club"}</span>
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

      {/* Mobile & Tablet Navigation Drawer with Accurate Active Indicator & Direct Sub-Pages */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden overflow-hidden border-t border-[#CDE0DD] bg-white shadow-lg"
          >
            <div className="px-4 pb-5 pt-3 space-y-3 max-h-[calc(100dvh-74px)] overflow-y-auto">
              <div className="grid grid-cols-2 gap-1.5">
                {MAIN_LINKS.map((item) => {
                  const active =
                    pathname === "/"
                      ? activeSection === item.sectionId
                      : pathname === item.matchPath ||
                        (item.matchPath === "/blog" && pathname.startsWith("/blog"));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className={cn(
                        "flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-[#17595D] text-white font-semibold"
                          : "bg-[#f8fbfa] text-[#232935] hover:bg-[#E7F1EF] hover:text-[#17595D]"
                      )}
                    >
                      <span className="truncate">{item.label}</span>
                      {active && <span className="h-2 w-2 shrink-0 rounded-full bg-[#1ECAD3]" />}
                    </Link>
                  );
                })}
              </div>

              {/* Quick Access to Full Standalone Pages */}
              <div className="border-t border-[#E7F1EF] pt-3">
                <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-widest text-[#17595D]">
                  Explore Full Pages
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { href: "/events", label: "All Events" },
                    { href: "/blog", label: "Club Blog" },
                    { href: "/committee", label: "Committee & Find Member" },
                    { href: "/initiatives", label: "13-Month Roadmap" },
                  ].map((sub) => {
                    const subActive = pathname === sub.href;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        aria-current={subActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-[40px] items-center justify-center rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition-colors cursor-pointer",
                          subActive
                            ? "border-[#17595D] bg-[#E7F1EF] text-[#17595D]"
                            : "border-[#CDE0DD] bg-[#f7fbfa] text-[#232935] hover:border-[#17595D] hover:text-[#17595D]"
                        )}
                      >
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <Link
                href={settings.navbar.joinBtnHref || "/join"}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                <span>{settings.navbar.joinBtnLabel || "Join the Club"} · Membership Form</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
