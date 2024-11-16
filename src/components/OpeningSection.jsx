import Box from '@mui/material/Box';
import { useMemo, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';

export default function OpeningSection() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);

  const search = useSearchParams();
  const recipient = search.get('recipient');
  const _recipient = useMemo(() => {
    if (recipient) {
      return decodeURIComponent(recipient).toString().replace(/-_/g, ' ');
    }
    return 'Penerima';
  }, [recipient]);

  useGSAP(
    () => {
      let steps = 2;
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

          if (progress >= 0 / steps && progress < 1 / steps) {
            const aProgress = (progress - 0 / steps) / (1 / steps);
            const newHeight = gsap.utils.interpolate(0, 10, aProgress);
            const newWidth = gsap.utils.interpolate(50, 100, aProgress);
            const _newOpacity = gsap.utils.interpolate(1, 0, aProgress);

            gsap.set(stickyRef.current.querySelector('.bar'), {
              height: `${newHeight}%`,
              width: `${newWidth}%`,
              opacity: gsap.utils.interpolate(0.3, 1, aProgress),
            });

            gsap.set(stickyRef.current.querySelector('.border'), {
              opacity: _newOpacity,
            });

            gsap.set(
              stickyRef.current
                .querySelector('.greetings')
                .querySelectorAll('p'),
              {
                opacity: _newOpacity,
                stagger: 0.3,
              }
            );

            gsap.set(
              stickyRef.current
                .querySelector('.greetings')
                .querySelectorAll('h1'),
              {
                opacity: _newOpacity,
              }
            );

            gsap.set(stickyRef.current.querySelector('.intro-copy'), {
              opacity: gsap.utils.interpolate(0, 1, aProgress),
              scale: gsap.utils.interpolate(1, 1.2, aProgress),
            });
          }

          if (progress >= 1 / steps) {
            stickyRef.current.querySelector('.info-scroll').innerHTML =
              'Keep scrolling';

            const aProgress = (progress - 1 / steps) / (1 / steps);
            const newScale = gsap.utils.interpolate(1, 20, aProgress);
            // const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.bar'), {
              scale: newScale,
            });

            // gsap.set(stickyRef.current.querySelector('.heading'), {
            //   opacity: newOpacity,
            // });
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
          position: 'sticky',
          height: '100vh',
          overflow: 'hidden',
          backgroundColor: '#000',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            height: '100vh',
          }}
        >
          <Box
            className='heading'
            sx={{
              position: 'absolute',
              top: '50px',
              textAlign: 'center',
              zIndex: 2,
            }}
          >
            <Box
              component='p'
              className='reemkufi'
              sx={{
                fontSize: '24px',
                mb: 2,
                color: '#555',
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيْمِ
            </Box>

            <Box
              component='p'
              className='reemkufi'
              sx={{
                fontSize: '20px',
                color: '#555',
              }}
            >
              ٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللَّٰهِ وَبَرَكَاتُهُ
            </Box>
          </Box>

          <Image
            className='border'
            style={{ filter: 'invert(1)', marginBottom: '15px' }}
            src='/images/border-1.png'
            width={200}
            height={30}
          />

          <Box className='greetings' sx={{ textAlign: 'center', px: 2 }}>
            <Box
              component='h1'
              className='corinthia'
              sx={{
                fontSize: '56px',
                mb: 3,
              }}
            >
              Wedding Invitation
            </Box>

            <Box
              component='p'
              sx={{
                fontWeight: 500,
                '& span': { color: '#666' },
                fontSize: '24px',
              }}
            >
              Nindy <span>&</span> Nasser
            </Box>
          </Box>

          <Box
            className='bar'
            sx={{
              my: 3,
              backgroundColor: '#fcfcfc',
              width: '50%',
              height: '1px',
              willChange: 'transform',
              transform: 'scale(1)',
              opacity: 0.3,
              borderBottom: '1px solid #fcfcfc',
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              opacity: 0,
              transform: 'scale(1) translateY(80px)',
              willChange: 'opacity, transform',
              px: 2,
              '& p': {
                textAlign: 'center',
              },
            }}
            className='intro-copy'
          >
            <Box
              component='p'
              sx={{
                
                fontSize: '15px',
                color: '#000',
              }}
            >
              Yth.
            </Box>

            <Box
              component='p'
              sx={{
                
                fontSize: '20px',
                color: '#000',
              }}
            >
              {_recipient}
            </Box>

            <Box component='p' sx={{ color: '#000' }}>
              di tempat
            </Box>
          </Box>
        </Box>

        <Box
          className='info-scroll'
          component='span'
          sx={{
            position: 'absolute',
            bottom: '80px',
            width: '100%',
            textAlign: 'center',
            animation: 'bounce 1s infinite alternate',
            color: '#666',
          }}
        >
          Scroll
        </Box>
      </Box>
    </Box>
  );
}
