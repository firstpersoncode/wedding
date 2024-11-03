import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

export default function PanelSection() {
  gsap.registerPlugin(ScrollTrigger);

  const sectionColRef = useRef(null);
  const columnsRef = useRef(null);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: columnsRef.current,
        start: "top center",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;

          const animationProgress = Math.min(progress, 1);

          const newScale = gsap.utils.interpolate(1.5, 1, animationProgress);
          const newOpacity = gsap.utils.interpolate(0, 1, animationProgress);

          gsap.set(columnsRef.current, {
            // ease: 'none',
            scale: newScale,
            opacity: newOpacity,
          });

          gsap.set(document.querySelectorAll('.column-wrap'), {
            // ease: 'none',
            y: (pos) => pos * -5 * progress * 100,
            
          });

         
          // gsap.set(document.querySelectorAll('.col-item'), {
          //   opacity: newOpacity,
          //   stagger: 0.1,
          // });
        },
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    {
      scope: sectionColRef,
    }
  );

  return (
    <Box
      ref={sectionColRef}
      className='section-col'
      sx={{
        position: 'relative',
        height: { xs: '100vh', lg: '200vh' },
        overflow: 'hidden',
        // backgroundImage: 'url(/images/img-4.jpg)',
        // backgroundSize: 'cover',
        // backgroundPosition: 'center',
        // backgroundAttachment: 'fixed',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.75)',
        }}
      />

      <Box
        ref={columnsRef}
        className='columns'
        sx={{
          width: '100%',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          gap: '2.5vw',
          height: '100%',
          transform: 'rotate(-45deg)',
          alignItems: 'center',
          willChange: 'transform',
          opacity: 0,

          '& .col-item': {
            width: { xs: '35vw', lg: '25vw' },
            height: { xs: '35vw', lg: '25vw' },
            
          },
        }}
      >
        <Box
          className='column-wrap'
          sx={{
            position: 'flex',
            flexDirection: 'column',
            pt: '5vh',
            px: 0,
            pb: '15vh',
            willChange: 'transform',
          }}
        >
          <Box
            className='column'
            sx={{ position: 'relative', '& img': { willChange: 'transform' } }}
          >
            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-0.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-1.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              {/* <Image src='/images/img-0.jpg' alt='' fill objectFit='cover' /> */}
              <Box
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
                }}
              >
                <source src='/videos/bg-video-2.mp4' type='video/mp4' />
                {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
              </Box>
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-1.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
            </Card>
          </Box>
        </Box>

        <Box
          className='column-wrap'
          sx={{
            position: 'flex',
            flexDirection: 'column',
            pt: '5vh',
            px: 0,
            pb: '15vh',
            mt: '20vh',
            willChange: 'transform',
          }}
        >
          <Box
            className='column'
            sx={{ position: 'relative', '& img': { willChange: 'transform' } }}
          >
            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-4.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              {/* <Image src='/images/img-5.jpg' alt='' fill objectFit='cover' /> */}
              <Box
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
                }}
              >
                <source src='/videos/bg-video-1.mp4' type='video/mp4' />
                {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
              </Box>
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              {/* <Image src='/images/img-4.jpg' alt='' fill objectFit='cover' /> */}
              <Box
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
                }}
              >
                <source src='/videos/bg-video-low.mp4' type='video/mp4' />
                {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
              </Box>
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-5.jpg' alt='' fill objectFit='cover' />
            </Card>
          </Box>
        </Box>

        <Box
          className='column-wrap'
          sx={{
            position: 'flex',
            flexDirection: 'column',
            pt: '5vh',
            px: 0,
            pb: '15vh',
            mt: '50vh',
            willChange: 'transform',
          }}
        >
          <Box
            className='column'
            sx={{ position: 'relative', '& img': { willChange: 'transform' } }}
          >
            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-0.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-1.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-0.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-1.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-2.jpg' alt='' fill objectFit='cover' />
            </Card>

            <Card
              className='col-item'
              sx={{
                position: 'relative',
                overflow: 'hidden',
                mx: 0,
                mb: '2.5vw',
              }}
            >
              <Image src='/images/img-3.jpg' alt='' fill objectFit='cover' />
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
