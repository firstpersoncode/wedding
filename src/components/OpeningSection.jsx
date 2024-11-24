import Box from '@mui/material/Box';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import { useGetRecipient } from '@/services/recipient.service';
import { Button, IconButton } from '@mui/material';
import { animateScroll as scroll } from 'react-scroll';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

export default function OpeningSection() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const audioRef = useRef(null);
  const soundRef = useRef(null);
  const { data } = useGetRecipient();
  const _recipient = data?.recipient;
  const [muted, setMuted] = useState(false);
  const [isPlayed, setIsPlayed] = useState(false);
  const [visibleSound, setVisibleSound] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const toggleMuted = () => {
    setMuted((v) => {
      let currValue = !v;
      return currValue;
    });
  };

  const toNextSection = () => {
    window.scrollTo({ top: 0 });
    setIsOpening(true);
    const dateSection = document.getElementById('date-section');
    const elRect = dateSection.getBoundingClientRect();
    // window.scrollTo({ top: elRect.top, behavior: 'smooth' });
    scroll.scrollTo(elRect.top, { duration: 2000, smooth: 'easeInOutQuad' }); // Scrolling to 100px from the top of the page.
    setTimeout(() => {
      setIsOpening(false);
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
      setVisibleSound(false);
      setIsPlayed(false);
    };
  }, []);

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
              filter: `invert(${gsap.utils.interpolate(0, 1, aProgress)})`,
            });
          }

          if ((progress >= 1 / steps) & (progress < 1.5 / steps)) {
            // stickyRef.current.querySelector('.info-scroll').innerHTML =
            //   'Geser terus';

            const aProgress = (progress - 1 / steps) / (0.5 / steps);
            const newScale = gsap.utils.interpolate(1, 20, aProgress);
            // const newOpacity = gsap.utils.interpolate(1, 0, aProgress);
            gsap.set(stickyRef.current.querySelector('.bar'), {
              scale: newScale,
            });

            // gsap.set(stickyRef.current.querySelector('.heading'), {
            //   opacity: newOpacity,
            // });
          }

          if (progress >= 1.5 / steps) {
            setVisibleSound(true);
            setIsPlayed(true);
            audioRef.current.play();
          }
        },
      });
    },
    {
      scope: containerRef,
    }
  );

  useEffect(() => {
    if (visibleSound) {
      gsap.to(soundRef.current, {
        opacity: 1,
        bottom: '30px',
        right: '30px',
        duration: 1,
        scale: 1,
      });
    }
  }, [visibleSound]);

  return (
    <>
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
                  mb: 1,
                }}
              >
                Wedding Invitation
              </Box>

              <Box
                component='p'
                sx={{
                  fontWeight: 500,
                  '& span': { color: '#666' },
                  fontSize: '18px',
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
                mb: '120px',
              }}
            />

            <Box
              sx={{
                position: 'absolute',
                transform: 'translateY(80px)',
                willChange: 'filter',
                px: 2,
                '& p': {
                  textAlign: 'center',
                  color: '#fcfcfc',
                },
              }}
              className='intro-copy'
            >
              <Box
                component='p'
                sx={{
                  fontSize: '15px',
                }}
              >
                Yth.
              </Box>

              <Box
                component='p'
                sx={{
                  fontSize: '15px',
                  mb: 1
                }}
              >
                Bapak/Ibu/Saudara/i
              </Box>

              <Box
                component='p'
                sx={{
                  fontSize: '20px',
                  mb: 1
                }}
              >
                {_recipient}
              </Box>

              <Box component='p'>di tempat</Box>
            </Box>
          </Box>

          <Box
            sx={{
              position: 'absolute',
              bottom: '80px',
              width: '100%',
              textAlign: 'center',
              animation: 'bounce 1s infinite alternate',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '15px',
            }}
          >
            <Button
              disabled={isOpening}
              size='large'
              onClick={toNextSection}
              variant='contained'
              sx={{ textTransform: 'unset' }}
            >
              Buka Undangan
            </Button>

            {/* <Box
              component='span'
              sx={{
                color: '#888',
                fontSize: '14px',
              }}
            >
              Atau
            </Box>

            <Box
              className='info-scroll'
              component='span'
              sx={{
                color: '#888',
              }}
            >
              Geser ke bawah
            </Box> */}
          </Box>
        </Box>
      </Box>

      <Box
        component="audio"
        muted={muted}
        ref={audioRef}
        id='audio'
        src='/audios/bg.mp3'
        autoPlay={isPlayed}
        playsInline
        loop
      />

      <Box
        ref={soundRef}
        sx={{
          position: 'fixed',
          bottom: '50%',
          right: '50%',
          opacity: 0,
          zIndex: 3,
          scale: 5,
        }}
      >
        <IconButton
          sx={{ color: '#888' }}
          onClick={() => {
            toggleMuted();
          }}
        >
          {!muted ? <VolumeUpIcon /> : <VolumeOffIcon />}
        </IconButton>
      </Box>
    </>
  );
}
