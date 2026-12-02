import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { AccountButtons, FreeGuidanceButton } from './AccountButtons';
import { DesktopNav } from './DesktopNav';
import { LanguageMenu } from './LanguageMenu';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const scrolled = useScrolled(8);
  const row = useRef<HTMLDivElement>(null);
  const { i18n } = useTranslation();
  useFitOneLine(row, i18n.resolvedLanguage);

  return (
    <header
      className={cn(
        'dark sticky top-0 z-40 text-foreground transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-b border-border/70 bg-background/90 backdrop-blur-xl'
          : 'border-b border-border/50 bg-background',
      )}
    >
      {/* Wider than page content on large screens, so long Tamil/Hindi labels still fit on one line. */}
      <div
        ref={row}
        className="container-page flex h-16 items-center gap-3 lg:h-[4.5rem] lg:max-w-[96rem]"
      >
        <Logo />
        {/* Last to go: when even the links don't fit, the hamburger menu takes over. */}
        <div
          data-collapse="4"
          className="hidden flex-1 justify-center lg:flex data-collapsed:hidden!"
        >
          <DesktopNav />
        </div>
        {/* Order after the links: Free Guidance, Student Login (or dashboard), theme, language. */}
        <div className="ml-auto flex items-center gap-1.5 lg:ml-0 lg:in-data-compact:ml-auto!">
          <FreeGuidanceButton />
          <AccountButtons />
          <ThemeToggle className="hidden sm:inline-flex" />
          <LanguageMenu className="hidden sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

/**
 * Keeps the navbar on one line whatever the language or screen width. Items marked
 * `data-collapse="n"` are optional, and a higher n is more important (4 = the links). If the row
 * overflows, all of them collapse, then each comes back, most important first, if it still fits.
 * The row gets `data-compact` while the links are collapsed, and `data-partial` while a button is;
 * either one shows the hamburger.
 */
function useFitOneLine(ref: RefObject<HTMLDivElement | null>, language: string | undefined) {
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const overflows = () => row.scrollWidth > row.clientWidth;
    const setCollapsed = (el: HTMLElement, collapsed: boolean) => {
      el.toggleAttribute('data-collapsed', collapsed);
      if (el.dataset.collapse === '4') row.toggleAttribute('data-compact', collapsed);
    };
    const fit = () => {
      // Measure with the hamburger shown, so it never pushes a "fitting" row into overflow.
      row.setAttribute('data-partial', '');
      const items = [...row.querySelectorAll<HTMLElement>('[data-collapse]')]
        .filter((el) => el.offsetParent !== null || el.hasAttribute('data-collapsed'))
        .sort((a, b) => Number(b.dataset.collapse) - Number(a.dataset.collapse));
      for (const el of items) setCollapsed(el, false);
      if (!overflows()) {
        row.removeAttribute('data-partial');
        return;
      }
      for (const el of items) setCollapsed(el, true);
      // Strict priority: once an item doesn't fit, everything less important stays collapsed too.
      for (const el of items) {
        setCollapsed(el, false);
        if (overflows()) {
          setCollapsed(el, true);
          break;
        }
      }
      // A dropped button (Free Guidance, Student Login) stays reachable through the hamburger menu.
      row.toggleAttribute(
        'data-partial',
        items.some((el) => el.hasAttribute('data-collapsed') && Number(el.dataset.collapse) >= 2),
      );
    };
    fit();
    // Re-fit on resize, when the account buttons appear after loading, and once web fonts arrive.
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    for (const child of row.children) observer.observe(child);
    void document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, [ref, language]);
}
