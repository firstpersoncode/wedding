import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import 'react-spring-bottom-sheet/dist/style.css';

import '../styles/globals.css';

import { useEffect, useMemo, useState } from 'react';
import localFont from 'next/font/local';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Head from 'next/head';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import gsap from 'gsap';
import { useGetRecipient } from '@/services/recipient.service';
import Box from '@mui/material/Box';
import ScreenRotationIcon from '@mui/icons-material/ScreenRotation';
import { createTheme, ThemeProvider } from '@mui/material';

const queryClient = new QueryClient();

gsap.registerPlugin(ScrollTrigger);

const geistSans = localFont({
  src: '../fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

const geistMono = localFont({
  src: '../fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const monsieur = localFont({
  src: '../fonts/MonsieurLaDoulaise-Regular.ttf',
  variable: '--font-monsieur',
  weight: '100 900',
});

export const corinthia = localFont({
  src: '../fonts/Corinthia-Regular.ttf',
  variable: '--font-corinthia',
  weight: '100 900',
});

export const poiretOne = localFont({
  src: '../fonts/PoiretOne-Regular.ttf',
  variable: '--font-poiret-one',
  weight: '100 900',
});

export const reemKufi = localFont({
  src: '../fonts/ReemKufi-Regular.ttf',
  variable: '--font-reemkufi',
  weight: '100 900',
});

export const metadata = {
  title: 'Nindy & Nasser',
  description: 'Wedding Invitation',
};

export default function App({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        theme={createTheme({
          palette: {
            primary: {
              main: '#664b40',
            },
          },
        })}
      >
        <ComponentWrapper>
          <Component {...pageProps} />
        </ComponentWrapper>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

const ComponentWrapper = ({ children }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isPortrait, setIsPortrait] = useState(true);
  const { data: recipient, isLoading, isFetched } = useGetRecipient();

  const isReady = useMemo(
    () => isPortrait && isMounted && !isLoading && isFetched && !!recipient,
    [isPortrait, isMounted, isLoading, isFetched, recipient]
  );

  useEffect(() => {
    let isPortrait = window.matchMedia('(orientation: portrait)').matches;
    setIsPortrait(isPortrait);

    window
      .matchMedia('(orientation: portrait)')
      .addEventListener('change', (e) => {
        isPortrait = e.matches;
        setIsPortrait(isPortrait);
      });
  }, []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <>
      <Head>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        />
        <meta
          httpEquiv='ScreenOrientation'
          content='autoRotate:disabled'
        ></meta>

        <title>Nindy & Nasser&apos;s Wedding Invitation</title>
        <meta
          name='description'
          content='Sabtu, 7 Desember, 2024, 07:00 - 11:00 WIB, Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar. Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12210.'
        />
        <link rel='icon' href='/favicon.ico' />
        <meta
          property='image'
          content={`${process.env.NEXT_PUBLIC_APP_URI}/images/banner.jpg`}
        />
        <meta
          property='og:image'
          content={`${process.env.NEXT_PUBLIC_APP_URI}/images/banner.jpg`}
        />
      </Head>

      <Box
        className={`${geistSans.variable} ${geistMono.variable} ${monsieur.variable} ${corinthia.variable} ${poiretOne.variable} ${reemKufi.variable} antialiased`}
      >
        {!isReady && (
          <Box
            sx={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#000',
            }}
          ></Box>
        )}

        {!isPortrait && (
          <Box
            sx={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#000',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <ScreenRotationIcon
              sx={{
                width: '30px',
                height: '30px',
                animation: 'rotated-portrait 1s infinite alternate',
              }}
            />
            <Box>Putar layar Anda ke mode portrait</Box>
          </Box>
        )}

        <Box
          sx={{
            position: 'relative',
            overflow: !isReady ? 'hidden' : undefined,
            height: !isReady ? '100vh' : undefined,
            opacity: !isReady ? 0 : undefined,
            transition: 'opacity 0.5s ease-in',
          }}
        >
          {isPortrait && children}
        </Box>
      </Box>
    </>
  );
};
