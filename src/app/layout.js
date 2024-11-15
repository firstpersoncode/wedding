import localFont from 'next/font/local';
import 'react-spring-bottom-sheet/dist/style.css';
import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const monsieur = localFont({
  src: './fonts/MonsieurLaDoulaise-Regular.ttf',
  variable: '--font-monsieur',
  weight: '100 900',
});

export const corinthia = localFont({
  src: './fonts/Corinthia-Regular.ttf',
  variable: '--font-corinthia',
  weight: '100 900',
});

export const poiretOne = localFont({
  src: './fonts/PoiretOne-Regular.ttf',
  variable: '--font-poiret-one',
  weight: '100 900',
});

export const reemKufi = localFont({
  src: './fonts/ReemKufi-Regular.ttf',
  variable: '--font-reemkufi',
  weight: '100 900',
});

export const metadata = {
  title: 'Nindy & Nasser',
  description: 'Wedding Invitation',
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <head>
        <meta
          property='image'
          content={`${process.env.NEXT_PUBLIC_APP_URI}/images/banner.jpg`}
        />
        <meta
          property='og:image'
          content={`${process.env.NEXT_PUBLIC_APP_URI}/images/banner.jpg`}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${monsieur.variable} ${corinthia.variable} ${poiretOne.variable} ${reemKufi.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
