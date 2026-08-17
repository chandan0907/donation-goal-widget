import './globals.css';

export const metadata = {
  title: 'Donation Goal Widget — Customizable & Embeddable',
  description:
    'Create fully customizable donation goal widgets for your stream, website, or community. Embeddable via iframe or OBS browser source. Free, no account required.',
  keywords: ['donation goal', 'widget', 'obs', 'streaming', 'twitch', 'youtube', 'embed'],
  openGraph: {
    title: 'Donation Goal Widget',
    description: 'Free, customizable donation goal widgets for streamers and creators.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0f0a" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎯</text></svg>" />
      </head>
      <body>{children}</body>
    </html>
  );
}
