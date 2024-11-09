import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { BottomSheet } from 'react-spring-bottom-sheet';
import Close from '@mui/icons-material/Close';

export default function DateSection() {
  const [bottomSheet, setBottomSheet] = useState(false);
  const [countDown, setCountDown] = useState('');
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const dateRef = useRef(null);

  const calculateCountdown = () => {
    const targetDate = new Date('2024-12-07T07:00:00'); // Set your target date here
    const now = new Date();
    const totalSeconds = Math.floor((targetDate - now) / 1000);

    const months = Math.floor(totalSeconds / (3600 * 24 * 30));
    const days = Math.floor((totalSeconds % (3600 * 24 * 30)) / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${months} bulan, ${days} hari, ${hours.toString()} jam, ${minutes.toString()} menit, ${seconds.toString()} detik`;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCountDown(calculateCountdown());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      let steps = 0.5;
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

          if (progress >= 0 / steps && progress < 0.25 / steps) {
            const aProgress = (progress - 0 / steps) / (0.25 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            const newX = gsap.utils.interpolate(-20, 0, aProgress);

            gsap.set(
              stickyRef.current
                .querySelector('.intro-copy')
                .querySelectorAll('.date'),
              {
                x: newX,
                opacity: newOpacity,
                stagger: 0.1,
              }
            );
          }

          if (progress >= 0.25 / steps) {
            stickyRef.current.querySelector('.info-scroll').innerHTML =
              'Keep scrolling';

            // const aProgress = (progress - 1 / steps) / (1 / steps);
            // const newOpacity = gsap.utils.interpolate(1, 0.5, aProgress);

            // const newX = gsap.utils.interpolate(0, 20, aProgress);

            // gsap.set(
            //   stickyRef.current
            //     .querySelector('.intro-copy')
            //     .querySelectorAll('.date'),
            //   {
            //     x: newX,
            //     opacity: newOpacity,
            //     stagger: 0.1,
            //   }
            // );

            gsap.to(dateRef.current, {
              opacity: 1,
              bottom: '80px',
              right: '30px',
              duration: 1,
              scale: 1,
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
    <>
      <Box ref={containerRef} className='section-container'>
        <Box
          ref={stickyRef}
          sx={{
            position: 'sticky',
            height: '100vh',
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
              component='h3'
              sx={{
                textAlign: 'center',
                p: 2,
                mt: 4,
                fontSize: '50px',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
              }}
              className='corinthia'
            >
              Waktu
            </Box>

            <Box
              className='intro'
              sx={{
                px: 2,
                willChange: 'transform',
              }}
            >
              <Box
                sx={{
                  '& p': {
                    textAlign: 'center',
                    willChange: 'transform, opacity',
                  },
                }}
                className='intro-copy'
              >
                <Box
                  component='p'
                  className='date'
                  sx={{
                    position: 'relative',
                    marginTop: '0.75rem',
                    transform: 'translateX(20px)',
                    lineHeight: '130%',
                    opacity: 0,
                    fontSize: '20px',
                  }}
                >
                  Sabtu, 7 Desember, 2024. 07:00 Pagi
                </Box>
                <Box
                  component='p'
                  className='date'
                  sx={{
                    position: 'relative',
                    marginTop: '0.75rem',
                    transform: 'translateX(20px)',
                    lineHeight: '130%',
                    opacity: 0,
                    color: '#888',
                  }}
                >
                  {countDown}
                </Box>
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

      <Box
        ref={dateRef}
        sx={{
          position: 'fixed',
          bottom: '50%',
          right: '50%',
          opacity: 0,
          zIndex: 2,
          scale: 5,
          display: !Boolean(bottomSheet) ? 'block' : 'none',
        }}
      >
        <IconButton sx={{ color: '#fff' }} onClick={() => setBottomSheet(true)}>
          <CalendarMonthIcon />
        </IconButton>
      </Box>

      <BottomSheet
        scrollLocking
        open={bottomSheet}
        onDismiss={() => setBottomSheet(false)}
      >
        <IconButton
          onClick={() => setBottomSheet(false)}
          sx={{ position: 'absolute', top: 0, right: 0, opacity: 0.5 }}
        >
          <Close />
        </IconButton>
        <Box
          sx={{
            backgroundColor: '#fff',
            color: '#000 !important',
            // minHeight: '300px',
            p: 2,
            pb: 4,
          }}
        >
          <Box>
            <Box component='p'>Sabtu,</Box>
            <Box component='p'>7 Desember, 2024.</Box>
            <Box component='p' sx={{ mb: 2 }}>
              07:00 Pagi
            </Box>
            <Box component='p' sx={{ fontSize: '12px' }}>
              {countDown}
            </Box>
          </Box>
        </Box>
      </BottomSheet>
    </>
  );
}
