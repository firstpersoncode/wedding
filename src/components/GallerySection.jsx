import Box from '@mui/material/Box';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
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
        start: 'top top',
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
                scale: gsap.utils.interpolate(1, 1.1, animationProgress),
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
                scale: gsap.utils.interpolate(1, 1.1, animationProgress),
              }
            );
          }
        },
      });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <>
      <Box
        ref={containerRef}
        className='section-container'
        sx={{
          //   height: '100vh',
          position: 'relative',
          perspective: '1px',
          overflow: 'hidden',
        }}
      >
        <Box
          ref={triggerRef}
          sx={{
            py: '50vh',
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            height: "200vh",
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
              className='item right one'
              src='/images/bride-groom-3.jpg'
              objectFit='cover'
              fill
            />
          </Box>

          <Box className='landscape'>
            <Image
              className='item left one'
              src='/images/bride-groom-4.jpg'
              objectFit='cover'
              fill
            />
          </Box>

          <Box className='landscape'>
            <Image
              className='item'
              src='/images/bride-groom-5.jpg'
              objectFit='cover'
              fill
            />
          </Box>
        </Box>
      </Box>
    </>
  );
}
