import Box from '@mui/material/Box';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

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

            '& .landscape': {
              width: '100vw',
              height: '30vh',
              position: 'relative',
              // '& .item': {
              //   willChange: 'object-position, scale',
              //   scale: 1,

              //   '&.right': {
              //     objectPosition: '-10vw center',
              //   },
              //   '&.left': {
              //     objectPosition: '10vw center',
              //   },
              // },
            },
          }}
        >
            <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            zIndex: 2,
            background: 'linear-gradient(0deg, rgba(255,255,255,0), rgba(255,255,255,1))',
          }}
        />


          <Box className='landscape'>
            <Image
              className='item left'
              src='/images/bride-1.jpg'
              objectFit='cover'
              fill
              alt=''
            />
          </Box>

          <Box className='landscape'>
            <Image
              className='item left'
              src='/images/bride-groom-8.jpg'
              objectFit='cover'
              fill
              alt=''
            />
          </Box>

          <Box className='landscape'>
            <Image
              className='item left'
              src='/images/groom-2.jpg'
              objectFit='cover'
              fill
              alt=''
            />
          </Box>

          <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            zIndex: 2,
            background: 'linear-gradient(0deg, rgba(255,255,255,1), rgba(255,255,255,0))',
          }}
        />
        </Box>
      </Box>
    </Box>
  );
}
