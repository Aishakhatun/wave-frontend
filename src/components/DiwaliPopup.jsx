import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DiwaliPopup.css';

/* ─── Glowing Animated Golden Diya SVG Component ─── */
const DiyaVisual = ({ size = 72 }) => {
  return (
    <div className="diwali-visual-center" style={{ width: size * 1.6, height: size }}>
      <svg viewBox="0 0 120 90" width="100%" height="100%" className="diwali-diya-svg">
        <defs>
          <radialGradient id="diyaGlowAuraPastel" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#fb923c" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="diyaGoldBasePastel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="diyaFlameCorePastel" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="65%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
          <filter id="flameBlurPastel" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        {/* Ambient Warm Golden Aura */}
        <circle cx="60" cy="32" r="34" fill="url(#diyaGlowAuraPastel)" className="diwali-aura-pulse" />

        {/* Traditional Golden Clay Bowl Base */}
        <path
          d="M 18 52 Q 60 92 102 52 Q 60 62 18 52 Z"
          fill="url(#diyaGoldBasePastel)"
          stroke="#fde047"
          strokeWidth="1.6"
        />
        <ellipse cx="60" cy="52" rx="42" ry="7" fill="#92400e" stroke="#facc15" strokeWidth="1.2" />
        <ellipse cx="60" cy="52" rx="36" ry="4" fill="#78350f" />

        {/* Decorative Base Pearls & Petals */}
        <circle cx="60" cy="69" r="2.8" fill="#fef08a" />
        <circle cx="46" cy="65" r="2.2" fill="#fde047" />
        <circle cx="74" cy="65" r="2.2" fill="#fde047" />
        <circle cx="34" cy="59" r="1.8" fill="#fef08a" />
        <circle cx="86" cy="59" r="1.8" fill="#fef08a" />

        {/* Outer Soft Flame Halo */}
        <path
          d="M 60 10 Q 71 28 67 44 Q 60 48 53 44 Q 49 28 60 10 Z"
          fill="#fef08a"
          opacity="0.85"
          filter="url(#flameBlurPastel)"
          className="diwali-flame-flicker"
        />

        {/* Inner Dancing Core Flame */}
        <path
          d="M 60 6 Q 72 27 68 46 Q 60 50 52 46 Q 48 27 60 6 Z"
          fill="url(#diyaFlameCorePastel)"
          className="diwali-flame-flicker"
        />

        {/* Pure White Flame Heart */}
        <ellipse cx="60" cy="37" rx="3.5" ry="8.5" fill="#ffffff" opacity="0.95" />
      </svg>
    </div>
  );
};

/* ─── Traditional Rangoli Mandala Background Watermark ─── */
const RangoliWatermark = () => {
  return (
    <div className="diwali-rangoli-wrap" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="diwali-rangoli-svg" fill="none">
        <circle cx="100" cy="100" r="92" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
        <circle cx="100" cy="100" r="76" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
        <circle cx="100" cy="100" r="60" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4" />
        <circle cx="100" cy="100" r="42" stroke="#ea580c" strokeWidth="1" opacity="0.4" />
        <circle cx="100" cy="100" r="24" stroke="#f59e0b" strokeWidth="1.2" opacity="0.6" />
        {/* 12-petaled floral geometry */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * 360) / 12;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M 100 24 Q 92 56 100 76 Q 108 56 100 24 Z"
                fill="rgba(251, 191, 36, 0.15)"
                stroke="#f59e0b"
                strokeWidth="0.8"
                opacity="0.6"
              />
              <circle cx="100" cy="16" r="2" fill="#f59e0b" opacity="0.6" />
            </g>
          );
        })}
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
        const color = ['#f59e0b', '#fbbf24', '#f97316', '#fb7185', '#d97706'][i % 5];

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

/* ─── Main Modern Pastel Diwali Wishes Popup ─── */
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

  // Only render on Home page when not hidden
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
      {/* Decorative Rangoli Mandala Background Watermark */}
      <RangoliWatermark />

      {/* Floating Gold & Amber Festive Sparkles */}
      <FloatingSparkles />

      {/* Content Wrapper */}
      <div className="diwali-panel-content">
        {/* Modern Pastel Festive Badge Pill */}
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

          {/* Heartfelt Greeting Card Quote in Modern Pastel Glass */}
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

        {/* Elegant Modern Interactive CTA Button */}
        <button className="diwali-cta-btn" onClick={handleCTAClick}>
          <span className="diwali-cta-text">Celebrate With The Wave</span>
          <span className="diwali-cta-diya">🪔</span>
        </button>
      </div>

      {/* Sleek Minimal Close Button */}
      <button
        className="diwali-close-btn"
        onClick={handleClose}
        aria-label="Close Diwali Greeting"
      >
        ✕
      </button>

      {/* Festive Countdown Progress Bar */}
      <div
        key={triggerKey}
        className="diwali-progress-bar"
        style={{ animationDuration: '7s' }}
      />
    </div>
  );
};

export default DiwaliPopup;
