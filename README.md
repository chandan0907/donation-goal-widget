# 🎯 Donation Goal Widget

A **fully customizable**, **Vercel-deployable** donation goal widget for streamers, creators, and communities.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/donation-goal)

## ✨ Features

- 🎨 **5 Premium Themes** — Clean, Neon, Gradient, Minimal, Cyberpunk
- 💰 **15+ Currencies** — USD, EUR, GBP, INR, JPY, and more
- 🔗 **Embeddable** — iframe, OBS Browser Source, any web page
- ⚙️ **Fully Customizable** — Colors, fonts, sizes, animations, messages
- 🚀 **Zero Backend** — All config in URL params, no database needed
- 📱 **Responsive** — Works on any screen size
- 🆓 **Free & Open Source** — No account required

## 🚀 Quick Deploy

### Deploy to Vercel (Recommended)

1. Click the **Deploy with Vercel** button above
2. Connect your GitHub account
3. Vercel auto-detects Next.js and deploys
4. Visit your deployment URL to configure your widget

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📖 Usage

1. **Configure** — Adjust all settings on the dashboard (goal amount, colors, theme, etc.)
2. **Copy URL** — Copy the generated Widget URL
3. **Embed** — Paste into OBS Browser Source, iframe, or any web page

### OBS Setup

1. In OBS, click **+** under Sources → **Browser**
2. Name it "Donation Goal"
3. Paste the Widget URL
4. Set Width: **600**, Height: **80**
5. Check **"Shutdown source when not visible"**

### iframe Embed

```html
<iframe
  src="YOUR_WIDGET_URL"
  width="600"
  height="80"
  frameborder="0"
  style="border:none;background:transparent;"
  allowtransparency="true"
></iframe>
```

## 🎨 Themes

| Theme | Description |
|-------|-------------|
| Clean | Classic green gradient with subtle glow |
| Neon | Vibrant pink-purple with pulsing neon effect |
| Gradient | Rainbow gradient with shifting hue animation |
| Minimal | Muted indigo with clean, flat design |
| Cyberpunk | Matrix-green with glitch animation |

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **Vanilla CSS** (no dependencies)
- **Vercel** (deployment)

## 📄 License

MIT — Free to use, modify, and distribute.
