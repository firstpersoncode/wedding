'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import ClockSection from '@/components/ClockSection';
import { Suspense, useEffect, useState } from 'react';
import RevealSection from '@/components/RevealSection';
import PanelSection from '@/components/PanelSection';
import Box from '@mui/material/Box';
import ShowCaseSection from '@/components/ShowCaseSection';
import OpeningSection from '@/components/OpeningSection';
import Section from '@/components/Section';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0);
      setIsMounted(true);
    }, 1000);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // Controls how smooth the scrolling is
        duration: 3, // Slows down or speeds up the scrolling
        smoothTouch: true, // Disable smooth scroll on touch devices
        smooth: true, // Smooth scroll for desktop (obviously)
        syncTouch: true,
        // syncTouchLerp: 1,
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
          <OpeningSection />
          <ClockSection />
          <Section>
            <p>We are getting married!</p>
          </Section>
          <RevealSection />
          <ShowCaseSection />
          <PanelSection />
        </Box>
      </Suspense>
    </ReactLenis>
  );
}
