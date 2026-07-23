'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Noto_Serif_Devanagari, Hind } from 'next/font/google';
import styles from '@/Header.module.css';
import logo from "@/public/ImageFolder/PujaLatest/Assets/images/final9logo.png"

// ─────────────────────────────────────────────────────────────
// Fonts
// Noto Serif Devanagari → Logo (Bold 700), Hero Heading (Bold 700),
//                          Puja Titles (SemiBold 600)
// Hind                  → Main Menu (SemiBold 600), Dropdown (Medium 500),
//                          Body Content (Regular 400)
// ─────────────────────────────────────────────────────────────
const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['600', '700'],
  variable: '--font-noto-serif-devanagari',
  display: 'swap',
});

const hind = Hind({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-hind',
  display: 'swap',
});

const IMG_BASE = 'https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images';

const NAV_ITEMS = [
  
  {
    label: 'ज्योतिष',
    href: '/All-Services',
  },


  {
    label: 'सेवाएं',
    href: '/All-Services',
    children: [
      { label: 'ऑनलाइन पूजा बुकिंग', href: '/All-Services' },
      { label: 'व्यक्तिगत पुरोहित सेवा', href: '/All-Services' },
    ],
  },

  {
    label: 'आपकी पूजाएं',
    href: '/All-Services',
    children: [
      { label: 'सत्यनारायण पूजा', href: '/All-Services' },
      { label: 'रुद्राभिषेक', href: '/All-Services' },
      { label: 'गृह प्रवेश पूजा', href: '/All-Services' },
    ],
  },
  {
    label: 'दान करें',
    href: '/All-Services',
  },
  {
    label: 'हमारे बारे में',
    href: '/about-us',
  },
  {
    label: 'संपर्क करें',
    href: '/contact-us',
  },
];

