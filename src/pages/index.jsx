'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import { Suspense, useEffect } from 'react';
import RevealSection from '@/components/RevealSection';
import Gallery2Section from '@/components/Gallery2Section';
import Box from '@mui/material/Box';
import GroomSection from '@/components/GroomSection';
import LocationSection from '@/components/LocationSection';
import BrideSection from '@/components/BrideSection';
import GallerySection from '@/components/GallerySection';
import DotSection from '@/components/DotSection';
import OpeningSection from '@/components/OpeningSection';
import DateSection from '@/components/DateSection';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import GiftSectionV1 from '@/components/GiftSectionV1';
import TestySection from '@/components/TestySection';
import ClosingSection from '@/components/ClosingSection';
import GiftSection from '@/components/GiftSection';

export default function Home() {
  useEffect(() => {
    window.scrollTo({ top: 0 });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 0,
        }}
      >
        <Box
          className='video-content'
          component='video'
          preload='auto'
          autoPlay
          loop
          muted
          playsInline
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0,
            opacity: 0.65,
            transform: 'scale(1.3)',
          }}
        >
          <source src='/videos/bride-groom-0.mp4' type='video/mp4' />
        </Box>
      </Box>

      <ReactLenis
        root
        options={{
          lerp: 0, // Controls how smooth the scrolling is
          duration: 5, // Slows down or speeds up the scrolling
          smoothTouch: true, // Disable smooth scroll on touch devices
          smooth: true, // Smooth scroll for desktop (obviously)
          syncTouch: true,
          syncTouchLerp: 0,
        }}
      >
        <Suspense>
          <OpeningSection />
          <DateSection />
          <LocationSection />
          <BrideSection />
          <GroomSection />
          <GallerySection />
          <RevealSection />
          <DotSection />
          <ClosingSection />
          <Gallery2Section />
          <TestySection />
          <GiftSectionV1 />
          {/* <GiftSection /> */}
        </Suspense>
      </ReactLenis>
    </>
  );
}
