import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const links = [
  { to: "/",          label: "HOME",       icon: "◈" },
  { to: "/screening", label: "SCREENING",  icon: "◎" },
  { to: "/dashboard", label: "DASHBOARD",  icon: "◉" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location                  = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=DM+Mono:wght@400;500&display=swap');

        @keyframes navFadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .nav-root {
          position: sticky;
          top: 0;
          z-index: 999;
          font-family: 'DM Mono', monospace;
          animation: navFadeIn 0.5s ease forwards;
          transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
        }
        .nav-root.scrolled {
          background: rgba(6,10,15,0.92);
          border-bottom: 1px solid rgba(0,255,200,0.15);
          box-shadow: 0 4px 40px rgba(0,0,0,0.5);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .nav-root.top {
          background: rgba(6,10,15,0.75);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .nav-inner {
          max-width: 1060px;
          margin: 0 auto;
          padding: 0 24px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Logo */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .logo-icon {
          width: 32px; height: 32px;
          border: 1px solid rgba(0,255,200,0.4);
          border-radius: 7px;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px;
          background: rgba(0,255,200,0.06);
          color: #00ffc8;
          font-family: 'Orbitron', monospace;
          font-weight: 900;
          transition: all 0.2s;
        }
        .nav-logo:hover .logo-icon {
          background: rgba(0,255,200,0.14);
          box-shadow: 0 0 14px rgba(0,255,200,0.25);
        }
        .logo-text {
          font-family: 'Orbitron', monospace;
          font-size: 13px;
          font-weight: 700;
          color: #e2e8f0;
          letter-spacing: 1.5px;
        }
        .logo-text span {
          background: linear-gradient(90deg, #00ffc8, #00c8ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .logo-cursor {
          display: inline-block;
          width: 2px; height: 13px;
          background: #00ffc8;
          margin-left: 3px;
          vertical-align: middle;
          animation: blink 1.1s step-end infinite;
        }

        /* Desktop links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 7px;
          text-decoration: none;
          font-family: 'Orbitron', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: rgba(226,232,240,0.45);
          border: 1px solid transparent;
          transition: all 0.18s;
        }
        .nav-link:hover {
          color: #00ffc8;
          background: rgba(0,255,200,0.05);
          border-color: rgba(0,255,200,0.15);
        }
        .nav-link.active {
          color: #00ffc8;
          background: rgba(0,255,200,0.08);
          border-color: rgba(0,255,200,0.25);
          box-shadow: 0 0 16px rgba(0,255,200,0.1);
        }
        .nav-link.active .link-icon {
          color: #00ffc8;
        }
        .link-icon {
          font-size: 11px;
          color: rgba(0,255,200,0.4);
          transition: color 0.18s;
        }
        /* Active underline bar */
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 20%; right: 20%;
          height: 2px;
          background: linear-gradient(90deg, #00ffc8, #00c8ff);
          border-radius: 2px;
        }

        /* Status dot */
        .status-dot {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          color: rgba(226,232,240,0.3);
          letter-spacing: 1px;
          margin-left: 16px;
          padding-left: 16px;
          border-left: 1px solid rgba(255,255,255,0.08);
        }
        .dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #00ffc8;
          box-shadow: 0 0 6px #00ffc8;
          animation: blink 2s ease-in-out infinite;
        }

        /* Hamburger (mobile) */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 6px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 7px;
          background: transparent;
        }
        .ham-line {
          width: 20px; height: 2px;
          background: rgba(226,232,240,0.6);
          border-radius: 2px;
          transition: all 0.2s;
        }
        .hamburger.open .ham-line:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open .ham-line:nth-child(2) { opacity: 0; }
        .hamburger.open .ham-line:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile menu */
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 12px 20px 16px;
          border-top: 1px solid rgba(255,255,255,0.06);
          background: rgba(6,10,15,0.97);
          animation: slideDown 0.2s ease forwards;
        }
        .mobile-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 8px;
          text-decoration: none;
          font-family: 'Orbitron', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: rgba(226,232,240,0.5);
          border: 1px solid transparent;
          transition: all 0.15s;
        }
        .mobile-link:hover  { color: #00ffc8; background: rgba(0,255,200,0.05); border-color: rgba(0,255,200,0.15); }
        .mobile-link.active { color: #00ffc8; background: rgba(0,255,200,0.08); border-color: rgba(0,255,200,0.2); }

        @media (max-width: 600px) {
          .nav-links, .status-dot { display: none !important; }
          .hamburger { display: flex; }
          .mobile-menu { display: flex; }
        }
      `}</style>

      <nav className={`nav-root ${scrolled ? "scrolled" : "top"}`}>
        <div className="nav-inner">

          {/* Logo */}
          <NavLink to="/" className="nav-logo">
            <div className="logo-icon">◈</div>
            <span className="logo-text">
              ASD<span>SCREENER</span>
              <span className="logo-cursor" />
            </span>
          </NavLink>

          {/* Desktop links */}
          <div style={{ display:"flex", alignItems:"center" }}>
            <div className="nav-links">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  <span className="link-icon">{link.icon}</span>
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Status indicator */}
            <div className="status-dot">
              <div className="dot" />
              LIVE
            </div>
          </div>

          {/* Hamburger (mobile) */}
          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="ham-line" />
            <div className="ham-line" />
            <div className="ham-line" />
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="mobile-menu">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `mobile-link${isActive ? " active" : ""}`}
              >
                <span style={{ color:"rgba(0,255,200,0.5)", fontSize:13 }}>{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}