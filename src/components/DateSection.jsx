import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CloseIcon from '@mui/icons-material/Close';
import { BottomSheet } from 'react-spring-bottom-sheet';
import { Card, CircularProgress } from '@mui/material';

export default function DateSection() {
  const [isMounted, setIsMounted] = useState(false);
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

    return {
      months,
      days,
      hours,
      minutes,
      seconds,
    };

    // return `${months} bulan, ${days} hari, ${hours.toString()} jam, ${minutes.toString()} menit, ${seconds.toString()} detik`;
  };

  useEffect(() => {
    setIsMounted(true);
    const interval = setInterval(() => {
      setCountDown(calculateCountdown());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      let steps = 2;
      const pinnedHeight = window.innerHeight * steps;

      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top 15%',
        end: `+=${pinnedHeight}`,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          if (progress >= 0 / steps) {
            gsap.to(
              triggerRef.current
                .querySelector('.content')
                .querySelectorAll('span'),
              {
                height: 150,
                duration: 3,
              }
            );

            gsap.to(
              triggerRef.current
                .querySelector('.content-spinner')
                .querySelector('.spinner'),
              {
                scale: 1,
                duration: 3,
              }
            );

            gsap.to(
              triggerRef.current
                .querySelector('.content-spinner')
                .querySelector('.intro-copy'),
              {
                scale: 1,
                duration: 2,
                delay: 0.1,
              }
            );

            gsap.to(
              triggerRef.current
                .querySelector('.content-spinner')
                .querySelectorAll('.spinner .spinner-inner'),
              {
                rotateZ: 360,
                duration: 5,
                delay: 0.2,
              }
            );

            // gsap.to(soundRef.current, {
            //   opacity: 1,
            //   bottom: '30px',
            //   right: '30px',
            //   duration: 1,
            //   scale: 1,
            // });

            gsap.to(dateRef.current, {
              opacity: 1,
              pointerEvents: 'auto',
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
        id='date-section'
        ref={containerRef}
        className='section-container'
        sx={{ position: 'relative' }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            zIndex: 2,
            background:
              'linear-gradient(0deg, rgba(255,255,255,0), rgba(255,255,255,1))',
          }}
        />

        <Box
          ref={triggerRef}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            pt: '20vh',
          }}
        >
          <Box
            className='content'
            sx={{
              height: '100vh',
              px: 2,
              overflow: 'hidden',
              zIndex: 2,
              top: 0,
              left: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              className='content-spinner'
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                width: '320px',
                height: '100%',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <Box
                component='h1'
                className='corinthia'
                sx={{
                  position: 'relative',
                  fontSize: { xs: '80px', lg: '100px' },
                  letterSpacing: '-0.03em',
                }}
              >
                <Box
                  className='spinner'
                  sx={{
                    position: 'absolute',
                    width: '300px',
                    height: '300px',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%) scale(0)',
                    willChange: 'transform',
                  }}
                >
                  <Box
                    className='spinner-inner'
                    sx={{
                      position: 'absolute',
                      border: '2px solid #ddd',
                      opacity: 0.5,
                      borderRadius: '100%',
                      width: '100%',
                      height: '100%',
                      borderLeftWidth: 0,
                      borderTopWidth: 0,
                      transform: 'scale(0.8)',
                      willChange: 'transform',
                    }}
                  />

                  <Box
                    className='spinner-inner'
                    sx={{
                      position: 'absolute',
                      border: '2px solid #ddd',
                      opacity: 0.5,
                      borderRadius: '100%',
                      width: '100%',
                      height: '100%',
                      borderRightWidth: 0,
                      borderBottomWidth: 0,
                      willChange: 'transform',
                    }}
                  />
                </Box>
                <Box
                  component='span'
                  className='monsieur'
                  sx={{
                    display: 'block',
                    textAlign: 'left',
                    height: 0,
                    overflow: 'hidden',
                    willChange: 'height',
                  }}
                >
                  The
                </Box>
                <Box
                  component='span'
                  className='monsieur'
                  sx={{
                    display: 'block',
                    height: 0,
                    overflow: 'hidden',
                    textAlign: 'center',
                    willChange: 'height',
                  }}
                >
                  {' '}
                </Box>
                <Box
                  component='span'
                  className='monsieur'
                  sx={{
                    display: 'block',
                    textAlign: 'right',
                    height: 0,
                    overflow: 'hidden',
                    willChange: 'height',
                  }}
                >
                  Wedding
                </Box>
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  width: '100%',
                  transform: 'scale(0.65)',
                  willChange: 'transform',
                  '& p': {
                    textAlign: 'center',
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
                  }}
                >
                  {isMounted && (
                    <CountDown justifyContent='center' countDown={countDown} />
                  )}
                </Box>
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
          zIndex: 3,
          scale: 5,
          display: !Boolean(bottomSheet) ? 'block' : 'none',
          pointerEvents: 'none',
        }}
      >
        <IconButton sx={{ color: '#888' }} onClick={() => setBottomSheet(true)}>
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
          <CloseIcon />
        </IconButton>
        <Box
          sx={{
            backgroundColor: '#fcfcfc',
            color: '#000 !important',
            position: 'relative',
          }}
        >
          <Box sx={{ mb: 1, p: 2 }}>
            <Box component='p' sx={{ mb: 1 }}>
              Sabtu, 7 Desember, 2024.
            </Box>
            <Box component='p' sx={{ mb: 1 }}>
              07:00 Pagi - 11:00 Siang. WIB.
            </Box>
            {isMounted && (
              <CountDown justifyContent='flex-start' countDown={countDown} />
            )}
          </Box>

          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CircularProgress />
          </Box>

          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '300px',
              // mb: '-30px',
              overflow: 'hidden',
              '& .RBhz2': { display: 'none !important' },
            }}
          >
            <iframe
              src='https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=Asia%2FJakarta&mode=AGENDA&hl=id&src=bmFzc2VyLm1hcm9uaWVAZ21haWwuY29t&color=%237986CB'
              style={{
                border: 'none',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                overflow: 'hidden',
              }}
              width='100%'
              height='100%'
              frameborder='0'
              // scrolling='no'
              allowfullscreen=''
              loading='lazy'
              referrerpolicy='no-referrer-when-downgrade'
            ></iframe>
          </Box>
        </Box>
      </BottomSheet>
    </>
  );
}

function CountDown({ countDown, justifyContent }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        justifyContent,
      }}
    >
      <Card>
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            color: '#fcfcfc',
            p: 1,
            fontSize: '14px',
          }}
        >
          Bulan
        </Box>
        <Box sx={{ p: 1 }}>{countDown.months}</Box>
      </Card>

      <Card>
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            color: '#fcfcfc',
            p: 1,
            fontSize: '14px',
          }}
        >
          Hari
        </Box>
        <Box sx={{ p: 1 }}>{countDown.days}</Box>
      </Card>

      <Card>
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            color: '#fcfcfc',
            p: 1,
            fontSize: '14px',
          }}
        >
          Jam
        </Box>
        <Box sx={{ p: 1 }}>{countDown.hours}</Box>
      </Card>

      <Card>
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            color: '#fcfcfc',
            p: 1,
            fontSize: '14px',
          }}
        >
          Menit
        </Box>
        <Box sx={{ p: 1 }}>{countDown.minutes}</Box>
      </Card>

      <Card>
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            color: '#fcfcfc',
            p: 1,
            fontSize: '14px',
          }}
        >
          Detik
        </Box>
        <Box sx={{ p: 1 }}>{countDown.seconds}</Box>
      </Card>
    </Box>
  );
}
