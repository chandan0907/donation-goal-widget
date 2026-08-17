'use client';

import { useEffect, useState } from 'react';
import { THEMES } from '../utils/themes';
import { formatCurrency } from '../utils/currency';

export default function DonationGoalWidget({ settings, transparent = false }) {
  const {
    currency,
    design,
    goalAmount,
    currentAmount,
    bgColor,
    textColor,
    barColor,
    message,
    font,
    borderRadius,
    showPercentage,
    animationSpeed,
    barHeight,
  } = settings;

  const theme = THEMES[design] || THEMES.clean;
  const percentage = Math.min((currentAmount / goalAmount) * 100, 100);
  const formattedCurrent = formatCurrency(currentAmount, currency);
  const formattedGoal = formatCurrency(goalAmount, currency);

  // Animate the bar width from 0 on mount
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setMounted(true), 50);
    const t2 = setTimeout(() => setAnimatedWidth(percentage), 150);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [percentage]);

  const containerStyle = {
    position: 'relative',
    width: '100%',
    maxWidth: '600px',
    fontFamily: font || 'Arial',
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.97)',
    transition: `opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)`,
    ...(transparent ? { background: 'transparent' } : {}),
  };

  const barContainerStyle = {
    position: 'relative',
    width: '100%',
    height: `${barHeight}px`,
    borderRadius: `${borderRadius}px`,
    background: theme.barBg,
    border: theme.border,
    boxShadow: theme.shadow,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
  };

  const barFillStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: `${animatedWidth}%`,
    background: bgColor
      ? `linear-gradient(90deg, ${bgColor}, ${barColor})`
      : theme.barFill,
    borderRadius: `${borderRadius}px`,
    transition: `width ${animationSpeed}s cubic-bezier(0.22, 1, 0.36, 1)`,
    boxShadow: `0 0 20px ${theme.glow}`,
  };

  // Animated stripe overlay
  const stripeStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
    backgroundImage: `repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 10px,
      rgba(255,255,255,0.08) 10px,
      rgba(255,255,255,0.08) 20px
    )`,
    backgroundSize: '28px 28px',
    animation: `stripeMove ${Math.max(animationSpeed * 1.2, 1)}s linear infinite`,
    borderRadius: `${borderRadius}px`,
  };

  // Shimmer sweep overlay
  const shimmerStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
    backgroundSize: '200% 100%',
    animation: `shimmerSweep ${Math.max(animationSpeed * 1.5, 2)}s ease-in-out infinite`,
    borderRadius: `${borderRadius}px`,
    pointerEvents: 'none',
  };

  // Glow pulse under the bar
  const glowUnderlayStyle = {
    position: 'absolute',
    bottom: '-6px',
    left: '5%',
    width: `${Math.max(animatedWidth - 10, 0)}%`,
    height: '12px',
    background: theme.glow,
    filter: 'blur(12px)',
    borderRadius: '50%',
    transition: `width ${animationSpeed}s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease`,
    opacity: animatedWidth > 5 ? 0.6 : 0,
    animation: 'glowPulse 2s ease-in-out infinite',
    pointerEvents: 'none',
  };

  const currentAmountStyle = {
    position: 'relative',
    zIndex: 2,
    padding: '0 12px',
    fontSize: `${Math.max(barHeight * 0.35, 14)}px`,
    fontWeight: 800,
    color: textColor,
    textShadow: theme.textShadow !== 'none' ? theme.textShadow : '0 1px 3px rgba(0,0,0,0.4)',
    whiteSpace: 'nowrap',
    letterSpacing: '0.02em',
    animation: mounted ? `popIn 0.6s ${animationSpeed * 0.5}s cubic-bezier(0.34, 1.56, 0.64, 1) both` : 'none',
  };

  const messageLabelStyle = {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 2,
    fontSize: `${Math.max(barHeight * 0.3, 12)}px`,
    fontWeight: 700,
    color: textColor,
    textShadow: theme.textShadow !== 'none' ? theme.textShadow : '0 1px 2px rgba(0,0,0,0.4)',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    opacity: 0.95,
    animation: mounted ? `fadeSlideUp 0.7s ${animationSpeed * 0.3}s ease both` : 'none',
  };

  const goalAmountStyle = {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 2,
    fontSize: `${Math.max(barHeight * 0.35, 14)}px`,
    fontWeight: 800,
    color: textColor,
    textShadow: theme.textShadow !== 'none' ? theme.textShadow : '0 1px 3px rgba(0,0,0,0.4)',
    whiteSpace: 'nowrap',
    letterSpacing: '0.02em',
    animation: mounted ? `popIn 0.6s ${animationSpeed * 0.7}s cubic-bezier(0.34, 1.56, 0.64, 1) both` : 'none',
  };

  const percentageBadgeStyle = {
    position: 'absolute',
    top: '-10px',
    right: '-10px',
    background: 'linear-gradient(135deg, #f59e0b, #f97316)',
    color: '#fff',
    fontSize: '11px',
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(245, 158, 11, 0.5)',
    zIndex: 5,
    animation: mounted ? 'badgeBounce 0.8s 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both, badgePulse 2s 1.5s ease-in-out infinite' : 'none',
  };

  // Sparkle particles at the leading edge of the bar
  const sparkles = animatedWidth > 5 ? [0, 1, 2] : [];

  return (
    <div style={containerStyle} className={`widget-theme-${design}`}>
      {showPercentage && (
        <div style={percentageBadgeStyle}>
          {Math.round(percentage)}%
        </div>
      )}

      {/* Glow underlay */}
      <div style={glowUnderlayStyle} />

      <div style={barContainerStyle}>
        <div style={barFillStyle}>
          <div style={stripeStyle} />
          <div style={shimmerStyle} />
        </div>

        {/* Sparkle particles at bar edge */}
        {sparkles.map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${animatedWidth}%`,
              top: '50%',
              width: '4px',
              height: '4px',
              background: '#fff',
              borderRadius: '50%',
              boxShadow: '0 0 6px 2px rgba(255,255,255,0.6)',
              transform: 'translate(-50%, -50%)',
              animation: `sparkle${i} ${1.5 + i * 0.3}s ${i * 0.4}s ease-in-out infinite`,
              transition: `left ${animationSpeed}s cubic-bezier(0.22, 1, 0.36, 1)`,
              pointerEvents: 'none',
              zIndex: 3,
              opacity: 0.8,
            }}
          />
        ))}

        <span style={currentAmountStyle}>{formattedCurrent}</span>
        <span style={messageLabelStyle}>{message}</span>
        <span style={goalAmountStyle}>{formattedGoal}</span>
      </div>

      {/* All keyframe animations */}
      <style jsx>{`
        @keyframes stripeMove {
          0% { background-position: 0 0; }
          100% { background-position: 56px 0; }
        }
        @keyframes shimmerSweep {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.4; transform: scaleX(1); }
          50% { opacity: 0.7; transform: scaleX(1.05); }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.5) translateY(4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translate(-50%, -30%); }
          100% { opacity: 0.95; transform: translate(-50%, -50%); }
        }
        @keyframes badgeBounce {
          0% { opacity: 0; transform: scale(0) rotate(-15deg); }
          60% { transform: scale(1.2) rotate(5deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes badgePulse {
          0%, 100% { transform: scale(1); box-shadow: 0 2px 12px rgba(245, 158, 11, 0.5); }
          50% { transform: scale(1.08); box-shadow: 0 4px 20px rgba(245, 158, 11, 0.7); }
        }
        @keyframes sparkle0 {
          0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
          20% { opacity: 1; transform: translate(-50%, -180%) scale(1.2); }
          40% { opacity: 0; transform: translate(-50%, -260%) scale(0); }
        }
        @keyframes sparkle1 {
          0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
          25% { opacity: 0.8; transform: translate(-120%, -150%) scale(1); }
          50% { opacity: 0; transform: translate(-180%, -220%) scale(0); }
        }
        @keyframes sparkle2 {
          0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
          30% { opacity: 1; transform: translate(20%, 50%) scale(1.1); }
          60% { opacity: 0; transform: translate(40%, 120%) scale(0); }
        }
        @keyframes neonPulse {
          0%, 100% { box-shadow: ${theme.shadow}; }
          50% { box-shadow: ${theme.shadow}, 0 0 40px ${theme.glow}, 0 0 80px ${theme.glow}; }
        }
        @keyframes cyberGlitch {
          0%, 88%, 100% { transform: none; filter: none; }
          89% { transform: translateX(-3px) skewX(-1deg); filter: hue-rotate(40deg); }
          91% { transform: translateX(3px) skewX(1deg); filter: hue-rotate(-40deg); }
          93% { transform: translateX(-2px); filter: none; }
          95% { transform: translateX(2px) skewX(-0.5deg); filter: hue-rotate(20deg); }
        }
        .widget-theme-neon div:first-child {
          animation: neonPulse 2s ease-in-out infinite;
        }
        .widget-theme-cyberpunk div:first-child {
          animation: cyberGlitch 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
