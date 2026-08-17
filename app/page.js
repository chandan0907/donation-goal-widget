'use client';

import { useState, useCallback, useMemo } from 'react';
import DonationGoalWidget from './components/DonationGoalWidget';
import { CURRENCIES } from './utils/currency';
import { THEMES, FONTS, MODES, DEFAULT_SETTINGS, settingsToUrlParams } from './utils/themes';

export default function DashboardPage() {
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS });
  const [copied, setCopied] = useState(null); // 'url' | 'embed' | null
  const [activeTab, setActiveTab] = useState('url'); // 'url' | 'embed' | 'obs'

  const update = useCallback((key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const widgetUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const base = window.location.origin;
    return `${base}/widget?${settingsToUrlParams(settings)}`;
  }, [settings]);

  const embedCode = useMemo(() => {
    return `<iframe src="${widgetUrl}" width="600" height="80" frameborder="0" scrolling="no" style="border:none;overflow:hidden;background:transparent;" allowtransparency="true"></iframe>`;
  }, [widgetUrl]);

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  return (
    <>
      {/* Floating animated orbs */}
      <div className="floating-orbs">
        <div className="orb" />
        <div className="orb" />
        <div className="orb" />
      </div>

    <main className="container">
      {/* ---- Header ---- */}
      <div className="header">
        <div className="header-bar" />
        <h1>
          Donation Goal <span className="header-badge">W</span>
        </h1>
      </div>

      {/* ---- OBS Widget Preview ---- */}
      <section className="card">
        <div className="card-header">
          <div className="card-icon green">🔗</div>
          <h2>OBS Widget</h2>
        </div>
        <div className="widget-preview">
          <DonationGoalWidget settings={settings} />
        </div>
      </section>

      {/* ---- Widget URL / Embed ---- */}
      <section className="card">
        <div className="card-header">
          <div className="card-icon blue">📋</div>
          <h2>Get Your Widget</h2>
        </div>

        <div className="info-banner danger">
          <span className="info-banner-icon">⚠️</span>
          Do not share this link with ANYONE, nor paste it in any chat
        </div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'url' ? 'active' : ''}`}
            onClick={() => setActiveTab('url')}
          >
            Widget URL
          </button>
          <button
            className={`tab ${activeTab === 'embed' ? 'active' : ''}`}
            onClick={() => setActiveTab('embed')}
          >
            Embed Code
          </button>
          <button
            className={`tab ${activeTab === 'obs' ? 'active' : ''}`}
            onClick={() => setActiveTab('obs')}
          >
            OBS Setup
          </button>
        </div>

        {activeTab === 'url' && (
          <div className="url-box">
            <div className="url-label">Widget URL:</div>
            <div className="url-row">
              <input
                className="url-input"
                type="text"
                readOnly
                value={widgetUrl}
                onClick={(e) => e.target.select()}
              />
              <button
                className={`btn-copy ${copied === 'url' ? 'copied' : ''}`}
                onClick={() => copyToClipboard(widgetUrl, 'url')}
              >
                {copied === 'url' ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'embed' && (
          <div className="url-box">
            <div className="url-label">Paste this into your HTML:</div>
            <div className="embed-code">{embedCode}</div>
            <div style={{ marginTop: 12 }}>
              <button
                className={`btn-copy ${copied === 'embed' ? 'copied' : ''}`}
                onClick={() => copyToClipboard(embedCode, 'embed')}
              >
                {copied === 'embed' ? '✓ Copied!' : 'Copy Embed Code'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'obs' && (
          <div className="url-box">
            <div className="url-label">How to add to OBS Studio:</div>
            <ol className="obs-steps">
              <li>
                <span className="obs-step-num">1</span>
                <span>
                  In OBS, click <strong>+</strong> under Sources and select{' '}
                  <strong>Browser</strong>
                </span>
              </li>
              <li>
                <span className="obs-step-num">2</span>
                <span>Name it "Donation Goal" and click OK</span>
              </li>
              <li>
                <span className="obs-step-num">3</span>
                <span>Paste the Widget URL into the URL field</span>
              </li>
              <li>
                <span className="obs-step-num">4</span>
                <span>
                  Set Width to <strong>600</strong> and Height to{' '}
                  <strong>80</strong>
                </span>
              </li>
              <li>
                <span className="obs-step-num">5</span>
                <span>
                  Check <strong>"Shutdown source when not visible"</strong>
                </span>
              </li>
              <li>
                <span className="obs-step-num">6</span>
                <span>Click OK — your donation goal is now live! 🎉</span>
              </li>
            </ol>
          </div>
        )}
      </section>

      {/* ---- Settings ---- */}
      <section className="card">
        <div className="card-header">
          <div className="card-icon green">⚙️</div>
          <h2>Settings</h2>
        </div>

        {/* Currency */}
        <div className="form-row">
          <label className="form-label">Goal currency</label>
          <div className="form-control">
            <div className="currency-row" style={{ width: '100%' }}>
              <select
                value={settings.currency}
                onChange={(e) => update('currency', e.target.value)}
              >
                {Object.entries(CURRENCIES).map(([code, { name, symbol }]) => (
                  <option key={code} value={code}>
                    {symbol} {code} — {name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Design */}
        <div className="form-row">
          <label className="form-label">Design</label>
          <div className="form-control">
            <select
              value={settings.design}
              onChange={(e) => update('design', e.target.value)}
            >
              {Object.entries(THEMES).map(([key, { name }]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mode */}
        <div className="form-row">
          <label className="form-label">Mode</label>
          <div className="form-control">
            <select
              value={settings.mode}
              onChange={(e) => update('mode', e.target.value)}
            >
              {MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="info-banner info">
          <span className="info-banner-icon">ℹ️</span>
          Donation totals are converted to your configured donation currency
          before they are shown in the goal.
        </div>

        {/* Goal Amount */}
        <div className="form-row">
          <label className="form-label">Goal amount</label>
          <div className="form-control">
            <input
              type="number"
              min="1"
              value={settings.goalAmount}
              onChange={(e) => update('goalAmount', Number(e.target.value) || 0)}
            />
          </div>
        </div>

        {/* Current Amount */}
        <div className="form-row">
          <label className="form-label">Current amount</label>
          <div className="form-control">
            <input
              type="number"
              min="0"
              value={settings.currentAmount}
              onChange={(e) =>
                update('currentAmount', Number(e.target.value) || 0)
              }
            />
          </div>
        </div>

        {/* Background color */}
        <div className="form-row">
          <label className="form-label">Background color</label>
          <div className="form-control">
            <div className="color-input-group">
              <input
                type="color"
                value={settings.bgColor}
                onChange={(e) => update('bgColor', e.target.value)}
              />
              <input
                className="color-hex"
                type="text"
                value={settings.bgColor}
                onChange={(e) => {
                  let v = e.target.value;
                  if (!v.startsWith('#')) v = '#' + v;
                  if (/^#[0-9a-fA-F]{0,6}$/.test(v)) update('bgColor', v);
                }}
              />
            </div>
          </div>
        </div>

        {/* Text color */}
        <div className="form-row">
          <label className="form-label">Text color</label>
          <div className="form-control">
            <div className="color-input-group">
              <input
                type="color"
                value={settings.textColor}
                onChange={(e) => update('textColor', e.target.value)}
              />
              <input
                className="color-hex"
                type="text"
                value={settings.textColor}
                onChange={(e) => {
                  let v = e.target.value;
                  if (!v.startsWith('#')) v = '#' + v;
                  if (/^#[0-9a-fA-F]{0,6}$/.test(v)) update('textColor', v);
                }}
              />
            </div>
          </div>
        </div>

        {/* Bar color */}
        <div className="form-row">
          <label className="form-label">Bar color</label>
          <div className="form-control">
            <div className="color-input-group">
              <input
                type="color"
                value={settings.barColor}
                onChange={(e) => update('barColor', e.target.value)}
              />
              <input
                className="color-hex"
                type="text"
                value={settings.barColor}
                onChange={(e) => {
                  let v = e.target.value;
                  if (!v.startsWith('#')) v = '#' + v;
                  if (/^#[0-9a-fA-F]{0,6}$/.test(v)) update('barColor', v);
                }}
              />
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="form-row">
          <label className="form-label">Message</label>
          <div className="form-control">
            <input
              type="text"
              value={settings.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder="DONATIONS"
            />
          </div>
        </div>

        {/* Typography */}
        <div className="form-row">
          <label className="form-label">Typography</label>
          <div className="form-control">
            <select
              value={settings.font}
              onChange={(e) => update('font', e.target.value)}
              style={{ fontFamily: settings.font }}
            >
              {FONTS.map((font) => (
                <option key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Border Radius */}
        <div className="form-row">
          <label className="form-label">Border radius</label>
          <div className="form-control">
            <input
              type="range"
              min="0"
              max="30"
              value={settings.borderRadius}
              onChange={(e) =>
                update('borderRadius', Number(e.target.value))
              }
            />
            <span className="range-value">{settings.borderRadius}px</span>
          </div>
        </div>

        {/* Bar Height */}
        <div className="form-row">
          <label className="form-label">Bar height</label>
          <div className="form-control">
            <input
              type="range"
              min="24"
              max="80"
              value={settings.barHeight}
              onChange={(e) => update('barHeight', Number(e.target.value))}
            />
            <span className="range-value">{settings.barHeight}px</span>
          </div>
        </div>

        {/* Animation Speed */}
        <div className="form-row">
          <label className="form-label">Animation speed</label>
          <div className="form-control">
            <input
              type="range"
              min="0.3"
              max="5"
              step="0.1"
              value={settings.animationSpeed}
              onChange={(e) =>
                update('animationSpeed', Number(e.target.value))
              }
            />
            <span className="range-value">{settings.animationSpeed}s</span>
          </div>
        </div>

        {/* Show Percentage */}
        <div className="form-row">
          <label className="form-label">Show percentage</label>
          <div className="form-control">
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.showPercentage}
                onChange={(e) => update('showPercentage', e.target.checked)}
              />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="footer">
        Free & open source • No account required • Deploy your own on{' '}
        <a
          href="https://vercel.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Vercel
        </a>
      </div>
    </main>
    </>
  );
}
