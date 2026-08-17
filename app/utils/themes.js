export const THEMES = {
  clean: {
    name: 'Clean',
    barBg: 'rgba(0, 0, 0, 0.3)',
    barFill: 'linear-gradient(90deg, #047857, #10b981)',
    border: '2px solid #10b981',
    shadow: '0 0 15px rgba(16, 185, 129, 0.3)',
    textShadow: '0 1px 2px rgba(0,0,0,0.5)',
    glow: 'rgba(16, 185, 129, 0.4)',
    animation: 'none',
  },
  neon: {
    name: 'Neon',
    barBg: 'rgba(0, 0, 0, 0.5)',
    barFill: 'linear-gradient(90deg, #f72585, #7209b7, #3a0ca3)',
    border: '2px solid #f72585',
    shadow: '0 0 20px rgba(247, 37, 133, 0.5), 0 0 40px rgba(247, 37, 133, 0.2)',
    textShadow: '0 0 10px rgba(247, 37, 133, 0.8)',
    glow: 'rgba(247, 37, 133, 0.6)',
    animation: 'neonPulse',
  },
  gradient: {
    name: 'Gradient',
    barBg: 'rgba(0, 0, 0, 0.25)',
    barFill: 'linear-gradient(90deg, #f97316, #eab308, #22c55e, #06b6d4)',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    shadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    textShadow: '0 1px 3px rgba(0,0,0,0.6)',
    glow: 'rgba(249, 115, 22, 0.4)',
    animation: 'gradientShift',
  },
  minimal: {
    name: 'Minimal',
    barBg: 'rgba(255, 255, 255, 0.1)',
    barFill: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    shadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
    textShadow: 'none',
    glow: 'rgba(99, 102, 241, 0.3)',
    animation: 'none',
  },
  cyberpunk: {
    name: 'Cyberpunk',
    barBg: 'rgba(0, 0, 0, 0.6)',
    barFill: 'linear-gradient(90deg, #00ff41, #00d4ff)',
    border: '2px solid #00ff41',
    shadow: '0 0 15px rgba(0, 255, 65, 0.4), inset 0 0 15px rgba(0, 255, 65, 0.1)',
    textShadow: '0 0 8px rgba(0, 255, 65, 0.8)',
    glow: 'rgba(0, 255, 65, 0.5)',
    animation: 'cyberGlitch',
  },
};

export const FONTS = [
  'Arial',
  'Inter',
  'Roboto',
  'Outfit',
  'Poppins',
  'Montserrat',
  'Open Sans',
  'Lato',
  'Oswald',
  'Raleway',
  'Ubuntu',
  'Fira Code',
];

export const MODES = ['All time', 'Monthly', 'Weekly', 'Daily', 'Session'];

export const DEFAULT_SETTINGS = {
  currency: 'USD',
  design: 'clean',
  mode: 'All time',
  goalAmount: 100,
  currentAmount: 72,
  bgColor: '#047857',
  textColor: '#ffffff',
  barColor: '#10b981',
  message: 'DONATIONS',
  font: 'Arial',
  borderRadius: 8,
  showPercentage: false,
  animationSpeed: 1.5,
  barHeight: 48,
};

export function settingsToParams(settings) {
  const params = new URLSearchParams();
  Object.entries(settings).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function paramsToSettings(searchParams) {
  const settings = { ...DEFAULT_SETTINGS };

  if (searchParams.currency) settings.currency = searchParams.currency;
  if (searchParams.design) settings.design = searchParams.design;
  if (searchParams.mode) settings.mode = searchParams.mode;
  if (searchParams.goalAmount) settings.goalAmount = Number(searchParams.goalAmount);
  if (searchParams.currentAmount) settings.currentAmount = Number(searchParams.currentAmount);
  if (searchParams.bgColor) settings.bgColor = '#' + searchParams.bgColor;
  if (searchParams.textColor) settings.textColor = '#' + searchParams.textColor;
  if (searchParams.barColor) settings.barColor = '#' + searchParams.barColor;
  if (searchParams.message) settings.message = searchParams.message;
  if (searchParams.font) settings.font = searchParams.font;
  if (searchParams.borderRadius) settings.borderRadius = Number(searchParams.borderRadius);
  if (searchParams.showPercentage) settings.showPercentage = searchParams.showPercentage === 'true';
  if (searchParams.animationSpeed) settings.animationSpeed = Number(searchParams.animationSpeed);
  if (searchParams.barHeight) settings.barHeight = Number(searchParams.barHeight);

  return settings;
}

export function settingsToUrlParams(settings) {
  const params = new URLSearchParams();
  params.set('currency', settings.currency);
  params.set('design', settings.design);
  params.set('mode', settings.mode);
  params.set('goalAmount', String(settings.goalAmount));
  params.set('currentAmount', String(settings.currentAmount));
  params.set('bgColor', settings.bgColor.replace('#', ''));
  params.set('textColor', settings.textColor.replace('#', ''));
  params.set('barColor', settings.barColor.replace('#', ''));
  params.set('message', settings.message);
  params.set('font', settings.font);
  params.set('borderRadius', String(settings.borderRadius));
  params.set('showPercentage', String(settings.showPercentage));
  params.set('animationSpeed', String(settings.animationSpeed));
  params.set('barHeight', String(settings.barHeight));
  return params.toString();
}
