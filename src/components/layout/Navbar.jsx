import { memo, useState, useCallback, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const NAV_LINKS = [
  { label: 'Home',         path: '/'       },
  { label: 'Series',       path: '/series' },
  { label: 'Skill Tracks', path: '/tracks' },
  { label: 'My List',      path: '/mylist' },
];

function SearchIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

const Navbar = memo(function Navbar() {
  const { mode, toggleMode }           = useApp();
  const [scrolled, setScrolled]        = useState(false);
  const [searchOpen, setSearchOpen]    = useState(false);
  const [searchQuery, setSearchQuery]  = useState('');
  const searchRef  = useRef(null);
  const navigate   = useNavigate();
  const location   = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
  }, [searchQuery, navigate]);

  const toggleSearch = useCallback(() => {
    setSearchOpen((v) => {
      if (!v) setTimeout(() => searchRef.current?.focus(), 50);
      else setSearchQuery('');
      return !v;
    });
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 50,
      background: scrolled
        ? 'rgba(10,10,10,0.96)'
        : 'linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, transparent 100%)',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
      transition: 'background 0.3s ease',
    }}>
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
      }}>

        {/* ── LOGO ─────────────────────────────────────────── */}
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0, marginRight: 32 }}>
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 22,
            fontWeight: 900,
            color: '#E50914',
            letterSpacing: '0.08em',
            userSelect: 'none',
          }}>
            STORYLEARN
          </span>
        </Link>

        {/* ── NAV LINKS ─────────────────────────────────────── */}
        <ul style={{
          display: 'flex', alignItems: 'center', gap: 28,
          listStyle: 'none', margin: 0, padding: 0, flexShrink: 0,
        }}>
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <li key={link.label}>
                <Link
                  to={link.path}
                  style={{
                    textDecoration: 'none',
                    fontSize: 14,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.72)',
                    position: 'relative',
                    paddingBottom: 2,
                    transition: 'color 0.18s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.72)'; }}
                >
                  {link.label}
                  {isActive && (
                    <span style={{
                      position: 'absolute',
                      bottom: -4, left: 0, right: 0,
                      height: 2,
                      background: '#E50914',
                      borderRadius: 99,
                    }} />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ── SPACER ────────────────────────────────────────── */}
        <div style={{ flex: 1 }} />

        {/* ── MODE TOGGLE — single segmented pill ───────────── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.07)',
            border: '1.5px solid rgba(255,255,255,0.14)',
            borderRadius: 999,
            padding: 4,
            gap: 2,
            flexShrink: 0,
          }}
        >
          {/* BINGE MODE segment */}
          <button
            onClick={mode !== 'binge' ? toggleMode : undefined}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 16px',
              borderRadius: 999,
              border: 'none',
              cursor: mode !== 'binge' ? 'pointer' : 'default',
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              userSelect: 'none',
              transition: 'background 0.2s ease, box-shadow 0.2s ease',
              background: mode === 'binge' ? '#E50914' : 'transparent',
              color: mode === 'binge' ? '#fff' : 'rgba(255,255,255,0.55)',
              boxShadow: mode === 'binge' ? '0 3px 14px rgba(229,9,20,0.45)' : 'none',
            }}
            aria-pressed={mode === 'binge'}
            aria-label="Binge Mode"
          >
            <span style={{ fontSize: 14 }}>🎬</span>
            Binge Mode
          </button>

          {/* LEARN MODE segment */}
          <button
            onClick={mode !== 'learn' ? toggleMode : undefined}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 16px',
              borderRadius: 999,
              border: 'none',
              cursor: mode !== 'learn' ? 'pointer' : 'default',
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              userSelect: 'none',
              transition: 'background 0.2s ease',
              background: mode === 'learn' ? 'rgba(255,255,255,0.16)' : 'transparent',
              color: mode === 'learn' ? '#fff' : 'rgba(255,255,255,0.55)',
            }}
            aria-pressed={mode === 'learn'}
            aria-label="Learn Mode"
          >
            <span style={{ fontSize: 14 }}>🎓</span>
            Learn Mode
          </button>
        </div>

        {/* ── RIGHT SECTION: Search input (inline flex) + Avatar ── */}
        {/*   Placed after toggle with a guaranteed 28px gap.     */}
        {/*   Input is a NORMAL flex child that shrinks — it      */}
        {/*   cannot overflow past its own container.             */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginLeft: 28,
          flexShrink: 0,
        }}>

          {/* Collapsing search input — flex child, expands in-place */}
          <form
            onSubmit={handleSearch}
            style={{
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden',
              width: searchOpen ? 164 : 0,
              opacity: searchOpen ? 1 : 0,
              pointerEvents: searchOpen ? 'auto' : 'none',
              transition: 'width 0.28s ease, opacity 0.22s ease',
              flexShrink: 0,
            }}
          >
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles..."
              style={{
                width: '100%',
                background: 'rgba(8,8,8,0.92)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                fontSize: 13,
                borderRadius: 6,
                padding: '7px 12px',
                outline: 'none',
                display: 'block',
                fontFamily: "'Inter', sans-serif",
                boxSizing: 'border-box',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(229,9,20,0.6)'; }}
              onBlur={(e)  => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            />
          </form>

          {/* Search icon button */}
          <button
            type="button"
            onClick={toggleSearch}
            aria-label="Toggle search"
            style={{
              background: 'none', border: 'none',
              color: searchOpen ? '#fff' : 'rgba(255,255,255,0.72)',
              cursor: 'pointer', padding: 6, borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'color 0.15s',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => {
              if (!searchOpen) e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
            }}
          >
            <SearchIcon />
          </button>

          {/* Avatar */}
          <button
            aria-label="Profile"
            style={{
              width: 36, height: 36, flexShrink: 0,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #E50914, #7f0008)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff',
              transition: 'box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 0 2.5px rgba(229,9,20,0.5)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            <UserIcon />
          </button>
        </div>

      </div>
    </nav>
  );
});

export default Navbar;
