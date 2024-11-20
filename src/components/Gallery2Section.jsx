import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

export default function Gallery2Section() {
  const sectionColRef = useRef(null);
  const columnsRef = useRef(null);
  // const titleRef = useRef(null);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: columnsRef.current,
        start: 'top 50%',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const animationProgress = Math.min(progress, 1);

          // if (progress > 0.1 && progress < 1) {
          //   gsap.set(titleRef.current, {
          //     opacity: gsap.utils.interpolate(0, 1, animationProgress),
          //     y: gsap.utils.interpolate(500, 0, animationProgress),
          //   });
          // } else {
          //   gsap.to(titleRef.current, {
          //     opacity: 0,
          //     y: 500,
          //   });
          // }

          const newScale = gsap.utils.interpolate(1.5, 1, animationProgress);
          const newOpacity = gsap.utils.interpolate(0, 1, animationProgress);

          gsap.set(columnsRef.current, {
            // ease: 'none',
            scale: newScale,
            opacity: newOpacity,
          });

          gsap.set(document.querySelectorAll('.column-wrap'), {
            // ease: 'none',
            y: (pos) => (pos + 0.5) * -5 * progress * 100,
          });

          // gsap.set(document.querySelectorAll('.col-item'), {
          //   opacity: newOpacity,
          //   stagger: 0.1,
          // });
        },
      });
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
        height: '200vh',
        backgroundColor: '#fcfcfc !important',
        // overflow: 'hidden',

        // overflow: 'hidden',
        // borderBottomLeftRadius: "60%",
        // borderBottomRightRadius: "40%",
        // borderTopLeftRadius: "35%",
        // borderTopRightRadius: "70%",
        // backgroundImage: 'url(/images/img-4.jpg)',
        // backgroundSize: 'cover',
        // backgroundPosition: 'center',
        // backgroundAttachment: 'fixed',
        // backgroundColor: "#000"
      }}
    >
      {/* <Box
        ref={titleRef}
        sx={{
          position: 'fixed',
          opacity: 0,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          transform: 'translateY(500px)',
          p: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          willChange: 'transform',
        }}
      >
        <Box
          component='h4'
          className='monsieur'
          sx={{
            fontSize: { xs: '30px', lg: '50px' },
            color: '#000',
            textAlign: 'center',
          }}
        >
          Nindy & Nasser
        </Box>
      </Box> */}

      {/* <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.75)',
        }}
      /> */}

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
          willChange: 'transform, opacity',
          opacity: 0,
          // filter: 'blur(2.5px)',

          '& .col-item': {
            width: { xs: '40vw', lg: '25vw' },
            height: { xs: '40vw', lg: '25vw' },
          },

          '& .column-wrap': {
            willChange: 'transform',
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
          }}
        >
          <Box
            className='column'
            sx={{
              position: 'relative',
            }}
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
              <Image priority src='/images/bride-groom-4.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-1.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-2.jpg' alt='' fill objectFit='cover' />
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
              <Image
                src='/images/bride-groom-4.jpg'
                alt=''
                fill
                objectFit='cover'
              />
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
              <Box
                component='video' preload='auto'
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
                <source src='/videos/bride-groom-0.mp4' type='video/mp4' />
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
              <Box
                component='video' preload='auto'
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
                <source src='/videos/bride-0.mp4' type='video/mp4' />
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
              <Image
                src='/images/bride-groom-6.jpg'
                alt=''
                fill
                objectFit='cover'
              />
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
              <Box
                component='video' preload='auto'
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
                <source src='/videos/bride-groom-1.mp4' type='video/mp4' />
              </Box>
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
          }}
        >
          <Box
            className='column'
            sx={{
              position: 'relative',
            }}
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
              <Image priority src='/images/bride-0.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-1.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-2.jpg' alt='' fill objectFit='cover' />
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
              <Image
                src='/images/bride-groom-5.jpg'
                alt=''
                fill
                objectFit='cover'
              />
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
              <Image priority src='/images/bride-1.jpg' alt='' fill objectFit='cover' />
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
              <Box
                component='video' preload='auto'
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
                <source src='/videos/bride-0.mp4' type='video/mp4' />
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
              <Image priority src='/images/groom-0.jpg' alt='' fill objectFit='cover' />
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
              <Box
                component='video' preload='auto'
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
                <source src='/videos/groom-0.mp4' type='video/mp4' />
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
              <Image priority src='/images/bride-groom-4.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-1.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-2.jpg' alt='' fill objectFit='cover' />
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
              <Image
                src='/images/bride-groom-4.jpg'
                alt=''
                fill
                objectFit='cover'
              />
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
          }}
        >
          <Box
            className='column'
            sx={{
              position: 'relative',
            }}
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
              <Image priority src='/images/bride-groom-4.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-1.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-2.jpg' alt='' fill objectFit='cover' />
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
              <Image
                src='/images/bride-groom-4.jpg'
                alt=''
                fill
                objectFit='cover'
              />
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
              <Image priority src='/images/bride-0.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-1.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-2.jpg' alt='' fill objectFit='cover' />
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
              <Image
                src='/images/bride-groom-0.jpg'
                alt=''
                fill
                objectFit='cover'
              />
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
              <Box
                component='video' preload='auto'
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
                <source src='/videos/bride-groom-0.mp4' type='video/mp4' />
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
              <Image priority src='/images/bride-groom-1.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-groom-2.jpg' alt='' fill objectFit='cover' />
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
              <Image priority src='/images/bride-groom-3.jpg' alt='' fill objectFit='cover' />
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
