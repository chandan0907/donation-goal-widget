export const CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar', locale: 'en-US' },
  EUR: { symbol: '€', name: 'Euro', locale: 'de-DE' },
  GBP: { symbol: '£', name: 'British Pound', locale: 'en-GB' },
  INR: { symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  JPY: { symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  AUD: { symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  BRL: { symbol: 'R$', name: 'Brazilian Real', locale: 'pt-BR' },
  KRW: { symbol: '₩', name: 'South Korean Won', locale: 'ko-KR' },
  CNY: { symbol: '¥', name: 'Chinese Yuan', locale: 'zh-CN' },
  MXN: { symbol: 'MX$', name: 'Mexican Peso', locale: 'es-MX' },
  PHP: { symbol: '₱', name: 'Philippine Peso', locale: 'en-PH' },
  THB: { symbol: '฿', name: 'Thai Baht', locale: 'th-TH' },
  TRY: { symbol: '₺', name: 'Turkish Lira', locale: 'tr-TR' },
  RUB: { symbol: '₽', name: 'Russian Ruble', locale: 'ru-RU' },
};

export function formatCurrency(amount, currencyCode = 'USD') {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const num = Number(amount) || 0;

  // For currencies without decimals
  if (['JPY', 'KRW'].includes(currencyCode)) {
    return `${currency.symbol}${Math.round(num).toLocaleString(currency.locale)}`;
  }

  return `${currency.symbol}${num.toLocaleString(currency.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}
