import Box from '@mui/material/Box';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import Divider from '@mui/material/Divider';
import TestySection from './TestySection';

export default function DotSection() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useGSAP(
    () => {
      let steps = 1;
      const pinnedHeight = window.innerHeight * steps;

      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: `+=${pinnedHeight}`,
        pin: true,
        pinSpacing: true,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          if (progress >= 0 / steps && progress < 0.5 / steps) {
            const animationProgress = (progress - 0 / steps) / (0.5 / steps);

            gsap.set(triggerRef.current.querySelector('.dot'), {
              width: `${gsap.utils.interpolate(0.1, 100, animationProgress)}%`,
              height: `${gsap.utils.interpolate(0, 10, animationProgress)}%`,
            });
          }

          if (progress >= 0.5 / steps) {
            const animationProgress = (progress - 0.5 / steps) / (0.5 / steps);

            gsap.set(triggerRef.current.querySelector('.dot'), {
              scale: gsap.utils.interpolate(1, 20, animationProgress),
            });

            gsap.set(triggerRef.current.querySelector('.copy'), {
              opacity: gsap.utils.interpolate(0, 1, animationProgress),
            });
          }
        },
      });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <Box
      ref={containerRef}
      className='section-container'
      sx={{ position: 'relative', backgroundColor: '#000' }}
    >
      <Box
        ref={triggerRef}
        sx={{
          position: 'sticky',
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <Box
          className='dot'
          sx={{
            width: '0.1%',
            height: '0',
            willChange: 'width, transform',
            transform: 'scale(1)',
            backgroundColor: '#fcfcfc',
            borderBottom: '1px solid #fcfcfc',
            //   position: "absolute",
          }}
        />

        <Box
          className='copy'
          sx={{
            position: 'absolute',
            opacity: 0,
            willChange: 'opacity',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
          }}
        >
          <TestySection />
        </Box>
      </Box>
    </Box>
  );
}
