"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { assetPath } from "@/data/siteConfig";
import styles from "./Navbar.module.css";

const navItems = [
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "freelancing", label: "Software Freelancing" },
  { id: "faq", label: "FAQ" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("techsmg-theme-change", callback);
  return () => window.removeEventListener("techsmg-theme-change", callback);
}

function getThemeSnapshot(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => "light"
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    const sectionIds = [...navItems.map((n) => n.id), "query"];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("techsmg-theme", next);
    } catch {
      // ignore storage restrictions
    }
    window.dispatchEvent(new Event("techsmg-theme-change"));
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} aria-label="TechSMG Home">
          <img
            src={assetPath("/images/techsmg-logo.png")}
            alt="TechSMG logo"
            className={styles.brandLogo}
            width={34}
            height={34}
          />
          <span>TechSMG</span>
          <span className={styles.brandDomain}>.in</span>
        </a>

        <nav className={styles.nav} aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.navLink} ${
                activeId === item.id ? styles.navLinkActive : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className={styles.themeBtn}
            aria-label={
              theme === "light" ? "Switch to dark theme" : "Switch to light theme"
            }
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <a
            href="#query"
            id="nav-start-query"
            className={`btnPrimary ${styles.ctaCompact}`}
          >
            Start a Query
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            className={styles.menuToggle}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileDrawer} ${
          mobileOpen ? styles.mobileDrawerOpen : ""
        }`}
      >
        <nav className={styles.mobileNavList} aria-label="Mobile Navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={styles.mobileNavLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#query"
            className={`btnPrimary ${styles.mobileCta}`}
            onClick={() => setMobileOpen(false)}
          >
            Start Your Project Query
            <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
