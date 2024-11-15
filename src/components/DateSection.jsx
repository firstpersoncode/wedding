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
  const triggerRef = useRef(null);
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
        trigger: triggerRef.current,
        start: 'top top',
        end: `+=${pinnedHeight}`,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          if (progress >= 0.25 / steps) {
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
      <Box
        ref={containerRef}
        className='section-container'
        sx={{ height: '100vh', position: 'relative' }}
      >
        <Box
          ref={triggerRef}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            height: '100vh',
          }}
        >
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
                },
              }}
              className='intro-copy'
            >
              <Box
                component='p'
                className="corinthia date"
                sx={{
                  position: 'relative',
                  fontSize: "30px"
                }}
              >
                Dilaksanakan pada:
              </Box>
              <Box
                component='p'
                className='date'
                sx={{
                  position: 'relative',
                  marginTop: '0.75rem',
                  lineHeight: '130%',
                  fontSize: '20px',
                }}
              >
                Sabtu, 7 Desember, 2024
              </Box>
              <Box
                component='p'
                className='date'
                sx={{
                  position: 'relative',
                  marginTop: '0.75rem',
                  lineHeight: '130%',
                  fontSize: '20px',
                }}
              >
                07:00 - 11:00 WIB
              </Box>
              <Box
                component='p'
                className='date'
                sx={{
                  position: 'relative',
                  marginTop: '0.75rem',
                  lineHeight: '130%',
                  color: '#888',
                }}
              >
                {countDown}
              </Box>
            </Box>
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
        <IconButton sx={{ color: '#fcfcfc' }} onClick={() => setBottomSheet(true)}>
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
            backgroundColor: '#fcfcfc',
            color: '#0d0d0d !important',
            // minHeight: '300px',
            p: 2,
            pb: 4,
          }}
        >
          <Box>
            <Box component='p'>Sabtu,</Box>
            <Box component='p'>7 Desember, 2024.</Box>
            <Box component='p' sx={{ mb: 2 }}>
              07:00 - 11:00 WIB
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
