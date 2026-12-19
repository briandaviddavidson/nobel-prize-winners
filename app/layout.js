import { BASE_PATH } from '../lib/site.js';
import '@fontsource-variable/jost';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import Script from 'next/script';
import './globals.css';

const title = 'Who Wins the Nobel';
const description =
  'Every Nobel Prize since 1901 in six charts: who wins, how old they are, where they come from, and how that has changed.';

export const metadata = {
  metadataBase: new URL('https://briandaviddavidson.com'),
  title,
  description,
  authors: [{ name: 'Brian Davidson', url: 'https://briandaviddavidson.com' }],
  openGraph: {
    title,
    description,
    url: `${BASE_PATH}/`,
    siteName: 'Brian Davidson',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f4' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
};

export default function RootLayout({ children }) {
  return (
    // Browser extensions (e.g. Ember Inspector, Grammarly) add attributes to <html> and
    // <body> before hydration; this ignores those two elements' attributes only.
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-44KQRGV3PN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-44KQRGV3PN');
          `}
        </Script>
      </head>
      <body suppressHydrationWarning><nav className="bdd-back" aria-label="Back to main site" style={{padding:"10px 16px 0",maxWidth:1200,margin:"0 auto",fontSize:14,lineHeight:1.4}}><a href="https://briandaviddavidson.com/" style={{color:"inherit",opacity:.8,textDecoration:"none",fontWeight:500}}>&larr; Back to briandaviddavidson.com</a><a href={`${BASE_PATH}/sources/`} style={{color:"inherit",opacity:.8,textDecoration:"none",fontWeight:500,marginLeft:16}}>Sources &amp; methods</a></nav>{children}</body>
    </html>
  );
}
