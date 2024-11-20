import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useMemo, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

export default function Gallery2Section() {
  const sectionColRef = useRef(null);
  const columnsRef = useRef(null);
  // const titleRef = useRef(null);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: columnsRef.current,
        start: 'top 50%',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const animationProgress = Math.min(progress, 1);

          // if (progress > 0.1 && progress < 1) {
          //   gsap.set(titleRef.current, {
          //     opacity: gsap.utils.interpolate(0, 1, animationProgress),
          //     y: gsap.utils.interpolate(500, 0, animationProgress),
          //   });
          // } else {
          //   gsap.to(titleRef.current, {
          //     opacity: 0,
          //     y: 500,
          //   });
          // }

          const newScale = gsap.utils.interpolate(1.5, 1, animationProgress);
          const newOpacity = gsap.utils.interpolate(0, 1, animationProgress);

          gsap.set(columnsRef.current, {
            // ease: 'none',
            scale: newScale,
            opacity: newOpacity,
          });

          gsap.set(document.querySelectorAll('.column-wrap'), {
            // ease: 'none',
            y: (pos) => (pos + 0.5) * -5 * progress * 100,
          });

          // gsap.set(document.querySelectorAll('.col-item'), {
          //   opacity: newOpacity,
          //   stagger: 0.1,
          // });
        },
      });
    },
    {
      scope: sectionColRef,
    }
  );

  const media = useMemo(() => {
    return [
      [
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          url: '/videos/bride-0.mp4',
          type: 'video',
        },
        {
          url: '/images/bride-groom-6.jpg',
          type: 'image',
        },
        {
          url: '/videos/bride-groom-0.mp4',
          type: 'video',
        },
        {
          type: 'block',
        },
      ],
      [
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          url: '/images/bride-2.jpg',
          type: 'image',
        },
        {
          url: '/videos/groom-0.mp4',
          type: 'video',
        },
        {
          url: '/images/bride-groom-1.jpg',
          type: 'image',
        },
        {
          url: '/videos/bride-groom-1.mp4',
          type: 'video',
        },
        {
          url: '/images/groom-0.jpg',
          type: 'image',
        },
        {
          type: 'block',
        },
      ],
      [
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          type: 'block',
        },
        {
          url: '/images/groom-1.jpg',
          type: 'image',
        },
        {
          url: '/images/bride-0.jpg',
          type: 'image',
        },
        {
          url: '/images/bride-groom-0.jpg',
          type: 'image',
        },
        {
          url: '/images/bride-groom-2.jpg',
          type: 'image',
        },
        {
          url: '/images/bride-groom-3.jpg',
          type: 'image',
        },
        {
          type: 'block',
        },
        {
          type: 'block',
        },
      ],
    ];
  }, []);

  return (
    <Box
      ref={sectionColRef}
      className='section-col'
      sx={{
        position: 'relative',
        height: '200vh',
        backgroundColor: '#fcfcfc !important',
      }}
    >

      <Box
        ref={columnsRef}
        className='columns'
        sx={{
          width: '100%',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          gap: '2.5vw',
          height: '100%',
          transform: 'rotate(-45deg)',
          alignItems: 'center',
          willChange: 'transform, opacity',
          opacity: 0,
          // filter: 'blur(2.5px)',

          '& .col-item': {
            backgroundColor: theme => theme.palette.primary.main,
            width: { xs: '40vw', lg: '25vw' },
            height: { xs: '40vw', lg: '25vw' },
          },

          '& .column-wrap': {
            willChange: 'transform',
          },
        }}
      >
        {media.map((m, i) => (
          <Box
            key={i}
            className='column-wrap'
            sx={{
              position: 'flex',
              flexDirection: 'column',
              pt: '5vh',
              px: 0,
              pb: '15vh',
              mt: i < 2 ? '20vh' : '50vh',
            }}
          >
            <Box
              className='column'
              sx={{
                position: 'relative',
              }}
            >
              {m.map((e, k) =>
                e.type === 'video' ? (
                  <Card
                    key={k}
                    className='col-item'
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      mx: 0,
                      mb: '2.5vw',
                    }}
                  >
                    <Box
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
                      <source src={e.url} type='video/mp4' />
                    </Box>
                  </Card>
                ) : e.type === 'image' ? (
                  <Card
                    key={k}
                    className='col-item'
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      mx: 0,
                      mb: '2.5vw',
                    }}
                  >
                    <Image priority src={e.url} alt='' fill objectFit='cover' />
                  </Card>
                ) : (
                  <Card
                    key={k}
                    className='col-item'
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      mx: 0,
                      mb: '2.5vw',
                      
                    }}
                  ></Card>
                )
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
