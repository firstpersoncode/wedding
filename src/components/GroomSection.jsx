import Box from '@mui/material/Box';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function GroomSection() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);

  const showCaseOneRef = useRef(null);
  const showCaseTwoRef = useRef(null);
  const showCaseThreeRef = useRef(null);

  useGSAP(
    () => {
      let steps = 1;
      const pinnedHeight = window.innerHeight * steps;

      ScrollTrigger.create({
        trigger: stickyRef.current,
        start: 'top 35%',
        end: `+=${pinnedHeight}`,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          gsap.set(stickyRef.current.querySelector('.title-section'), {
            opacity: gsap.utils.interpolate(
              0,
              1,
              (progress - 0 / steps) / (0.5 / steps)
            ),
            y: gsap.utils.interpolate(
              -100,
              100,
              (progress - 0 / steps) / (0.5 / steps)
            ),
          });

          if (progress >= 0 / steps && progress < 0.5 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 0 / steps) / (0.5 / steps)
            );

            const newScale = gsap.utils.interpolate(0, 1, revealProgress);

            const newHeight = gsap.utils.interpolate(0, 200, revealProgress);

            gsap.set(showCaseOneRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight,
            });

            gsap.set(showCaseTwoRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight - 50,
              delay: 0.05,
            });

            gsap.set(showCaseThreeRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight - 100,
              delay: 0.1,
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
    <Box ref={containerRef} className='section-container'>
      <Box
        ref={stickyRef}
        sx={{
          position: 'relative',
          height: '100vh',
          overflow: 'hidden',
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
            background: 'linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,1))',
          }}
        />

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
            // opacity: 0.25,
            transform: 'scale(1.3)',
          }}
        >
          <source src='/videos/groom-0.mp4' type='video/mp4' />
          {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
        </Box>

        <Box
          className='title-section'
          sx={{
            p: 2,
            mt: 4,
            textAlign: 'center',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 2,
            willChange: 'opacity, transform',
            opacity: 0,
            transform: 'translateY(-100px)',
          }}
        >
          <Box component='h2' className='corinthia' sx={{ fontSize: '50px' }}>
            The Groom
          </Box>
        </Box>

        <Box
          ref={showCaseOneRef}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* <Card
            className='showcase-image'
            sx={{
              position: 'relative',
              width: '300px',
              height: '500px',

              overflow: 'hidden',

              transform: 'scale(0)',
              transformOrigin: 'center center',
              willChange: 'transform',
            }}
          >
            <Box
              component='img'
              src='/images/groom-1.jpg'
              alt=''
              sx={{ objectFit: 'cover', width: '100%', height: '100%' }}
            />
          </Card> */}

          <Box
            className='showcase-copy'
            sx={{
              position: 'absolute',
              width: '400px',
              bottom: '150px',
              left: 0,
              right: 0,
              mx: 'auto',
              height: 0,
              opacity: 0,
              overflow: 'hidden',
              textAlign: 'center',
              zIndex: 2,
            }}
          >
            <Box component='h3' sx={{ mb: 2 }}>
              Nasser Maronie, S.Si.
            </Box>
          </Box>
        </Box>

        <Box
          ref={showCaseTwoRef}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* <Card
            className='showcase-image'
            sx={{
              position: 'relative',
              width: '300px',
              height: '500px',

              overflow: 'hidden',

              transform: 'scale(0)',
              transformOrigin: 'center center',
              willChange: 'transform',
            }}
          >
            <Box
              component='img'
              src='/images/groom-0.jpg'
              alt=''
              sx={{ objectFit: 'cover', width: '100%', height: '100%' }}
            />
          </Card> */}

          <Box
            className='showcase-copy'
            sx={{
              position: 'absolute',
              width: '400px',
              bottom: '150px',
              left: 0,
              right: 0,
              mx: 'auto',
              height: 0,
              opacity: 0,
              overflow: 'hidden',
              textAlign: 'center',
              zIndex: 2,
            }}
          >
            <Box sx={{ fontSize: '14px' }} component='p'>
              Lahir pada tanggal 27 Maret 1992, di Makassar
            </Box>
          </Box>
        </Box>

        <Box
          ref={showCaseThreeRef}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            className='showcase-copy'
            sx={{
              position: 'absolute',
              width: '400px',
              bottom: '150px',
              left: 0,
              right: 0,
              opacity: 0,
              mx: 'auto',
              height: 0,
              overflow: 'hidden',
              textAlign: 'center',
              zIndex: 2,
            }}
          >
            <Box sx={{ fontSize: '14px' }} component='p'>
              Adalah putra kedua
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              dari pasangan Bpk. Jimmy Maronie, SH. MH.<br/>dan Ibu. Nurlenny Muin
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(0deg, rgba(0,0,0,1), rgba(0,0,0,0))',
          }}
        />
      </Box>
    </Box>
  );
}
