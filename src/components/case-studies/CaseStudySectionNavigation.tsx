import React, { useEffect, useRef, useState } from 'react';
import NavigationMenuToggle from '@/components/navigation/NavigationMenuToggle';

export interface CaseStudySectionLink {
  id: string;
  label: string;
  menuLabel: string;
}

type NavigationTone = 'template-manager' | 'donor-directory' | 'mirembe';

interface CaseStudySectionNavigationProps {
  sections: CaseStudySectionLink[];
  tone?: NavigationTone;
}

const toneClasses: Record<
  NavigationTone,
  {
    pinnedMenu: string;
    idleMenu: string;
    menuLine: string;
    popover: string;
    activeItem: string;
    activeDot: string;
  }
> = {
  'template-manager': {
    pinnedMenu:
      'border-[rgba(167,178,235,0.48)] bg-[#11152B]/80 shadow-[0_14px_38px_rgba(4,6,20,0.34),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-[16px]',
    idleMenu:
      'border-[rgba(147,160,226,0.22)] bg-black/10 shadow-[2px_2px_6.5px_rgba(0,0,0,0.12)]',
    menuLine: 'bg-[#94A2E7]',
    popover: 'bg-[#101329]/88',
    activeItem: 'border-[#94A2E7]/38 bg-[#94A2E7]/16 text-white',
    activeDot: 'bg-[#AAB5F0] shadow-[0_0_10px_rgba(170,181,240,0.8)]',
  },
  'donor-directory': {
    pinnedMenu:
      'border-[#C996EE]/32 bg-[#24132F]/70 shadow-[0_10px_28px_rgba(18,7,28,0.26),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-[14px]',
    idleMenu:
      'border-[#C996EE]/20 bg-black/[0.07] shadow-[2px_2px_6.5px_rgba(0,0,0,0.1)]',
    menuLine: 'bg-[#C996EE]/78',
    popover: 'bg-[#21112D]/90',
    activeItem: 'border-[#C996EE]/30 bg-[#C996EE]/11 text-white/92',
    activeDot: 'bg-[#D9B2F5]/80',
  },
  mirembe: {
    pinnedMenu: 'border-[#7952A3]/50 bg-[#3B2A50]/95',
    idleMenu: 'border-[#7952A3]/45 bg-[#3B2A50]',
    menuLine: 'bg-[#EFE8F6]',
    popover: 'bg-[#3B2A50]',
    activeItem: 'border-[#A997BC]/70 bg-white/[0.12] text-white',
    activeDot: 'bg-[#EFE8F6]',
  },
};

const getStickyOffset = () => {
  const value = window.getComputedStyle(document.body).getPropertyValue('--case-study-sticky-offset');
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : window.innerWidth < 640 ? 112 : 104;
};

