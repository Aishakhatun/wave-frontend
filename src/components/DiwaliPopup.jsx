import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DiwaliPopup.css';

/* ─── Glowing Animated Golden Diya SVG Component ─── */
const DiyaVisual = ({ size = 70 }) => {
  return (
    <div className="diwali-visual-center" style={{ width: size * 1.6, height: size }}>
      <svg viewBox="0 0 120 90" width="100%" height="100%" className="diwali-diya-svg">
        <defs>
          <radialGradient id="diyaGlowAura" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#ea580c" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="diyaGoldBase" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#facc15" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="diyaFlameCore" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="65%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <filter id="flameBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* Radiant flame ambient aura */}
        <circle cx="60" cy="32" r="32" fill="url(#diyaGlowAura)" className="diwali-aura-pulse" />

        {/* Traditional Golden Clay Bowl Base */}
        <path
          d="M 18 52 Q 60 90 102 52 Q 60 62 18 52 Z"
          fill="url(#diyaGoldBase)"
          stroke="#fef08a"
          strokeWidth="1.8"
        />
        <ellipse cx="60" cy="52" rx="42" ry="7" fill="#78350f" stroke="#fbbf24" strokeWidth="1.2" />
        <ellipse cx="60" cy="52" rx="36" ry="4" fill="#451a03" />

        {/* Traditional decorative base dots */}
        <circle cx="60" cy="68" r="2.5" fill="#fef08a" />
        <circle cx="48" cy="65" r="2" fill="#fde047" />
        <circle cx="72" cy="65" r="2" fill="#fde047" />

        {/* Animated Flickering Flame */}
        <path
          d="M 60 8 Q 72 28 68 46 Q 60 50 52 46 Q 48 28 60 8 Z"
          fill="url(#diyaFlameCore)"
          className="diwali-flame-flicker"
        />
        {/* Soft Flame Halo */}
        <path
          d="M 60 12 Q 69 29 66 43 Q 60 47 54 43 Q 51 29 60 12 Z"
          fill="#fef08a"
          opacity="0.8"
          filter="url(#flameBlur)"
        />
        {/* Inner White Flame Core */}
        <ellipse cx="60" cy="38" rx="3.5" ry="8" fill="#ffffff" opacity="0.95" />
      </svg>
    </div>
  );
};

/* ─── Floating Star & Diya Sparkles ─── */
const FloatingSparkles = () => {
  return (
    <div className="diwali-particles-wrap" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => {
        const isStar = i % 3 === 1;
        const size = 6 + (i % 3) * 4;
        const delay = `${(i * 0.3) % 4.5}s`;
        const duration = `${4.5 + (i % 3.5)}s`;
        const left = `${(i / 18) * 100}%`;
        const color = ['#fef08a', '#fbbf24', '#f59e0b', '#ffffff', '#fed7aa'][i % 5];

        const style = {
          left,
          animationDelay: delay,
          animationDuration: duration,
        };

        if (isStar) {
          return (
            <div key={i} className="diwali-particle-star" style={style}>
              <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </div>
          );
        } else {
          return (
            <div
              key={i}
              className="diwali-particle-spark"
              style={{
                ...style,
                width: size * 0.7,
                height: size * 0.7,
                backgroundColor: color,
              }}
            />
          );
        }
      })}
    </div>
  );
};

/* ─── Main Small Bottom-Right Diwali Wishes Popup ─── */
const DiwaliPopup = () => {
  const [phase, setPhase] = useState('hidden'); // hidden | entering | visible | leaving
  const [triggerKey, setTriggerKey] = useState(0);
  const hideTimerRef = useRef(null);
  const hideTimer2Ref = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const triggerPopup = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (hideTimer2Ref.current) clearTimeout(hideTimer2Ref.current);

    setTriggerKey((prev) => prev + 1);
    setPhase('entering');

    // Auto-hide after 7 seconds to let the wishes breathe
    hideTimerRef.current = setTimeout(() => {
      setPhase('leaving');
      hideTimer2Ref.current = setTimeout(() => setPhase('hidden'), 600);
    }, 7000);
  };

  useEffect(() => {
    // ONLY show on Home page ('/') on page load/refresh
    if (location.pathname !== '/') {
      setPhase('hidden');
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (hideTimer2Ref.current) clearTimeout(hideTimer2Ref.current);
      return;
    }

    // Open smoothly on website open/refresh after 800ms
    const showTimer = setTimeout(() => {
      triggerPopup();
    }, 800);

    return () => {
      clearTimeout(showTimer);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (hideTimer2Ref.current) clearTimeout(hideTimer2Ref.current);
    };
  }, [location.pathname]);

  const handleClose = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (hideTimer2Ref.current) clearTimeout(hideTimer2Ref.current);
    setPhase('leaving');
    setTimeout(() => setPhase('hidden'), 600);
  };

  const handleCTAClick = () => {
    handleClose();
    navigate('/products');
  };

  // Only render on Home page when not hidden (no lingering reopen badge)
  if (location.pathname !== '/' || phase === 'hidden') {
    return null;
  }

  return (
    <div
      className={`diwali-panel diwali-panel--${phase}`}
      role="complementary"
      aria-label="Diwali Festive Greeting"
      onAnimationEnd={() => {
        if (phase === 'entering') setPhase('visible');
      }}
    >
      <FloatingSparkles />

      {/* Content Wrapper */}
      <div className="diwali-panel-content">
        {/* Festive Badge Pill */}
        <div className="diwali-badge-pill">
          <span className="diwali-badge-star">✨</span>
          <span className="diwali-badge-text">Shubh Deepavali</span>
          <span className="diwali-badge-star">✨</span>
        </div>

        {/* Glowing Center Diya */}
        <DiyaVisual size={68} />

        {/* Wishes Typographic Block */}
        <div className="diwali-text-block">
          <h3 className="diwali-wishes-title">Happy Diwali!</h3>

          {/* Heartfelt Greeting Card Quote */}
          <div className="diwali-quote-container">
            <span className="diwali-quote-mark">“</span>
            <p className="diwali-quote-text">
              May the divine light of Diwali illuminate your life with health, happiness, prosperity, and an everlasting radiant glow.
            </p>
            <span className="diwali-quote-mark">”</span>
          </div>

          <p className="diwali-slogan">
            Wishing you a joyous & radiant festival of lights! 🪔
          </p>
        </div>

        {/* Elegant Interactive CTA Button */}
        <button className="diwali-cta-btn" onClick={handleCTAClick}>
          <span className="diwali-cta-text">Celebrate With The Wave</span>
          <span className="diwali-cta-diya">🪔</span>
        </button>
      </div>

      {/* Minimal Close Button */}
      <button
        className="diwali-close-btn"
        onClick={handleClose}
        aria-label="Close Diwali Greeting"
      >
        ✕
      </button>

      {/* Gold progress bar */}
      <div
        key={triggerKey}
        className="diwali-progress-bar"
        style={{ animationDuration: '7s' }}
      />
    </div>
  );
};

export default DiwaliPopup;
