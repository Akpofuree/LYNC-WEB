import { useEffect, useState } from 'react';
import logo from '../../assets/icons/Margin.svg';

/**
 * Full-width sticky header: square edges, translucent blurred background,
 * 64px tall, content centred in the site container. Pill-shaped CTA.
 * On small screens a hamburger opens a full-screen menu that fades in.
 *
 * links:  [{ label, onClick }] shown inline on desktop and as rows on mobile
 * cta:    { label, onClick } | undefined — pill button (desktop) / full-width pill (mobile)
 */
export default function HeaderBar({
  onLogoClick,
  links = [],
  cta,
  desktopLinks = links,
  desktopCta = cta,
}) {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const run = (fn) => () => {
    setOpen(false);
    fn?.();
  };

  return (
    <>
      <header
        className="
          sticky top-0 z-50 w-full
          bg-white/85 backdrop-blur-[18px] backdrop-saturate-[1.8]
          border-b border-primary/10 lg:border-b-0
        "
      >
        <div className="max-w-container mx-auto h-16 px-4 sm:px-8 lg:px-14 flex items-center gap-3 lg:gap-[30px]">
          {/* Logo */}
          <button
            type="button"
            onClick={onLogoClick}
            aria-label="LYNC home"
            className="flex items-center h-full -ml-2 bg-transparent border-none cursor-pointer p-0"
          >
            <img src={logo} alt="LYNC Logo" className="h-14 w-auto" />
          </button>

          <span className="flex-1" />

          {/* Desktop links */}
          {desktopLinks.length > 0 && (
            <nav className="hidden lg:flex items-center gap-8">
              {desktopLinks.map((l) => (
                <button
                  key={l.label}
                  type="button"
                  onClick={l.onClick}
                  className="text-accent hover:text-primary text-16px font-bold bg-transparent border-none cursor-pointer transition-colors duration-150"
                >
                  {l.label}
                </button>
              ))}
            </nav>
          )}

          {/* Desktop CTA pill */}
          {desktopCta && (
            <button
              type="button"
              onClick={desktopCta.onClick}
              className="hidden lg:inline-flex items-center bg-lightBlue hover:brightness-110 text-white rounded-full px-5 py-[11px] text-16px font-bold border-none cursor-pointer transition"
            >
              {desktopCta.label}
            </button>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full text-accent bg-transparent border-none cursor-pointer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`
          lg:hidden fixed inset-0 z-[300] flex flex-col bg-white
          transition-[opacity,transform] duration-200 ease-out
          ${open ? 'opacity-100 translate-y-0 visible pointer-events-auto' : 'opacity-0 -translate-y-1.5 invisible pointer-events-none'}
        `}
      >
        <div className="flex-none flex items-center gap-3 px-5 pt-[calc(12px+env(safe-area-inset-top,0px))] pb-3">
          <button
            type="button"
            onClick={run(onLogoClick)}
            aria-label="LYNC home"
            className="flex items-center -ml-2 bg-transparent border-none cursor-pointer p-0"
          >
            <img src={logo} alt="LYNC Logo" className="h-12 w-auto" />
          </button>
          <span className="flex-1" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex items-center justify-center w-10 h-10 rounded-full text-accent bg-transparent border-none cursor-pointer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-[26px] pt-6 pb-6">
          {links.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={run(l.onClick)}
              className="
                w-full flex items-center justify-between py-[14px]
                border-0 border-b border-primary/10 bg-transparent cursor-pointer
                text-left text-accent hover:text-primary text-[17px] font-bold tracking-[-0.02em]
                transition-colors duration-150
              "
            >
              {l.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          ))}
        </nav>

        {cta && (
          <div className="flex-none px-[26px] pt-5 pb-[calc(28px+env(safe-area-inset-bottom,0px))]">
            <button
              type="button"
              onClick={run(cta.onClick)}
              className="w-full bg-lightBlue text-white rounded-full py-[13px] text-16px font-bold border-none cursor-pointer"
            >
              {cta.label}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
