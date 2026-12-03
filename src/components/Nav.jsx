import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger, stopScroll, resumeScroll } from '../lib/scroll';
import { TLink } from '../lib/transition';
import { company, nav, navPreviews, waLink } from '../content';
import Magnetic from './Magnetic';
import MotionToggle from './MotionToggle';
import Picture from './Picture';

function PreviewCard({ path, preview }) {
  if (!preview) return null;
  const routeLabel = path === '/' ? 'evibemobility.com' : `evibemobility.com${path}`;
  return (
    <TLink to={path} className={`np-card np-card--${preview.visual}`} data-cursor="view" data-cursor-label="Preview">
      <div className="np-card-bar">
        <span className="np-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="np-url">{routeLabel}</span>
        <span className="np-badge">{preview.stat.k}</span>
      </div>
      <div className="np-card-media">
        <Picture name={preview.img} alt="" sizes="360px" />
        <div className="np-card-overlay">
          <span className="np-card-eyebrow">{preview.eyebrow}</span>
          <strong className="np-card-title">{preview.headline}</strong>
          <div className="np-card-stat">
            <span>{preview.stat.v}</span>
            <span className="np-card-go" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </div>
    </TLink>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [previewPath, setPreviewPath] = useState(null);
  const menu = useRef(null);
  const btn = useRef(null);
  const closeTimer = useRef(null);

  const clearPreviewTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openPreview = useCallback(
    (path) => {
      clearPreviewTimer();
      if (navPreviews[path]) setPreviewPath(path);
    },
    [clearPreviewTimer],
  );

  const scheduleClosePreview = useCallback(() => {
    clearPreviewTimer();
    closeTimer.current = setTimeout(() => setPreviewPath(null), 140);
  }, [clearPreviewTimer]);

  const closePreviewNow = useCallback(() => {
    clearPreviewTimer();
    setPreviewPath(null);
  }, [clearPreviewTimer]);

  // Hide on scroll down, reveal on scroll up (kept visible when menu or preview is open).
  useEffect(() => {
    let anchor = 0;
    let dir = 0;
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => {
        const y = s.scroll();
        if (y < 200) {
          anchor = y;
          dir = 0;
          setHidden(false);
          return;
        }
        const d = s.direction;
        if (d !== dir) {
          dir = d;
          anchor = y;
        }
        if (Math.abs(y - anchor) > 24) {
          setHidden(d === 1);
          if (d === 1) setPreviewPath(null);
        }
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (open) {
      setPreviewPath(null);
      stopScroll();
      document.documentElement.classList.add('menu-open');
      if (menu.current) menu.current.scrollTop = 0;
    } else {
      resumeScroll();
      document.documentElement.classList.remove('menu-open');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (open) {
          setOpen(false);
          btn.current?.focus();
        }
        if (previewPath) closePreviewNow();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, previewPath, closePreviewNow]);

  // Close menu and preview on route change.
  useEffect(() => {
    setOpen(false);
    setPreviewPath(null);
  }, [pathname]);

  useEffect(() => () => clearPreviewTimer(), [clearPreviewTimer]);

  const activePreview = previewPath ? navPreviews[previewPath] : null;
  const activeNav = previewPath ? nav.find((n) => n.path === previewPath) : null;
  const activeIdx = previewPath ? nav.findIndex((n) => n.path === previewPath) : -1;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="nav-wrap" onMouseLeave={scheduleClosePreview}>
        <header className={`nav ${hidden && !open && !previewPath ? 'is-hidden' : ''} ${open ? 'is-open' : ''} ${previewPath ? 'has-preview' : ''}`}>
          <TLink to="/" className="nav-logo" aria-label="EVIBE home" onMouseEnter={closePreviewNow}>
            <img className="logo-dark" src="/brand/EVIBE_Horizontal_no_Tagline_Reverse.svg" alt="EVIBE" width="160" height="36" />
            <img className="logo-light" src="/brand/EVIBE_Horizontal_no_Tagline_FullColour.svg" alt="" aria-hidden="true" width="160" height="36" />
          </TLink>

          <nav className="nav-inline" aria-label="Primary">
            {nav.slice(1).map((n) => {
              const isPreviewing = previewPath === n.path;
              return (
                <TLink
                  key={n.path}
                  to={n.path}
                  className={`u-link ${pathname === n.path ? 'is-active' : ''} ${isPreviewing ? 'is-previewing' : ''}`}
                  aria-current={pathname === n.path ? 'page' : undefined}
                  onMouseEnter={() => openPreview(n.path)}
                  onFocus={() => openPreview(n.path)}
                  onClick={closePreviewNow}
                >
                  {n.label}
                </TLink>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Magnetic strength={0.25}>
              <TLink className="btn btn--sm btn--glow nav-enquire" to="/contact" data-cursor="link" onMouseEnter={() => openPreview('/contact')} onClick={closePreviewNow}>
                <span className="btn-label">Enquire</span>
              </TLink>
            </Magnetic>

            <button
              ref={btn}
              type="button"
              className={`menu-btn ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </header>

        {/* Apple-style hover page preview drawer */}
        <div
          className={`nav-preview ${activePreview ? 'is-open' : ''}`}
          aria-hidden={!activePreview}
          onMouseEnter={clearPreviewTimer}
          onMouseLeave={scheduleClosePreview}
        >
          {activePreview && activeNav && (
            <div className="wrap np-grid" key={previewPath}>
              <div className="np-overview">
                <p className="np-eyebrow">
                  <span>{String(Math.max(1, activeIdx)).padStart(2, '0')}</span>
                  {activePreview.eyebrow}
                </p>
                <h2 className="np-title">{activeNav.label}</h2>
                <p className="np-summary">{activePreview.summary}</p>
                <div className="np-chips">
                  {activePreview.chips.map((c) => (
                    <span key={c} className="np-chip">
                      {c}
                    </span>
                  ))}
                </div>
                <TLink to={previewPath} className="btn btn--sm btn--primary np-cta" onClick={closePreviewNow}>
                  <span className="btn-label">Open {activeNav.label} →</span>
                </TLink>
              </div>

              <div className="np-links-col">
                <p className="np-col-label">Explore in {activeNav.label}</p>
                <ul className="np-links">
                  {activePreview.links.map((lk) => (
                    <li key={lk.label}>
                      <TLink to={lk.to} className="np-link" onClick={closePreviewNow}>
                        <span>{lk.label}</span>
                        <i aria-hidden="true">→</i>
                      </TLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="np-visual-col">
                <PreviewCard path={previewPath} preview={activePreview} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`nav-scrim ${activePreview ? 'is-open' : ''}`} aria-hidden="true" onMouseEnter={closePreviewNow} onClick={closePreviewNow} />

      {/* Mobile / tablet menu drawer */}
      <div id="site-menu" data-lenis-prevent className={`menu ${open ? 'is-open' : ''}`} ref={menu} aria-hidden={!open} inert={!open}>
        <div className="menu-glow" aria-hidden="true" />
        <nav className="menu-links" aria-label="Site">
          {nav.map((n, i) => (
            <TLink
              key={n.path}
              to={n.path}
              className={`menu-link ${pathname === n.path ? 'is-current' : ''}`}
              style={{ '--mi': i }}
              data-cursor="link"
              onClick={() => setOpen(false)}
            >
              <span className="menu-link-in">
                <small>{String(i + 1).padStart(2, '0')}</small>
                <span className="menu-link-label">{n.label}</span>
                <i className="menu-link-arr" aria-hidden="true">
                  →
                </i>
              </span>
            </TLink>
          ))}
        </nav>
        <div className="menu-foot">
          <div className="menu-foot-actions">
            <TLink to="/contact" className="btn btn--sm btn--primary" onClick={() => setOpen(false)}>
              <span className="btn-label">Enquire Now</span>
            </TLink>
          </div>
          <div className="menu-foot-links">
            <a href={company.phoneHref} className="u-link">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="u-link">
              {company.email}
            </a>
            <a href={waLink()} target="_blank" rel="noopener" className="u-link">
              WhatsApp us
            </a>
            <MotionToggle />
          </div>
        </div>
      </div>
    </>
  );
}