const CaseStudySectionNavigation: React.FC<CaseStudySectionNavigationProps> = ({
  sections,
  tone = 'template-manager',
}) => {
  const [activeSection, setActiveSection] = useState(() => {
    const hashSection = window.location.hash.replace(/^#/, '');
    return sections.some(({ id }) => id === hashSection)
      ? hashSection
      : sections[0]?.id ?? 'hero';
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const slotRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const colors = toneClasses[tone];
  const usesCompactMenu = tone !== 'template-manager';

  useEffect(() => {
    let frameId = 0;

    const updateNavigation = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const pinOffset = Number.parseFloat(
          window.getComputedStyle(document.body).getPropertyValue('--case-study-control-top')
        ) || (window.innerWidth < 640 ? 12 : 20);
        const slotTop = slotRef.current?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
        setIsPinned(slotTop <= pinOffset);

        const marker = getStickyOffset() + Math.min(96, window.innerHeight * 0.12);
        const currentSection = sections.find(({ id }) => {
          const element = document.getElementById(id);
          if (!element) return false;
          const bounds = element.getBoundingClientRect();
          return bounds.top <= marker && bounds.bottom > marker;
        });

        if (currentSection) setActiveSection(currentSection.id);
      });
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', updateNavigation);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);
    };
  }, [sections]);

  useEffect(() => {
    if (!isOpen) return undefined;
    if (usesCompactMenu) {
      menuRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"][aria-current="location"]')
        ?.focus({ preventScroll: true });
    }

    const closeOnOutsidePress = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const focusedInPopover = menuRef.current
        ?.querySelector('#case-study-section-popover')
        ?.contains(document.activeElement);
      setIsOpen(false);
      if (usesCompactMenu && focusedInPopover) toggleRef.current?.focus({ preventScroll: true });
    };

    document.addEventListener('mousedown', closeOnOutsidePress);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsidePress);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen, usesCompactMenu]);

  const navigateToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (tone !== 'mirembe' || reducedMotion) setActiveSection(sectionId);
    setIsOpen(false);
    const offset = getStickyOffset();
    const top = window.scrollY + section.getBoundingClientRect().top - offset;
    window.scrollTo({
      top: Math.max(0, top),
      left: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    window.history.replaceState(null, '', `#${sectionId}`);
    if (usesCompactMenu) section.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true });
  };

  const moveMenuFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!usesCompactMenu || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
    const current = buttons.findIndex((button) => button === document.activeElement);
    let next = event.key === 'ArrowDown' ? current + 1 : current - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = buttons.length - 1;
    event.preventDefault();
    buttons[(next + buttons.length) % buttons.length]?.focus({ preventScroll: true });
  };

  const activeLabel =
    sections.find(({ id }) => id === activeSection)?.menuLabel ?? sections[0]?.menuLabel ?? 'Hero';

  return (
    <div ref={slotRef} data-case-study-tone={tone} className="relative z-[90] mt-12 h-[58px] w-full sm:mt-14">
      <div
        ref={menuRef}
        onBlur={(event) => {
          if (tone === 'donor-directory' && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
        }}
        data-testid="case-study-section-navigation"
        data-pinned={isPinned ? 'true' : 'false'}
        className={`z-[90] w-max transition-[filter] duration-300 ${
          isPinned ? 'case-study-section-navigation--pinned' : 'relative mx-auto'
        }`}
      >
        <nav
          aria-label="Case study sections"
          data-pinned={isPinned ? 'true' : 'false'}
          className={`case-study-section-menu flex items-center gap-1.5 rounded-[100px] border backdrop-blur-[8px] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
            usesCompactMenu ? 'px-2.5 py-1 sm:gap-3 sm:px-5 sm:py-1.5' : 'px-3 py-2 sm:gap-4 sm:px-8 sm:py-3'
          } ${
            isPinned ? colors.pinnedMenu : colors.idleMenu
          }`}
        >
          <span
            aria-live="polite"
            data-testid="active-section-label"
            className={`whitespace-nowrap font-body font-bold leading-8 text-white ${
              usesCompactMenu ? 'text-[12px] text-white/82 sm:text-[13px]' : 'text-[13px] sm:text-[14px]'
            }`}
          >
            {tone === 'mirembe' ? <span key={activeLabel} className="mirembe-section-label">{activeLabel}</span> : activeLabel}
          </span>
          <NavigationMenuToggle
            buttonRef={toggleRef}
            open={isOpen}
            controls="case-study-section-popover"
            openLabel="Open section navigation"
            closeLabel="Close section navigation"
            onClick={() => setIsOpen((current) => !current)}
            lineClassName={colors.menuLine}
          />
        </nav>

        {isOpen && (
          <div
            id="case-study-section-popover"
            role="menu"
            onKeyDown={moveMenuFocus}
            className={`case-study-section-popover absolute left-1/2 top-[calc(100%+12px)] max-h-[min(70vh,520px)] w-[min(370px,calc(100vw-32px))] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-[22px] border border-white/14 p-3 shadow-[0_24px_70px_rgba(4,6,20,0.48)] backdrop-blur-[20px] ${colors.popover} ${
              isPinned ? 'max-sm:left-auto max-sm:right-0 max-sm:translate-x-0' : ''
            } ${!isPinned ? 'max-sm:bottom-[calc(100%+12px)] max-sm:top-auto' : ''}`}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {sections.map((section) => {
                const isActive = section.id === activeSection;
                return (
                  <button
                    key={section.id}
                    type="button"
                    role="menuitem"
                    tabIndex={tone === 'donor-directory' ? -1 : undefined}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => navigateToSection(section.id)}
                    className={`flex min-h-11 cursor-pointer items-center rounded-[12px] border px-3 py-2.5 text-left font-body leading-[1.25] transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white/70 ${
                      tone === 'donor-directory' ? 'text-[13px]' : 'text-[11px]'
                    } ${
                      isActive
                        ? colors.activeItem
                        : 'border-transparent bg-white/[0.025] text-white/52 hover:bg-white/[0.065] hover:text-white/84'
                    }`}
                  >
                    <span
                      className={`mr-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        isActive ? colors.activeDot : 'bg-white/18'
                      }`}
                    />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseStudySectionNavigation;
