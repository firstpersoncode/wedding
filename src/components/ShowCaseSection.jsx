import Box from '@mui/material/Box';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import { Card } from '@mui/material';

export default function ShowCaseSection() {
  gsap.registerPlugin(ScrollTrigger);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);

  const showCaseOneRef = useRef(null);
  const showCaseTwoRef = useRef(null);
  const showCaseThreeRef = useRef(null);
  const showCaseFourRef = useRef(null);
  const showCaseFiveRef = useRef(null);

  useGSAP(
    () => {
      let steps = 10;
      const pinnedHeight = window.innerHeight * steps;

      ScrollTrigger.create({
        trigger: stickyRef.current,
        start: 'top top',
        end: `+=${pinnedHeight}`,
        pin: true,
        pinSpacing: true,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          if (progress >= 0 / steps && progress < 2 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 0 / steps) / (2 / steps)
            );

            const newScale = gsap.utils.interpolate(0, 1, revealProgress);

            gsap.set(showCaseOneRef.current.querySelector('.showcase-image'), {
              opacity: newScale,
              scale: newScale,
            });

            const newHeight = gsap.utils.interpolate(0, 100, revealProgress);

            gsap.set(showCaseOneRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight,
            });
          } else {
            gsap.to(showCaseOneRef.current.querySelector('.showcase-image'), {
              opacity: 0,
              duration: 0.3,
            });

            gsap.to(showCaseOneRef.current.querySelector('.showcase-copy'), {
              opacity: 0,
              duration: 0.3,
            });
          }

          if (progress >= 2 / steps && progress < 4 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 2 / steps) / (2 / steps)
            );

            const newScale = gsap.utils.interpolate(0, 1, revealProgress);

            gsap.set(showCaseTwoRef.current.querySelector('.showcase-image'), {
              opacity: newScale,
              scale: newScale,
            });

            const newHeight = gsap.utils.interpolate(0, 100, revealProgress);

            gsap.set(showCaseTwoRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight,
            });
          } else {
            gsap.to(showCaseTwoRef.current.querySelector('.showcase-image'), {
              opacity: 0,
              duration: 0.3,
            });

            gsap.to(showCaseTwoRef.current.querySelector('.showcase-copy'), {
              opacity: 0,
              duration: 0.3,
            });
          }

          if (progress >= 4 / steps && progress < 6 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 4 / steps) / (2 / steps)
            );

            const newScale = gsap.utils.interpolate(0, 1, revealProgress);
            const newOpacity = gsap.utils.interpolate(0, 1, revealProgress);

            gsap.set(
              showCaseThreeRef.current.querySelector('.showcase-image-0'),
              {
                scale: newScale,
                opacity: newOpacity,
              }
            );

            gsap.set(
              showCaseThreeRef.current.querySelector('.showcase-image-1'),
              {
                scale: newScale,
                opacity: newOpacity,
              }
            );

            const newHeight = gsap.utils.interpolate(0, 100, revealProgress);

            gsap.set(showCaseThreeRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight,
            });
          } else {
            gsap.to(
              showCaseThreeRef.current.querySelector('.showcase-image-0'),
              {
                opacity: 0,
                duration: 0.3,
              }
            );

            gsap.to(
              showCaseThreeRef.current.querySelector('.showcase-image-1'),
              {
                opacity: 0,
                duration: 0.3,
              }
            );

            gsap.to(showCaseThreeRef.current.querySelector('.showcase-copy'), {
              opacity: 0,
              duration: 0.3,
            });
          }

          if (progress >= 6 / steps && progress < 8 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 6 / steps) / (2 / steps)
            );

            const newScale = gsap.utils.interpolate(0, 1, revealProgress);

            gsap.set(showCaseFourRef.current.querySelector('.showcase-image'), {
              opacity: newScale,
              scale: newScale,
            });

            const newHeight = gsap.utils.interpolate(0, 100, revealProgress);

            gsap.set(showCaseFourRef.current.querySelector('.showcase-copy'), {
              opacity: newScale,
              height: newHeight,
            });
          } else {
            gsap.to(showCaseFourRef.current.querySelector('.showcase-copy'), {
              opacity: 0,
              duration: 0.3,
            });
          }

          if (progress >= 8 / steps && progress < 8.5 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 8 / steps) / (0.5 / steps)
            );

            const newOpacity = gsap.utils.interpolate(1, 0, revealProgress);
            const newScale = gsap.utils.interpolate(1, 5, revealProgress);

            gsap.set(showCaseFourRef.current.querySelector('.showcase-image'), {
              scale: newScale,
            });

            gsap.set(
              showCaseFourRef.current.querySelector('.showcase-image .img'),
              {
                opacity: newOpacity * 2,
              }
            );

            gsap.to(containerRef.current, {
              backgroundColor: '#0a0a0a',
              duration: 0.3,
            });
          }

          if (progress >= 8.5 / steps && progress < 9 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 8.5 / steps) / (0.5 / steps)
            );

            const newScale = gsap.utils.interpolate(3, 5, revealProgress);

            const _newOpacity = gsap.utils.interpolate(1, 0, revealProgress);

            gsap.set(showCaseFourRef.current.querySelector('.showcase-image'), {
              scale: newScale,
              opacity: _newOpacity,
            });

            gsap.to(containerRef.current, {
              backgroundColor: '#fff',
              duration: 0.3,
            });
          }

          if (progress >= 9 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 9 / steps) / (1 / steps)
            );

            const newOpacity = gsap.utils.interpolate(0, 1, revealProgress);

            gsap.set(showCaseFiveRef.current, {
              opacity: newOpacity,
            });

            gsap.set(showCaseFiveRef.current.querySelectorAll('p'), {
              opacity: newOpacity,
              stagger: 0.3,
            });
          } else {
            gsap.to(showCaseFiveRef.current, {
              opacity: 0,
              duration: 0.3,
            });
          }

          return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
          };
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
          position: 'sticky',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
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
          <Card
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
            <Image src='/images/img-1.jpg' alt='' fill objectFit='cover' />
          </Card>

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
            }}
          >
            <Box component='h3' sx={{ mb: 2 }}>
              Nasser Maronie Bin Jimmy Maronie
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              Adalah putra kedua
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              dari pasangan Bpk. Jimmy Maronie dan Ibu. Nurlenny Muin
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              Lahir pada tanggal 27 Maret 1992, di Makassar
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
          <Card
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
            <Image src='/images/img-5.jpg' alt='' fill objectFit='cover' />
          </Card>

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
            }}
          >
            <Box component='h3' sx={{ mb: 2 }}>
              Anindya Salsabila Binti Sugiyanto
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              Adalah putri kedua
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              dari pasangan Bpk. Sugiyanto dan Ibu. Elly Nurlaili
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              Lahir pada tanggal 23 February 1999, di Jakarta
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
          <Card
            className='showcase-image-0'
            sx={{
              position: 'relative',
              width: '200px',
              height: '500px',
              overflow: 'hidden',
              willChange: 'transform',
              transform: 'scale(0)',
            }}
          >
            <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
          </Card>

          <Card
            className='showcase-image-1'
            sx={{
              position: 'relative',
              width: '200px',
              height: '500px',
              overflow: 'hidden',
              willChange: 'transform',
              transform: 'scale(0)',
            }}
          >
            <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
          </Card>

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
            }}
          >
            <Box sx={{ fontSize: '14px' }} component='p'>
              Keduanya adalah pasangan yang saling mencintai
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              dan saling mendukung
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              Mereka selalu bersama dalam suka dan duka
            </Box>
          </Box>
        </Box>

        <Box
          ref={showCaseFourRef}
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
            className='showcase-image'
            sx={{
              position: 'relative',
              width: { xs: '80vw', lg: '50vw' },
              height: { xs: '80vw', lg: '50vw' },

              overflow: 'hidden',
              borderRadius: '100%',

              transform: 'scale(0)',
              transformOrigin: 'center center',
              willChange: 'transform',
              backgroundColor: '#fff',
            }}
          >
            <Image
              className='img'
              src='/images/img-3.jpg'
              alt=''
              fill
              objectFit='cover'
            />
          </Box>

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
            }}
          >
            <Box sx={{ fontSize: '14px' }} component='p'>
              Mereka akan menempuh hidup baru
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              dalam ikatan pernikahan
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              Yang Insya Allah akan dilaksanakan
            </Box>
            <Box sx={{ fontSize: '14px' }} component='p'>
              pada tanggal 7 Desember 2024.
            </Box>
          </Box>
        </Box>

        <Box
          ref={showCaseFiveRef}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#fff',
            flexDirection: 'column',
            opacity: 0,

            '& p': {
              opacity: 0,
              willChange: 'opacity',
            },
          }}
        >
          <Box
            component='p'
            sx={{
              fontSize: '14px',
              fontWeight: 300,
              color: '#000',
              textAlign: 'center',
            }}
          >
            Kehadiran Anda
          </Box>
          <Box
            component='p'
            sx={{
              fontSize: '14px',
              fontWeight: 300,
              color: '#000',
              textAlign: 'center',
            }}
          >
            Adalah suatu kehormatan bagi kami
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
