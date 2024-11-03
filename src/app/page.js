'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import ClockSection from '@/components/ClockSection';
import { Suspense, useEffect } from 'react';
import RevealSection from '@/components/RevealSection';
import PanelSection from '@/components/PanelSection';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // return (
  //   <>
  //     <ClockSection />
  //     <RevealSection />
  //     <PanelSection />
  //   </>
  // );

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // Controls how smooth the scrolling is
        duration: 1.5, // Slows down or speeds up the scrolling
        smoothTouch: false, // Disable smooth scroll on touch devices
        smooth: true, // Smooth scroll for desktop (obviously)
      }}
    >
      <Suspense>
        <ClockSection />
        <RevealSection />
        <PanelSection />
      </Suspense>
    </ReactLenis>
  );
}
