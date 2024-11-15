'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import ClockSection from '@/components/ClockSection';
import { Suspense, useEffect, useState } from 'react';
import RevealSection from '@/components/RevealSection';
import PanelSection from '@/components/PanelSection';
import Box from '@mui/material/Box';
import GroomSection from '@/components/GroomSection';
import LocationSection from '@/components/LocationSection';
import BrideSection from '@/components/BrideSection';
import ScrollTrigger from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import GallerySection from '@/components/GallerySection';
import DotSection from '@/components/DotSection';
import Section from '@/components/Section';
import OpeningSection from '@/components/OpeningSection';
import DateSection from '@/components/DateSection';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0);
      setIsMounted(true);
    }, 1000);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0, // Controls how smooth the scrolling is
        duration: 8, // Slows down or speeds up the scrolling
        smoothTouch: true, // Disable smooth scroll on touch devices
        smooth: true, // Smooth scroll for desktop (obviously)
        syncTouch: true,
        syncTouchLerp: 0,
      }}
    >
      <Suspense>
        <Box
          sx={{
            overflow: isMounted ? undefined : 'hidden',
            position: 'relative',
            height: isMounted ? undefined : '100vh',
            opacity: isMounted ? undefined : 0,
            transition: 'opacity 0.5s ease-in',
          }}
        >
          <Box
            sx={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 0
            }}
          >
            <Box
              className='video-content'
              component='video'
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
          <OpeningSection />
          <DateSection />
          <LocationSection />
          <BrideSection />
          <GroomSection />
          <GallerySection />
          <RevealSection />
          <DotSection />
          <PanelSection />
        </Box>
      </Suspense>
    </ReactLenis>
  );
}
