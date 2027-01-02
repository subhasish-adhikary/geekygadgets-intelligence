"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAIN_NAV_ITEMS } from "@/config/navigation";
import { Badge } from "@/components/ui/badge";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavigation() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = React.useState(pathname);

  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  // Close menu on route change during render per React 19 pattern
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Manage focus, body scroll lock, Escape key, and keyboard trap
  React.useEffect(() => {
    if (!isOpen) return;

    // Save and lock body scroll without blindly overwriting
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the menu: focus the first focusable element inside the menu
    const menuEl = menuRef.current;
    const firstMenuFocusable = menuEl?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    firstMenuFocusable?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const trigger = triggerRef.current;
        if (!menuEl || !trigger) return;

        const menuFocusables = Array.from(
          menuEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        // Include the toggle button and the internal menu items in the focus trap cycle
        const focusableLoop = [trigger, ...menuFocusables];
        if (focusableLoop.length === 0) return;

        const firstItem = focusableLoop[0];
        const lastItem = focusableLoop[focusableLoop.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === firstItem ||
            !focusableLoop.includes(document.activeElement as HTMLElement)
          ) {
            event.preventDefault();
            lastItem?.focus();
          }
        } else {
          if (
            document.activeElement === lastItem ||
            !focusableLoop.includes(document.activeElement as HTMLElement)
          ) {
            event.preventDefault();
            firstItem?.focus();
          }
        }
      }
    }

    function handleFocusIn(event: FocusEvent) {
      const trigger = triggerRef.current;
      if (!menuEl || !trigger) return;

      const target = event.target as Node | null;
      // If focus tries to move to an obscured background element, redirect it into the menu
      if (target && !menuEl.contains(target) && target !== trigger) {
        event.preventDefault();
        firstMenuFocusable?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocusIn);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) {
        // When closing via toggle button, keep focus on the trigger
        triggerRef.current?.focus();
      }
      return next;
    });
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggleMenu}
        className="p-2 rounded-md text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-label={isOpen ? "Close main menu" : "Open main menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          id="mobile-navigation-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 top-[65px] bottom-0 z-50 bg-surface border-t border-border flex flex-col p-6 overflow-y-auto shadow-lg"
        >
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <span className="text-[13px] font-mono font-medium tracking-wider uppercase leading-[1.4] text-muted-foreground">
              Navigation
            </span>
            <Badge variant="prototype" className="text-[13px]">
              PROTOTYPE
            </Badge>
          </div>

          <nav
            aria-label="Mobile Navigation Links"
            className="flex flex-col space-y-1 py-4"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={cn(
                    "flex flex-col py-3 px-3 rounded-md transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isActive
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-foreground hover:bg-muted"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="text-base font-medium">{item.label}</span>
                  {item.description && (
                    <span className="text-[15px] leading-[1.5] text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/corrections"
              onClick={handleLinkClick}
              className={cn(
                "flex flex-col py-3 px-3 rounded-md transition-colors border-t border-border/60 mt-2 pt-3",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                pathname === "/corrections" || pathname.startsWith("/corrections/")
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-foreground hover:bg-muted"
              )}
              aria-current={
                pathname === "/corrections" || pathname.startsWith("/corrections/")
                  ? "page"
                  : undefined
              }
            >
              <span className="text-base font-medium">Corrections &amp; Claims</span>
              <span className="text-[15px] leading-[1.5] text-muted-foreground">
                Report factual updates, India evidence, or vendor removal requests.
              </span>
            </Link>
          </nav>

          <div className="mt-auto pt-5 border-t border-border space-y-2 text-[13px] leading-[1.4] text-muted-foreground">
            <p className="font-medium text-foreground">
              Independent India-First B2B GTM Intelligence
            </p>
            <p className="leading-relaxed">
              Synthetic demonstration fixtures active while Layer 4 clearances stand at 0. Zero PII
              forms or tracking cookies. Vendor correction and removal links are available at the
              bottom of every page.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
