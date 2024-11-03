import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Button from '@mui/material/Button';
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
  const introRef = useRef(null);
  const h1ElementRef = useRef(null);
  const h2ElementRef = useRef(null);
  const introWelcomeRef = useRef(null);
  const introDateRef = useRef(null);
  const introLocationRef = useRef(null);
  const websiteContentRef = useRef(null);
  const websiteContentFirstRef = useRef(null);
  const infoScrollRef = useRef(null);
  const calendarRef = useRef(null);
  const locationRef = useRef(null);
  const soundRef = useRef(null);

  const search = useSearchParams();
  const recipient = search.get('recipient');
  const _recipient = useMemo(() => {
    if (recipient) {
      return decodeURIComponent(recipient).toString().replace(/-_/g, ' ');
    }
    return 'Penerima';
  }, [recipient]);

  const introHeaders = [
    `<span>Yth.</span> ${_recipient}`,
    '<span>Tanggal &</span> waktu 🗓',
    '<span>Lokasi</span> acara 📍',
  ];

  const imagesHandlers = [
    '/images/img-2.jpg',
    '/images/img-3.jpg',
    '/images/img-4.jpg',
  ];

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
      let currentCycle = -1;
      let steps = 8;
      const pinnedHeight = window.innerHeight * steps;

      const updateHeaderText = () => {
        if (h1ElementRef.current) {
          h1ElementRef.current.innerHTML =
            introHeaders[Math.min(currentCycle, introHeaders.length - 1)];
        }
      };

      const updateImage = () => {
        if (handImageRef.current) {
          gsap.to(handImageRef.current, { opacity: 0, duration: 0.1 });
          setCurrentImage(
            imagesHandlers[Math.min(currentCycle, imagesHandlers.length - 1)]
          );
          gsap.to(handImageRef.current, { opacity: 1, duration: 1 });
        }
      };

      ScrollTrigger.create({
        trigger: stickyRef.current,
        start: 'top top',
        end: `+=${pinnedHeight}`,
        pin: true,
        pinSpacing: true,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          gsap.to(stickyRef.current, { opacity: 1, duration: 0.5 });

          const rotationProgress = Math.min((progress * steps) / 5, 1);
          const totalRotation = rotationProgress * 1800 - 90;
          const rotationInCycle = ((totalRotation + 90) % 360) - 90;

          const newCycle = Math.floor((totalRotation + 90) / 360);

          if (newCycle === 0) {
            gsap.to(introWelcomeRef.current.querySelectorAll('p'), {
              x: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.1,
            });
          } else {
            gsap.to(introWelcomeRef.current.querySelectorAll('p'), {
              x: 20,
              opacity: 0,
              duration: 0.5,
              stagger: 0.1,
            });
          }

          if (newCycle === 1) {
            gsap.to(introDateRef.current.querySelectorAll('p'), {
              x: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.1,
            });

            gsap.to(calendarRef.current, {
              opacity: 1,
              bottom: '30px',
              right: '30px',
              duration: 1,
              scale: 1,
            });
          } else {
            gsap.to(introDateRef.current.querySelectorAll('p'), {
              x: 20,
              opacity: 0,
              duration: 0.5,
              stagger: 0.1,
            });
          }

          if (newCycle === 2) {
            gsap.to(introLocationRef.current.querySelectorAll('p'), {
              x: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.1,
            });
            gsap.to(locationRef.current, {
              opacity: 1,
              bottom: '80px',
              right: '30px',
              duration: 1,
              scale: 1,
            });
          } else {
            gsap.to(introLocationRef.current.querySelectorAll('p'), {
              x: 20,
              opacity: 0,
              duration: 0.5,
              stagger: 0.1,
            });
          }

          if (progress <= 3 / steps) {
            gsap.set(handContainerRef.current, { rotationZ: rotationInCycle });
            gsap.set(handImageRef.current, { rotationZ: -rotationInCycle });

            if (totalRotation >= 20 && infoScrollRef.current)
              infoScrollRef.current.innerHTML = 'Keep scrolling';

            if (
              newCycle !== currentCycle &&
              newCycle >= 0 &&
              newCycle < introHeaders.length
            ) {
              currentCycle = newCycle;
              updateHeaderText();
              updateImage();
            }
          } else {
            gsap.set(handContainerRef.current, { rotationZ: -90 });
            gsap.set(handImageRef.current, { rotationZ: 90 });
          }

          if (progress <= 4 / steps) {
            const animationProgress = Math.max(
              0,
              (progress - 3 / steps) / (1 / steps)
            );
            const newHeight = gsap.utils.interpolate(
              50,
              100,
              animationProgress
            );
            const newOpacity = gsap.utils.interpolate(1, 0, animationProgress);
            gsap.set(handRef.current, { height: `${newHeight}%` });
            gsap.set(introRef.current, { opacity: 1 });
            gsap.set(h1ElementRef.current, { opacity: newOpacity });
            gsap.set(h1ElementRef.current.querySelector('span'), {
              opacity: newOpacity,
            });

            const _opacityProgress = Math.max(
              0,
              (progress - 3 / steps) / (1 / steps)
            );
            const _newOpacity = gsap.utils.interpolate(1, 0, _opacityProgress);

            gsap.set(handImageRef.current, { opacity: _newOpacity });
          } else {
            gsap.set(introRef.current, { opacity: 0 });
          }

          if (progress <= 5 / steps) {
            const scaleProgress = Math.max(
              0,
              (progress - 4 / steps) / (1 / steps)
            );
            const opacityProgress = Math.min(
              (progress - 4 / steps) / (1 / steps),
              1
            );
            const newScale = gsap.utils.interpolate(1, 20, scaleProgress);
            const newOpacity = gsap.utils.interpolate(1, 0, opacityProgress);

            gsap.set(handRef.current, { scale: newScale });
            gsap.set(h2ElementRef.current, { opacity: newOpacity });
            gsap.set(infoScrollRef.current, { opacity: newOpacity });
          }

          if (progress <= 5.5 / steps) {
            const opacityProgress = Math.min(
              (progress - 5 / steps) / (0.5 / steps),
              1
            );
            const newOpacity = gsap.utils.interpolate(1, 0, opacityProgress);
            gsap.set(handRef.current, { opacity: newOpacity });
          }

          if (progress >= 5.5 / steps && progress < 7 / steps) {
            const revealProgress = Math.max(
              0,
              (progress - 5.5 / steps) / (1 / steps)
            );
            const newOpacity = gsap.utils.interpolate(0, 1, revealProgress);
            gsap.set(websiteContentRef.current, { opacity: newOpacity });

            const newHeight = gsap.utils.interpolate(0, 80, revealProgress);

            gsap.set(websiteContentFirstRef.current.querySelectorAll('span'), {
              height: newHeight,
            });

            const newScale = gsap.utils.interpolate(0, 0.5, revealProgress);

            gsap.set(websiteContentFirstRef.current.querySelector('.spinner'), {
              scale: newScale,
            });

            gsap.set(
              websiteContentFirstRef.current.querySelectorAll(
                '.spinner .spinner-inner'
              ),
              {
                rotateZ: revealProgress * 360,
                stagger: 0.5,
              }
            );

            gsap.to(soundRef.current, {
              opacity: 1,
              bottom: '130px',
              right: '30px',
              duration: 1,
              scale: 1,
            });
          }

          if (progress >= 7 / steps) {
            const animationProgress = Math.max(
              0,
              (progress - 7 / steps) / (1 / steps)
            );

            const newHeight = gsap.utils.interpolate(100, 0, animationProgress);

            gsap.set(
              websiteContentRef.current.querySelector('.video-content'),
              { height: `${newHeight}vh` }
            );
          }

          updateHeaderText();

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
        sx={{ backgroundColor: '#000', overflow: 'hidden' }}
      >
        <Box
          ref={stickyRef}
          sx={{
            position: 'sticky',
            height: '100vh',
            opacity: 0,
            overflow: 'hidden',
          }}
        >
          <Box
            component='h2'
            className='centralwell'
            ref={h2ElementRef}
            sx={{
              position: 'absolute',
              top: '30%',
              left: 0,
              right: 0,
              textAlign: 'center',
              px: 2,
              // transform: 'translateX(20px)',
              fontSize: { xs: '50px', lg: '100px' },
              opacity: 0,
            }}
          >
            Undangan Pernikahan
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
            ref={introRef}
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
              ref={h1ElementRef}
              component='h1'
              sx={{
                fontSize: { xs: '18px', md: '20px', lg: '30px' },
                fontWeight: 500,
                letterSpacing: '-0.01em',
                '& > span': { color: '#666' },
              }}
            >
              <span>Yth.</span> {_recipient}
            </Box>

            <Box
              sx={{
                maxWidth: '80%',
                position: 'absolute',
                willChange: 'transform',
              }}
              className='intro-copy'
              ref={introWelcomeRef}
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
                di tempat.
              </Box>
            </Box>

            <Box
              sx={{
                maxWidth: '80%',
                position: 'absolute',
                willChange: 'transform',
              }}
              className='intro-copy'
              ref={introDateRef}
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
                  color: '#444',
                }}
              >
                {countDown}
              </Box>
            </Box>

            <Box
              sx={{
                maxWidth: '80%',
                position: 'absolute',
                willChange: 'transform',
              }}
              className='intro-copy'
              ref={introLocationRef}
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
            ref={infoScrollRef}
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
            ref={websiteContentRef}
            className='website-content'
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
              <source src='/videos/bg-video-low.mp4' type='video/mp4' />
              {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
            </Box>

            <Box
              ref={websiteContentFirstRef}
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
