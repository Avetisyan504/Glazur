import React, { useEffect, useMemo, useState } from "react";

const MOBILE_BREAKPOINT = 900;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= MOBILE_BREAKPOINT : false
  );
  const [activePath, setActivePath] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const links = useMemo(
    () => [
      { href: "/", label: "Գլխավոր" },
      { href: "/products", label: "Ապրանքներ" },
      { href: "/custom-cakes", label: "Պատվերով տորթեր" },
      { href: "/about", label: "Մեր մասին" },
      { href: "/contact", label: "Կապ" },
    ],
    []
  );

  function toggleMenu() {
    if (isMobile) setIsOpen((v) => !v);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  // ✅ Detect screen resize
  useEffect(() => {
    function onResize() {
      const mobile = window.innerWidth <= MOBILE_BREAKPOINT;
      setIsMobile(mobile);

      // if switching to desktop → force close mobile menu
      if (!mobile) setIsOpen(false);
    }

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close on Esc
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") closeMenu();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Track navigation
  useEffect(() => {
    function onPopState() {
      setActivePath(window.location.pathname);
      closeMenu();
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const isActive = (href) => {
    if (href === "/") return activePath === "/";
    return activePath.startsWith(href);
  };

  return (
    <header className="gz-header">
      <div className="gz-header__inner">
        {/* Brand */}
        <a className="gz-brand" href="/" onClick={closeMenu}>
          <div className="gz-brand__logo" />
        </a>

        {/* Desktop nav */}
        <nav className="gz-nav gz-nav--desktop" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`gz-nav__link ${isActive(l.href) ? "is-active" : ""}`}
              onClick={() => setActivePath(l.href)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="gz-actions">
          <a
            className="gz-cart"
            href="/cart"
            onClick={() => setActivePath("/cart")}
          >
            🛒 <span className="gz-cart__text">Զամբյուղ</span>
          </a>

          {/* Burger only works on mobile */}
          {isMobile && (
            <button
              className="gz-burger"
              type="button"
              onClick={toggleMenu}
              aria-expanded={isOpen}
            >
              <span className={`gz-burger__line ${isOpen ? "is-open" : ""}`} />
              <span className={`gz-burger__line ${isOpen ? "is-open" : ""}`} />
              <span className={`gz-burger__line ${isOpen ? "is-open" : ""}`} />
            </button>
          )}
        </div>
      </div>

      {/* ✅ Mobile drawer renders ONLY on mobile */}
      {isMobile && (
        <div className={`gz-drawer ${isOpen ? "is-open" : ""}`}>
          <div
            className={`gz-backdrop ${isOpen ? "is-open" : ""}`}
            onClick={closeMenu}
          />

          <nav
            id="gz-mobile-menu"
            className={`gz-nav gz-nav--mobile ${isOpen ? "is-open" : ""}`}
          >
            <div className="gz-nav__mobileTop">
              <div className="gz-nav__mobileTitle">Մենյու</div>
              <button className="gz-close" onClick={closeMenu}>✕</button>
            </div>

            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`gz-nav__link gz-nav__link--mobile ${
                  isActive(l.href) ? "is-active" : ""
                }`}
                onClick={() => {
                  setActivePath(l.href);
                  closeMenu();
                }}
              >
                {l.label}
              </a>
            ))}

            <a
              href="/cart"
              className={`gz-nav__link gz-nav__link--mobile ${
                isActive("/cart") ? "is-active" : ""
              }`}
              onClick={() => {
                setActivePath("/cart");
                closeMenu();
              }}
            >
              🛒 Զամբյուղ
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
