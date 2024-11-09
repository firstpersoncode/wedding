import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import { useSearchParams } from 'next/navigation';
import { Divider } from '@mui/material';

export default function ClockSection() {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const soundRef = useRef(null);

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

          if (progress >= 0 / steps && progress < 1 / steps) {
            const aProgress = (progress - 0 / steps) / (1 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            gsap.set(
              stickyRef.current
                .querySelector('.greetings')
                .querySelectorAll('p'),
              {
                opacity: newOpacity,
                stagger: 0.3,
              }
            );
          }

          if (progress >= 1 / steps && progress < 2 / steps) {
            stickyRef.current.querySelector('.info-scroll').innerHTML =
              'Keep scrolling';

            const aProgress = (progress - 1 / steps) / (1 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            gsap.set(
              stickyRef.current
                .querySelector('.intro-copy')
                .querySelectorAll('p'),
              {
                opacity: newOpacity,
                stagger: 0.3,
              }
            );
          }

          if (progress >= 2 / steps && progress < 3 / steps) {
            const aProgress = (progress - 2 / steps) / (1 / steps);
            const newHeight = gsap.utils.interpolate(0, 5, aProgress);
            const newWidth = gsap.utils.interpolate(50, 100, aProgress);
            const newRadius = gsap.utils.interpolate(50, 0, aProgress);
            const _newOpacity = gsap.utils.interpolate(1, 0, aProgress);

            gsap.set(stickyRef.current.querySelector('.bar'), {
              height: `${newHeight}%`,
              width: `${newWidth}%`,
              borderRadius: `${newRadius}%`,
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

          if (progress >= 3 / steps && progress < 4 / steps) {
            const aProgress = (progress - 3 / steps) / (1 / steps);
            const newScale = gsap.utils.interpolate(1, 20, aProgress);
            const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.bar'), {
              scale: newScale,
            });

            gsap.set(stickyRef.current.querySelector('.heading'), {
              opacity: newOpacity,
            });
          }

          if (progress >= 4 / steps && progress < 5 / steps) {
            const aProgress = (progress - 4 / steps) / (1 / steps);
            const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.bar'), {
              opacity: newOpacity,
            });
          }

          if (progress >= 5 / steps && progress < 6 / steps) {
            const aProgress = (progress - 5 / steps) / (1 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, aProgress);
            gsap.set(stickyRef.current.querySelector('.content'), {
              opacity: newOpacity,
            });

            const newHeight = gsap.utils.interpolate(0, 150, aProgress);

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
                sx={{
                  fontSize: '24px',
                  mb: 2,
                }}
              >
                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيْمِ
              </Box>

              <Box
                component='p'
                sx={{
                  fontSize: '24px',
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
                  fontSize: '24px',
                  opacity: 0,
                  willChange: 'opacity',
                }}
              >
                Nasser <span>&</span> Nindy
              </Box>
            </Box>

            <Box
              className='bar'
              sx={{
                my: 3,
                backgroundColor: '#fff',
                width: 0,
                height: 0,
                willChange: 'transform',
                transform: 'scale(1)',
                opacity: 0.3,
              }}
            />

            <Box
              sx={{
                px: 2,
                '& p': {
                  textAlign: 'center',
                  willChange: 'opacity',
                  opacity: 0,
                },
              }}
              className='intro-copy'
            >
              <Box
                component='p'
                sx={{
                  fontSize: '24px',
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
            >
              <source src='/videos/bg-video-low.mp4' type='video/mp4' />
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
                className='corinthia'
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
        <IconButton sx={{ color: '#fff' }} onClick={handlePlay}>
          {!isMuted ? <VolumeUpIcon /> : <VolumeOffIcon />}
        </IconButton>
      </Box>
    </>
  );
}