// Google Translate language codes. 'hi' is the site's native/original
// language, so selecting it always restores the untranslated Hindi text.
const LANGUAGES = [
  { code: 'hi', label: 'हिंदी' },
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'mr', label: 'मराठी' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileSubOpen, setMobileSubOpen] = useState(null);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('hi');
  const [switchingLang, setSwitchingLang] = useState(false);

  const closeTimer = useRef(null);
  const langRef = useRef(null);
  const switchIntervalRef = useRef(null);

  // Lock body scroll while the mobile panel is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mobile panel / dropdowns with Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // Reflect an already-active translation (set via the cookie fallback)
  // in the pill button after a reload.
  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/hi\/([a-zA-Z-]+)/);
    if (match?.[1]) setLang(match[1]);
  }, []);

  // Load Google Translate once and mount its (hidden) widget.
  // pageLanguage is 'hi' since the site's native content is Hindi —
  // selecting "हिंदी" later simply reverts any translation.
  useEffect(() => {
    const scriptId = 'google-translate-script';

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate || document.getElementById('google_translate_element')?.childElementCount) {
        return;
      }
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'hi',
          includedLanguages: LANGUAGES.map((l) => l.code).join(','),
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );

      // If the googtrans cookie already reflects a translated language,
      // Google Translate applies it automatically on load — nothing to
      // do. Otherwise, fall back to a remembered preference so the
      // choice survives even if the cookie got cleared.
      try {
        const hasCookie = /googtrans=\/hi\//.test(document.cookie);
        const saved = localStorage.getItem('preferredLang');
        if (!hasCookie && saved && saved !== 'hi') {
          window.setTimeout(() => applyLanguage(saved), 300);
        }
      } catch (e) {
        // ignore
      }
    };

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate) {
      window.googleTranslateElementInit();
    }
  }, []);

  // Clean up any pending switch-polling interval on unmount
  useEffect(() => {
    return () => {
      if (switchIntervalRef.current) clearInterval(switchIntervalRef.current);
    };
  }, []);

  // Drive Google Translate's hidden <select> to switch the page language.
  // Polls fast (every 100ms) so the switch feels instant once the widget
  // is ready, and only falls back to a cookie + reload if the widget's
  // DOM genuinely never becomes available (e.g. blocked by an ad blocker).
  // Briefly fades/blurs the page while Google Translate rewrites the DOM
  // so the swap reads as a smooth transition instead of a jarring flash.
  const startFade = () => {
    document.documentElement.classList.add(styles.translating);
  };
  const endFade = () => {
    window.setTimeout(() => {
      document.documentElement.classList.remove(styles.translating);
    }, 260);
  };

  const applyLanguage = (code) => {
    setLang(code);
    setLangOpen(false);
    setMobileOpen(false);

    try {
      localStorage.setItem('preferredLang', code);
    } catch (e) {
      // localStorage unavailable (private mode, etc.) — safe to ignore,
      // the cookie fallback below still keeps the choice persistent.
    }

    if (switchIntervalRef.current) {
      clearInterval(switchIntervalRef.current);
      switchIntervalRef.current = null;
    }

    startFade();

    const trySwitch = () => {
      const select = document.querySelector('select.goog-te-combo');
      if (!select) return false;
      if (select.value === code) return true;
      select.value = code;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    };

    if (trySwitch()) {
      setSwitchingLang(false);
      endFade();
      return;
    }

    setSwitchingLang(true);
    let attempts = 0;
    switchIntervalRef.current = setInterval(() => {
      attempts += 1;
      if (trySwitch()) {
        clearInterval(switchIntervalRef.current);
        switchIntervalRef.current = null;
        setSwitchingLang(false);
        endFade();
        return;
      }
      if (attempts > 20) {
        clearInterval(switchIntervalRef.current);
        switchIntervalRef.current = null;
        setSwitchingLang(false);
        document.documentElement.classList.remove(styles.translating);
        // Fallback: set the googtrans cookie Google Translate reads on
        // load, then reload — works even when the inline widget is blocked.
        const host = window.location.hostname;
        if (code === 'hi') {
          document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${host}; path=/;`;
        } else {
          document.cookie = `googtrans=/hi/${code}; path=/;`;
          document.cookie = `googtrans=/hi/${code}; domain=.${host}; path=/;`;
        }
        window.location.reload();
      }
    }, 100);
  };

  const handleEnter = (label) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <header
      className={`${styles.header} ${notoSerifDevanagari.variable} ${hind.variable}`}
    >
      {/* Toranam — decorative mango-leaf garland */}
      <div className={styles.toranam} aria-hidden="true">
        <img
          src={`${IMG_BASE}/toranam2.png`}
          alt=""
          className={styles.toranamImg}
        />
      </div>

      <div className={styles.bar}>
        {/* Logo — Noto Serif Devanagari Bold */}
        <Link href="/" className={styles.logo} aria-label="सदैव पूजा - होम पेज">
        <img style={{height:"81px" , width:"243px"}} src={logo.src}/>
        </Link>

        {/* Desktop nav — links only, centered between logo and actions */}
        <nav className={styles.nav} aria-label="मुख्य मेन्यू">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li
                key={item.href}
                className={styles.navItem}
                onMouseEnter={() => item.children && handleEnter(item.label)}
                onMouseLeave={() => item.children && handleLeave()}
              >
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${item.label === 'होम' ? styles.navLinkActive : ''}`}
                  aria-haspopup={item.children ? 'true' : undefined}
                  aria-expanded={item.children ? openDropdown === item.label : undefined}
                  onFocus={() => item.children && handleEnter(item.label)}
                >
                  {item.label}
                  {item.children && (
                    <span className={`${styles.caret} ${openDropdown === item.label ? styles.caretOpen : ''}`} aria-hidden="true">
                      ▾
                    </span>
                  )}
                </Link>

                {item.children && (
                  <ul
                    className={`${styles.dropdown} ${openDropdown === item.label ? styles.dropdownOpen : ''}`}
                    onMouseEnter={() => handleEnter(item.label)}
                    onMouseLeave={handleLeave}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className={styles.dropdownLink}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions — language switcher + puja CTA + hamburger.
            Desktop: full right-aligned cluster (lang · puja · —).
            Mobile: puja CTA is hidden via CSS (.pujaCta), so this
            cluster collapses to lang switcher + hamburger only. */}
        <div className={styles.actions}>
          {/* Language switcher */}
          <div className={styles.langWrap} ref={langRef}>
            <button
              type="button"
              className={styles.langBtn}
              aria-haspopup="true"
              aria-expanded={langOpen}
              aria-busy={switchingLang}
              onClick={() => setLangOpen((v) => !v)}
            >
              <svg className={styles.pujaIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span className={styles.pujaBtnLabel}>{lang.toUpperCase()}</span>
              <span className={`${styles.caret} ${langOpen ? styles.caretOpen : ''}`} aria-hidden="true">▾</span>
            </button>

            <ul className={`${styles.langMenu} ${langOpen ? styles.langMenuOpen : ''}`}>
              {LANGUAGES.map((l) => (
                <li key={l.code}>
                  <button
                    type="button"
                    className={`${styles.langOption} ${lang === l.code ? styles.langOptionActive : ''}`}
                    onClick={() => applyLanguage(l.code)}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hidden Google Translate mount point — driven programmatically */}
          <div id="google_translate_element" className={styles.googleTranslate} />

          {/* Puja CTA — fully independent styling from the language
              button (see .pujaCta in the CSS). Visible in the header
              bar on desktop only; hidden on mobile (≤968px). */}
          <Link href="/All-Services" className={styles.pujaCta}>
            <svg className={styles.pujaIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2c1.2 2.4 1.9 4.6 1.9 6.4 0 1.6-.8 2.8-1.9 4-1.1-1.2-1.9-2.4-1.9-4C10.1 6.6 10.8 4.4 12 2Z" fill="currentColor" />
              <path d="M6 21c0-3.9 2.7-6.6 6-6.6s6 2.7 6 6.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className={styles.pujaBtnLabel}>पूजा बुक करें</span>
          </Link>

          {/* Mobile hamburger — lives in the same actions cluster so it
              lines up neatly with the lang control on small screens */}
          <button
            className={styles.hamburger}
            aria-label={mobileOpen ? 'मेन्यू बंद करें' : 'मेन्यू खोलें'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={mobileOpen ? styles.barTopOpen : styles.barTop} />
            <span className={mobileOpen ? styles.barMidOpen : styles.barMid} />
            <span className={mobileOpen ? styles.barBotOpen : styles.barBot} />
          </button>
        </div>
      </div>

      {/* Decorative bunting — bottom edge of the header */}
      <div className={styles.buntingBottom} aria-hidden="true" />

      {/* Mobile overlay */}
      <div
        className={`${styles.overlay} ${mobileOpen ? styles.overlayOpen : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile menu panel — nav links, plus its own language switcher so
          switching language doesn't require reaching for the header bar. */}
      <div
        id="mobile-nav-panel"
        className={`${styles.mobilePanel} ${mobileOpen ? styles.mobilePanelOpen : ''}`}
      >
        {/* Mobile language switcher — same button design as the Puja CTA;
            tapping it expands the language list right below it. */}
        <div className={styles.mobileLangSection}>
          <button
            type="button"
            className={styles.mobileLangToggle}
            aria-haspopup="true"
            aria-expanded={langOpen}
            aria-busy={switchingLang}
            onClick={() => setLangOpen((v) => !v)}
          >
            <svg className={styles.pujaIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span className={styles.pujaBtnLabel}>
              {LANGUAGES.find((l) => l.code === lang)?.label ?? 'भाषा चुनें'}
            </span>
            <span className={`${styles.caret} ${langOpen ? styles.caretOpen : ''}`} aria-hidden="true">▾</span>
          </button>

          <ul
            className={`${styles.mobileLangList} ${langOpen ? styles.mobileLangListOpen : ''}`}
            role="group"
            aria-label="भाषा चुनें"
          >
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  className={`${styles.mobileLangOption} ${lang === l.code ? styles.mobileLangOptionActive : ''}`}
                  aria-pressed={lang === l.code}
                  onClick={() => applyLanguage(l.code)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <ul className={styles.mobileList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href} className={styles.mobileItem}>
              <div className={styles.mobileRow}>
                <Link
                  href={item.href}
                  className={styles.mobileLink}
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    className={styles.mobileCaretBtn}
                    aria-label={`${item.label} उप-मेन्यू खोलें`}
                    aria-expanded={mobileSubOpen === item.label}
                    onClick={() =>
                      setMobileSubOpen(mobileSubOpen === item.label ? null : item.label)
                    }
                  >
                    <span className={mobileSubOpen === item.label ? styles.caretOpen : styles.caret}>
                      ▾
                    </span>
                  </button>
                )}
              </div>

              {item.children && (
                <ul
                  className={`${styles.mobileSubList} ${
                    mobileSubOpen === item.label ? styles.mobileSubListOpen : ''
                  }`}
                >
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={styles.mobileSubLink}
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}