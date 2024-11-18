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
      <ComponentWrapper>
        <Component {...pageProps} />
      </ComponentWrapper>
    </QueryClientProvider>
  );
}

const ComponentWrapper = ({ children }) => {
  const [isMounted, setIsMounted] = useState(false);

  const { data, isLoading, isFetched } = useGetRecipient();

  const isReady = useMemo(
    () => isMounted && !isLoading && isFetched && !!data,
    [isMounted, isLoading, isFetched, data]
  );

  useEffect(() => {
    setIsMounted(true);
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <>
      <Head>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        />
      </Head>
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

      <Box
        className={`${geistSans.variable} ${geistMono.variable} ${monsieur.variable} ${corinthia.variable} ${poiretOne.variable} ${reemKufi.variable} antialiased`}
        sx={{
          position: 'relative',
          overflow: !isReady ? 'hidden' : undefined,
          height: !isReady ? '100vh' : undefined,
          opacity: !isReady ? 0 : undefined,
          transition: 'opacity 0.5s ease-in',
        }}
      >
        {children}
      </Box>
    </>
  );
};
