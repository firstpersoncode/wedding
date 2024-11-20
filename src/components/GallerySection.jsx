import Box from '@mui/material/Box';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

export default function GallerySection() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useGSAP(
    () => {
      let steps = 2;
      const pinnedHeight = window.innerHeight * steps;

      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top 10%',
        // end: `+=${pinnedHeight}`,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          if (progress >= 0 / steps) {
            const animationProgress = (progress - 0 / steps) / (1 / steps);

            gsap.set(
              triggerRef.current.querySelector('.landscape .item.right'),
              {
                objectPosition: `${gsap.utils.interpolate(
                  -10,
                  20,
                  animationProgress
                )}vw center`,
                // stagger: 0.3,
                scale: gsap.utils.interpolate(1, 1.35, animationProgress),
              }
            );

            gsap.set(
              triggerRef.current.querySelector('.landscape .item.left'),
              {
                objectPosition: `${gsap.utils.interpolate(
                  10,
                  -20,
                  animationProgress
                )}vw center`,
                // stagger: 0.3,
                scale: gsap.utils.interpolate(1, 1.2, animationProgress),
              }
            );

            // gsap.set(
            //   triggerRef.current.querySelector('.landscape .item.bottom'),
            //   {
            //     scale: gsap.utils.interpolate(1, 1.5, animationProgress),
            //   }
            // );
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
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '200px',
          zIndex: 2,
          background: 'linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,1))',
        }}
      />

      <Box
        ref={triggerRef}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',

          '& .landscape': {
            width: '120vw',
            height: '50vh',
            position: 'relative',
            '& .item': {
              willChange: 'object-position, scale',
              scale: 1,

              '&.right': {
                objectPosition: '-10vw center',
              },
              '&.left': {
                objectPosition: '10vw center',
              },
            },
          },
        }}
      >
        <Box className='landscape'>
          <Box
            className='item'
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
            }}
          >
            <source src='/videos/bride-groom-1.mp4' type='video/mp4' />
          </Box>
        </Box>

        <Box className='landscape'>
          <Image
            className='item right'
            src='/images/bride-groom-3.jpg'
            objectFit='cover'
            fill
            alt=""
          />
        </Box>

        <Box className='landscape'>
          <Image
            className='item left'
            src='/images/bride-groom-4.jpg'
            objectFit='cover'
            fill
            alt=""
          />
        </Box>

        <Box className='landscape'>
          <Image
            className='item bottom'
            src='/images/bride-groom-5.jpg'
            objectFit='cover'
            fill
            alt=""
          />
        </Box>
      </Box>

      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          zIndex: 2,
          background: 'linear-gradient(0deg, rgba(0,0,0,1), rgba(0,0,0,0))',
        }}
      />
    </Box>
  );
}
