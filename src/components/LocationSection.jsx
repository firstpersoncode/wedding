import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import PlaceIcon from '@mui/icons-material/Place';
import { BottomSheet } from 'react-spring-bottom-sheet';
import Close from '@mui/icons-material/Close';
import DirectionsIcon from '@mui/icons-material/Directions';
import MapIcon from '@mui/icons-material/Map';
import { Button } from '@mui/material';
import Image from 'next/image';

export default function LocationSection() {
  const [bottomSheet, setBottomSheet] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const locationRef = useRef(null);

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
            gsap.to(locationRef.current, {
              opacity: 1,
              bottom: '130px',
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
        sx={{
          height: '100vh',
          position: 'relative',
          perspective: '1px',
          overflow: 'hidden',
          
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: '50%',
            position: 'absolute',
            overflow: 'hidden',
            opacity: 0.3,
            borderTopLeftRadius: '50%',
            borderTopRightRadius: '50%',
            // py: "300px"
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              filter: 'blur(1.8px)',
              backgroundImage: 'url(/images/location.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed',
              // transform: 'scale(1.1)',
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              // top: 0,
              height: '50%',
              background: 'linear-gradient(0deg, rgba(0,0,0,1), rgba(0,0,0,0))',
            }}
          />
        </Box>

        <Box ref={triggerRef}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              height: '100vh',
              position: 'relative',
            }}
          >
            <Box
              className='intro'
              sx={{
                px: 2,
                willChange: 'transform',
                position: 'relative',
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
                  className='corinthia location'
                  sx={{
                    position: 'relative',
                    fontSize: '30px',
                  }}
                >
                  Bertempat di:
                </Box>

                <Box
                  component='p'
                  className='location'
                  sx={{
                    position: 'relative',
                    lineHeight: '130%',
                    fontSize: '20px',
                  }}
                >
                  Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar.
                </Box>
                <Box
                  component='p'
                  className='location'
                  sx={{
                    position: 'relative',
                    marginTop: '0.75rem',
                    lineHeight: '130%',
                    color: '#888',
                  }}
                >
                  Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah
                  Khusus Ibukota Jakarta 12210.
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        ref={locationRef}
        sx={{
          position: 'fixed',
          bottom: '50%',
          right: '50%',
          opacity: 0,
          scale: 5,
          zIndex: 2,
          display: !Boolean(bottomSheet) ? 'block' : 'none',
        }}
      >
        <IconButton sx={{ color: '#fcfcfc' }} onClick={() => setBottomSheet(true)}>
          <PlaceIcon />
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
            color: '#000 !important',
            minHeight: '300px',
            p: 2,
            pb: 4,
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              width: '100%',
              height: '250px',
              // borderRadius: '50%',
              overflow: 'hidden',
              left: 0,
              bottom: 0,
            }}
          >
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3259074946063!2d106.7883250764472!3d-6.220684993767328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1d1f0487115%3A0x2e1ec0ba2188e9d!2sKampung%20Kecil%20Senayan!5e0!3m2!1sen!2sid!4v1731156780100!5m2!1sen!2sid'
              width='100%'
              height='100%'
              allowfullscreen=''
              loading='lazy'
              referrerpolicy='no-referrer-when-downgrade'
            ></iframe>
          </Box>

          <Box>
            <Box component='p' sx={{ mb: 2 }}>
              Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar.
            </Box>
            <Box component='p' sx={{ fontSize: '12px' }}>
              Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah Khusus
              Ibukota Jakarta 12210.
            </Box>
          </Box>

          <Button
            variant='contained'
            sx={{
              justifyContent: 'flex-end',
              display: 'flex',
              alignItems: 'center',
              position: 'absolute',
              bottom: '20px',
              right: '50px',
              zIndex: 15,
              p: 0,
              backgroundColor: '#fcfcfc',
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
            <Box
              component='p'
              sx={{ fontSize: '12px', color: '#000', textTransform: 'none' }}
            >
              Petunjuk
            </Box>
            <IconButton sx={{ color: (theme) => theme.palette.error.main }}>
              <DirectionsIcon sx={{ width: '35px', height: '35px' }} />
            </IconButton>
          </Button>
        </Box>
      </BottomSheet>
    </>
  );
}
