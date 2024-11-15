import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import { useSearchParams } from 'next/navigation';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CloseIcon from '@mui/icons-material/Close';
import { BottomSheet } from 'react-spring-bottom-sheet';

export default function ClockSection() {
  const [bottomSheet, setBottomSheet] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [countDown, setCountDown] = useState('');
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const soundRef = useRef(null);
  const dateRef = useRef(null);

  const search = useSearchParams();
  const recipient = search.get('recipient');
  const _recipient = useMemo(() => {
    if (recipient) {
      return decodeURIComponent(recipient).toString().replace(/-_/g, ' ');
    }
    return 'Penerima';
  }, [recipient]);

  const handlePlay = () => {
    setIsMuted((v) => {
      let currValue = !v;

      if (audioRef.current) {
        if (!currValue) {
          audioRef.current.play();
        } else {
          audioRef.current.pause();
        }
      }

      return currValue;
    });
  };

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
      let steps = 3;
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

            gsap.set(
              stickyRef.current
                .querySelector('.intro-copy')
                .querySelectorAll('p'),
              {
                opacity: _newOpacity,
                stagger: 0.3,
              }
            );
          }

          if (progress >= 1 / steps && progress < 2 / steps) {
            stickyRef.current.querySelector('.info-scroll').innerHTML =
              'Keep scrolling';

            const aProgress = (progress - 1 / steps) / (1 / steps);
            const newScale = gsap.utils.interpolate(1, 20, aProgress);
            const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.bar'), {
              scale: newScale,
            });

            gsap.set(stickyRef.current.querySelector('.heading'), {
              opacity: newOpacity,
            });
          }

          if (progress >= 2 / steps && progress < 2.5 / steps) {
            const aProgress = (progress - 2 / steps) / (0.5 / steps);
            const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.bar'), {
              opacity: newOpacity,
            });

            gsap.to(
              stickyRef.current
                .querySelector('.content')
                .querySelectorAll('span'),
              {
                height: 0,
                duration: 0.75,
              }
            );

            gsap.to(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelector('.spinner'),
              {
                scale: 0,
                duration: 0.75,
              }
            );

            gsap.to(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelector('.intro-copy'),
              {
                scale: 0,
                duration: 0.75,
              }
            );

            gsap.to(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelectorAll('.spinner .spinner-inner'),
              {
                rotateZ: 0,
                stagger: 0.5,
                duration: 0.75,
              }
            );
          }

          if (progress >= 2.5 / steps && progress < 3 / steps) {
            const aProgress = (progress - 2.5 / steps) / (0.5 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            gsap.set(stickyRef.current.querySelector('.content'), {
              opacity: newOpacity,
            });

            // const newHeight = gsap.utils.interpolate(0, 150, aProgress);

            // const newScale = gsap.utils.interpolate(0, 1, aProgress);

            gsap.to(
              stickyRef.current
                .querySelector('.content')
                .querySelectorAll('span'),
              {
                height: 150,
                duration: 1,
              }
            );

            gsap.to(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelector('.spinner'),
              {
                scale: 1,
                duration: 1,
              }
            );

            gsap.to(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelector('.intro-copy'),
              {
                scale: 1,
                duration: 1,
              }
            );

            gsap.to(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelectorAll('.spinner .spinner-inner'),
              {
                rotateZ: 360,
                stagger: 0.5,
                duration: 1,
              }
            );

            gsap.to(soundRef.current, {
              opacity: 1,
              bottom: '30px',
              right: '30px',
              duration: 1,
              scale: 1,
            });

            gsap.to(dateRef.current, {
              opacity: 1,
              bottom: '80px',
              right: '30px',
              duration: 1,
              scale: 1,
            });
          }

          // if (progress >= 3 / steps) {
          //   const aProgress = Math.max(0, (progress - 3 / steps) / (1 / steps));

          //   const newHeight = gsap.utils.interpolate(100, 0, aProgress);

          //   gsap.set(
          //     stickyRef.current
          //       .querySelector('.content')
          //       .querySelector('.video-content'),
          //     { height: `${newHeight}vh` }
          //   );
          // }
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
        sx={{ backgroundColor: '#000' }}
      >
        <Box
          ref={stickyRef}
          sx={{
            position: 'sticky',
            height: '100vh',
            // opacity: 0,
            // overflow: 'hidden',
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
              sx={{ position: 'absolute', top: '50px', textAlign: 'center' }}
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

            <Box className='greetings' sx={{ textAlign: 'center', px: 2 }}>
              <Box
                component='h1'
                className='corinthia'
                sx={{
                  fontSize: '50px',
                }}
              >
                Wedding Invitation
              </Box>

              <Box
                component='p'
                sx={{
                  fontWeight: 500,
                  '& span': { color: '#666' },
                  fontSize: '20px',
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
              }}
            />

            <Box
              sx={{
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
                  fontSize: '20px',
                  '& span': { color: '#888' },
                }}
              >
                <span>Yth.</span> {_recipient}
              </Box>

              <Box component='p' sx={{ color: '#888' }}>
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

          <Box
            className='content'
            sx={{
              position: 'absolute',
              opacity: 0,
              width: '100vw',
              height: '100vh',
              px: 2,
              overflow: 'hidden',
              zIndex: 2,
              willChange: 'transform',
              top: 0,
              left: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              className='video-content'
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
                opacity: 0.65,
                transform: 'scale(1.3)',
              }}
              // onPlay={() => {
              //   console.log('loadedd');
              // }}
            >
              <source src='/videos/bride-groom-0.mp4' type='video/mp4' />
              {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
            </Box>

            <Box
              className='content-spinner'
              sx={{
                display: 'flex',
                flexDirection: 'column',
                // alignItems: 'center',
                justifyContent: 'center',
                width: '320px',
                height: '100%',
                position: 'relative',
                zIndex: 2,
                // transform: 'scale(0.5)',
                willChange: 'transform',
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
                  }}
                >
                  Wedding
                </Box>
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  width: '100%',
                  transform: 'scale(0)',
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
                    lineHeight: '130%',
                    // color: '#888',
                  }}
                >
                  {countDown}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <audio ref={audioRef} id='audio' src='/audios/bg.mp3' loop />

      <Box
        ref={soundRef}
        sx={{
          position: 'fixed',
          bottom: '50%',
          right: '50%',
          opacity: 0,
          zIndex: 2,
          scale: 5,
        }}
      >
        <IconButton sx={{ color: '#fcfcfc' }} onClick={handlePlay}>
          {!isMuted ? <VolumeUpIcon /> : <VolumeOffIcon />}
        </IconButton>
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
        <IconButton
          sx={{ color: '#fcfcfc' }}
          onClick={() => setBottomSheet(true)}
        >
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
