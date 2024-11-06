import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import Image from 'next/image';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PlaceIcon from '@mui/icons-material/Place';
import { BottomSheet } from 'react-spring-bottom-sheet';
import Close from '@mui/icons-material/Close';
import DirectionsIcon from '@mui/icons-material/Directions';
import MapIcon from '@mui/icons-material/Map';
import { useSearchParams } from 'next/navigation';
import Divider from '@mui/material/Divider';

export default function ClockSection() {
  gsap.registerPlugin(ScrollTrigger);
  const [bottomSheet, setBottomSheet] = useState(null);
  const [countDown, setCountDown] = useState('');
  const [isMuted, setIsMuted] = useState(true);
  const [currentImage, setCurrentImage] = useState('/images/img-0.jpg');
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const handContainerRef = useRef(null);
  const handRef = useRef(null);
  const handImageRef = useRef(null);
  const calendarRef = useRef(null);
  const locationRef = useRef(null);
  const soundRef = useRef(null);

 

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
      let steps = 8;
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
          const rotationProgress = Math.min((progress * steps) / 5, 1);
          const totalRotation = rotationProgress * 1800 - 90;
          const rotationInCycle = ((totalRotation + 90) % 360) - 90;

          const newCycle = Math.floor((totalRotation + 90) / 360);

          if (newCycle === 0) {
            gsap.to(
              stickyRef.current
                .querySelector('.intro-copy')
                .querySelectorAll('p'),
              {
                x: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
              }
            );

         
          } else {
            gsap.to(
              stickyRef.current
                .querySelector('.intro-copy')
                .querySelectorAll('p'),
              {
                x: 20,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
              }
            );
          }

          // if (newCycle === 1) {
          //   gsap.to(introDateRef.current.querySelectorAll('p'), {
          //     x: 0,
          //     opacity: 1,
          //     duration: 0.5,
          //     stagger: 0.1,
          //   });

          //   gsap.to(calendarRef.current, {
          //     opacity: 1,
          //     bottom: '30px',
          //     right: '30px',
          //     duration: 1,
          //     scale: 1,
          //   });
          // } else {
          //   gsap.to(introDateRef.current.querySelectorAll('p'), {
          //     x: 20,
          //     opacity: 0,
          //     duration: 0.5,
          //     stagger: 0.1,
          //   });
          // }

          // if (newCycle === 2) {
          //   gsap.to(introLocationRef.current.querySelectorAll('p'), {
          //     x: 0,
          //     opacity: 1,
          //     duration: 0.5,
          //     stagger: 0.1,
          //   });
          //   gsap.to(locationRef.current, {
          //     opacity: 1,
          //     bottom: '80px',
          //     right: '30px',
          //     duration: 1,
          //     scale: 1,
          //   });
          // } else {
          //   gsap.to(introLocationRef.current.querySelectorAll('p'), {
          //     x: 20,
          //     opacity: 0,
          //     duration: 0.5,
          //     stagger: 0.1,
          //   });
          // }

          if (progress >= 1 / steps) {
            gsap.set(handContainerRef.current, {
              rotationZ: 270,
            });
            gsap.to(handImageRef.current, { opacity: 0, duration: 0.3 });
            gsap.set(handImageRef.current, { rotationZ: -270 });
            stickyRef.current.querySelector('.info-scroll').innerHTML =
              'Keep scrolling';

            gsap.to(stickyRef.current.querySelector('.greetings'), {
              opacity: 0,
              duration: 0.3,
            });
          } else {
            gsap.set(handContainerRef.current, {
              rotationZ: rotationInCycle,
            });
            gsap.to(handImageRef.current, { opacity: 1, duration: 0.3 });
            gsap.set(handImageRef.current, { rotationZ: -rotationInCycle });

            gsap.to(stickyRef.current.querySelector('.greetings'), {
              opacity: 1,
              duration: 0.3,
            });
          }

          if (progress >= 1 / steps && progress < 2 / steps) {
            const aProgress = (progress - 1 / steps) / (1 / steps);
            const newHeight = gsap.utils.interpolate(50, 100, aProgress);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            const _newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.heading'), {
              opacity: newOpacity,
            });
            gsap.set(handRef.current, { height: `${newHeight}%` });
            gsap.set(stickyRef.current.querySelector('.intro-title'), {
              opacity: _newOpacity,
            });
          }

          if (progress >= 2 / steps && progress < 3 / steps) {
            const aProgress = (progress - 2 / steps) / (1 / steps);
            const newScale = gsap.utils.interpolate(1, 20, aProgress);
            const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(handRef.current, { scale: newScale });
            gsap.set(stickyRef.current.querySelector('.heading'), {
              opacity: newOpacity,
            });
            gsap.set(stickyRef.current.querySelector('.info-scroll'), {
              opacity: newOpacity,
            });
          }

          if (progress >= 3 / steps && progress < 4 / steps) {
            const aProgress = (progress - 3 / steps) / (1 / steps);
            const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(handRef.current, { opacity: newOpacity });
          }

          if (progress >= 4 / steps && progress < 7 / steps) {
            const aProgress = (progress - 4 / steps) / (3 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            gsap.set(stickyRef.current.querySelector('.content'), {
              opacity: newOpacity,
            });

            const newHeight = gsap.utils.interpolate(0, 100, aProgress);

            gsap.set(
              stickyRef.current
                .querySelector('.content')
                .querySelectorAll('span'),
              {
                height: newHeight,
              }
            );

            const newScale = gsap.utils.interpolate(0, 1, aProgress);

            gsap.set(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelector('.spinner'),
              {
                scale: newScale,
              }
            );

            gsap.set(
              stickyRef.current
                .querySelector('.content-spinner')
                .querySelectorAll('.spinner .spinner-inner'),
              {
                rotateZ: aProgress * 360,
                stagger: 0.5,
              }
            );

            gsap.to(locationRef.current, {
              opacity: 1,
              bottom: '130px',
              right: '30px',
              duration: 1,
              scale: 1,
            });

            gsap.to(calendarRef.current, {
              opacity: 1,
              bottom: '80px',
              right: '30px',
              duration: 1,
              scale: 1,
            });

            gsap.to(soundRef.current, {
              opacity: 1,
              bottom: '30px',
              right: '30px',
              duration: 1,
              scale: 1,
            });
          }

          if (progress >= 6 / steps) {
            const aProgress = Math.max(0, (progress - 6 / steps) / (2 / steps));

            const newHeight = gsap.utils.interpolate(100, 0, aProgress);

            gsap.set(
              stickyRef.current
                .querySelector('.content')
                .querySelector('.video-content'),
              { height: `${newHeight}vh` }
            );
          }

          // updateHeaderText();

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
            component='h1'
            className='centralwell greetings'
            sx={{
              position: 'absolute',
              top: '30%',
              left: 0,
              right: 0,
              textAlign: 'center',
              px: 2,
              // transform: 'translateX(20px)',
              fontSize: "40px",

              '& span': {
                color: '#666',
              },
            }}
          >
            Undangan Pernikahan
          </Box>

          <Box
            component='h2'
            className='centralwell heading'
            sx={{
              position: 'absolute',
              top: '30%',
              left: 0,
              right: 0,
              textAlign: 'center',
              px: 2,
              // transform: 'translateX(20px)',
              fontSize: "40px",
              opacity: 0,
            }}
          >
            Anda diundang
          </Box>

          <Box
            ref={handContainerRef}
            className='hand-container'
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotate(-90deg)',
              width: '800px',
              height: '800px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              transformOrigin: 'center center',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              zIndex: 2,
            }}
          >
            <Box
              ref={handRef}
              className='hand'
              sx={{
                position: 'absolute',
                width: '5.5%',
                // height: '52.75%',
                height: '50%',
                backgroundColor: 'rgb(238, 238, 238)',
                borderRadius: '1000px',
                // transform: 'translateY(-20px)',
                willChange: 'transform',
                overflow: 'hidden',
              }}
            >
              <Box
                ref={handImageRef}
                sx={{
                  position: 'relative',
                  width: '800px',
                  height: '800px',
                  transformOrigin: 'center center',
                  transform: 'translate(-45%, -45%)',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
              >
                <Image src={currentImage} alt='' fill objectFit='cover' />
              </Box>
            </Box>
          </Box>

          <Box
            className='intro'
            sx={{
              position: 'absolute',
              px: 2,
              top: 'calc(50% - 20px)',
              left: { xs: 0, md: '32.5%' },
              width: { xs: '100%', md: '22.5%' },
              willChange: 'transform',
            }}
          >
            <Box
              className='intro-title'
              component='h3'
              sx={{
                fontSize: "14px",
                fontWeight: 500,
                letterSpacing: '-0.01em',
                '& span': { color: '#666' },
              }}
            >
              Nasser <span>&</span> Nindy
            </Box>

            <Box
              sx={{
                maxWidth: '80%',
                position: 'absolute',
                "& p": {
                  willChange: 'transform, opacity',
                }
              }}
              className='intro-copy'
            >
              <Box
                component='p'
                sx={{
                  position: 'relative',
                  fontSize: '12px',
                  marginTop: '0.75rem',
                  transform: 'translateX(20px)',
                  lineHeight: '130%',
                  opacity: 0,
                }}
              >
                Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar.
              </Box>
              <Box
                component='p'
                sx={{
                  position: 'relative',
                  fontSize: '12px',
                  marginTop: '0.75rem',
                  transform: 'translateX(20px)',
                  lineHeight: '130%',
                  opacity: 0,
                  color: '#555',
                }}
              >
                Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah
                Khusus Ibukota Jakarta 12210.
              </Box>
              <Box
                component='p'
                sx={{
                  position: 'relative',
                  fontSize: '12px',
                  marginTop: '0.75rem',
                  transform: 'translateX(20px)',
                  lineHeight: '130%',
                  opacity: 0,
                }}
              >
                Sabtu, 7 Desember, 2024. 07:00 Pagi
              </Box>
              <Box
                component='p'
                sx={{
                  position: 'relative',
                  fontSize: { xs: '12px', lg: '14px' },
                  marginTop: '0.75rem',
                  transform: 'translateX(20px)',
                  lineHeight: '130%',
                  opacity: 0,
                  color: '#555',
                }}
              >
                {countDown}
              </Box>
            </Box>

            <Box
              sx={{
                maxWidth: '80%',
                position: 'absolute',
                "& p": {
                  willChange: 'transform, opacity',
                }
              }}
              className='intro-copy'
            >
              <Box
                component='p'
                sx={{
                  position: 'relative',
                  fontSize: { xs: '14px', lg: '16px' },
                  marginTop: '0.75rem',
                  transform: 'translateX(20px)',
                  lineHeight: '130%',
                  opacity: 0,
                  color: '#444',
                }}
              >
                Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar.
              </Box>
              <Box
                component='p'
                sx={{
                  position: 'relative',
                  fontSize: { xs: '14px', lg: '16px' },
                  marginTop: '0.75rem',
                  transform: 'translateX(20px)',
                  lineHeight: '130%',
                  opacity: 0,
                  color: '#444',
                }}
              >
                Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah
                Khusus Ibukota Jakarta 12210.
              </Box>
            </Box>
          </Box>

          <Box
            className='info-scroll'
            component='span'
            sx={{
              position: 'absolute',
              bottom: '100px',
              left: '50%',
              transform: 'translateX(-50%)',
              p: 2,
              animation: 'bounce 1s infinite alternate',
              color: '#666',
              // opacity: 0,
              fontSize: '12px',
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
            >
              <source src='/videos/bg-video-2.mp4' type='video/mp4' />
              {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
            </Box>

            <Box
              className='content-spinner'
              sx={{
                display: 'flex',
                flexDirection: 'column',
                // alignItems: 'center',
                justifyContent: 'center',
                width: '300px',
                height: '100%',
                position: 'relative',
                zIndex: 2,
                // transform: 'scale(0.5)',
                willChange: 'transform',
              }}
            >
              <Box
                component='h1'
                className='centralwell'
                sx={{
                  position: 'relative',
                  fontSize: { xs: '50px', lg: '100px' },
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
                  sx={{
                    display: 'block',
                    textAlign: 'left',
                    height: 0,
                    overflow: 'hidden',
                  }}
                >
                  Nasser
                </Box>

                <Box
                  component='span'
                  sx={{
                    display: 'block',
                    textAlign: 'center',
                    height: 0,
                    overflow: 'hidden',
                  }}
                >
                  &
                </Box>

                <Box
                  component='span'
                  sx={{
                    display: 'block',
                    textAlign: 'right',
                    height: 0,
                    overflow: 'hidden',
                  }}
                >
                  Nindy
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
          zIndex: 5,
          scale: 5,
          display: !Boolean(bottomSheet) ? 'block' : 'none',
        }}
      >
        <IconButton sx={{ color: '#fff' }} onClick={handlePlay}>
          {!isMuted ? <VolumeUpIcon /> : <VolumeOffIcon />}
        </IconButton>
      </Box>

      <Box
        ref={calendarRef}
        sx={{
          position: 'fixed',
          bottom: '50%',
          right: '50%',
          opacity: 0,
          zIndex: 5,
          scale: 5,
          display: !Boolean(bottomSheet) ? 'block' : 'none',
        }}
      >
        <IconButton
          sx={{ color: '#fff' }}
          onClick={() => setBottomSheet('DATE')}
        >
          <CalendarMonthIcon />
        </IconButton>
      </Box>

      <Box
        ref={locationRef}
        sx={{
          position: 'fixed',
          bottom: '50%',
          right: '50%',
          opacity: 0,
          zIndex: 5,
          scale: 5,
          display: !Boolean(bottomSheet) ? 'block' : 'none',
        }}
      >
        <IconButton
          sx={{ color: '#fff' }}
          onClick={() => setBottomSheet('CALENDAR')}
        >
          <PlaceIcon />
        </IconButton>
      </Box>

      <BottomSheet
        scrollLocking
        open={!!Boolean(bottomSheet)}
        onDismiss={() => setBottomSheet('')}
      >
        <IconButton
          onClick={() => setBottomSheet('')}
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
          {bottomSheet === 'DATE' ? (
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
          ) : bottomSheet === 'CALENDAR' ? (
            <Box>
              <Box component='p' sx={{ mb: 2 }}>
                Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar.
              </Box>
              <Box component='p' sx={{ fontSize: '12px' }}>
                Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah
                Khusus Ibukota Jakarta 12210.
              </Box>
              <Box
                sx={{
                  justifyContent: 'flex-end',
                  display: 'flex',
                  alignItems: 'center',
                }}
                role='button'
                onClick={() => {
                  // open google map in new tab
                  window.open(
                    'https://www.google.com/maps/search/?api=1&query=Restaurant+Kampung+Kecil+Senayan,+Jl.+Tentara+Pelajar,+Grogol+Utara,+Kec.+Kby.+Lama,+Kota+Jakarta+Selatan,+Daerah+Khusus+Ibukota+Jakarta+12210',
                    '_blank'
                  );
                }}
              >
                <IconButton>
                  <MapIcon />
                </IconButton>
                <Box component='p' sx={{ fontSize: '12px' }}>
                  Petunjuk
                </Box>
                <IconButton sx={{ color: (theme) => theme.palette.error.main }}>
                  <DirectionsIcon sx={{ width: '35px', height: '35px' }} />
                </IconButton>
              </Box>
            </Box>
          ) : null}
        </Box>
      </BottomSheet>
    </>
  );
}
