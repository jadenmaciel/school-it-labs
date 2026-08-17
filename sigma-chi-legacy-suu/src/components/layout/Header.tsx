import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X as CloseIcon } from "lucide-react";

interface HeaderProps {
  title?: string;
}

export default function Header({ title = "SIGMA CHI" }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const overlayRef = React.useRef<HTMLDivElement | null>(null);

  // Lock scroll when menu is open
  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [isMenuOpen]);

  // Close on Escape, trap focus within overlay
  React.useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!overlayRef.current) return;
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (active === first || !overlayRef.current.contains(active)) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (active === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Focus first link on open
    const toFocus = overlayRef.current?.querySelector<HTMLElement>(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    toFocus?.focus();

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between w-full h-16 px-2 bg-black">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          onClick={() => setIsMenuOpen(true)}
        >
          <MenuIcon className="w-6 h-6 text-white" />
        </Button>
        <h1 className="font-black text-white text-4xl tracking-wide">{title}</h1>
        <div className="w-12 h-12" />
      </header>

      {isMenuOpen && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-6 transition-opacity duration-200"
          onClick={() => setIsMenuOpen(false)}
        >
          <button
            aria-label="Close menu"
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 right-4 text-white p-2"
          >
            <CloseIcon className="w-6 h-6" />
          </button>

          <div
            className="flex flex-col items-center gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href="https://www.sigmachisuu.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-white rounded px-2"
              onClick={() => setIsMenuOpen(false)}
            >
              SigmaChiSUU.com
            </a>
          </div>
        </div>
      )}
    </>
  );
}


