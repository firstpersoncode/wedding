import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function RevealSection() {
  const mainRef = useRef(null);
  const contentRef = useRef(null);
  const triggerRef = useRef(null);
  const stickyRef = useRef(null);

  useGSAP(
    () => {
      let steps = 3;
      const pinnedHeight = window.innerHeight * steps;

      const leftXValues = [-400, -450, -350];
      const rightXValues = [400, 450, 350];
      const leftRotationValues = [-30, -20, -35];
      const rightRotationValues = [30, 20, 35];
      const yValues = [100, -150, -400];

      ScrollTrigger.create({
        // trigger: triggerRef.current,
        // start: 'top top',
        // scrub: true,

        trigger: stickyRef.current,
        start: 'top top',
        end: `+=${pinnedHeight}`,
        pin: true,
        pinSpacing: true,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          const aProgress = (progress / steps) / (1 / steps);
          gsap.set(mainRef.current.querySelector(".background"), {
            backgroundSize: `${gsap.utils.interpolate(200, 230, aProgress)}`,
          });

          gsap.utils.toArray('.row').forEach((row, index) => {
            const cardLeft = row.querySelector('.card-left');
            const cardRight = row.querySelector('.card-right');

            cardLeft.style.transform = `translateX(${
              progress * leftXValues[index]
            }px) translateY(${progress * yValues[index]}px) rotate(${
              progress * leftRotationValues[index]
            }deg)`;

            cardLeft.style.opacity = 1 - (progress * 2) / 2;

            cardRight.style.transform = `translateX(${
              progress * rightXValues[index]
            }px) translateY(${progress * yValues[index]}px) rotate(${
              progress * rightRotationValues[index]
            }deg)`;

            cardRight.style.opacity = 1 - (progress * 2) / 2;
          });

          if (progress >= 0.5 / steps && progress < 2 / steps) {
            const opacityProgress = (progress - 0.5 / steps) / (1.5 / steps);
            const newOpacity = gsap.utils.interpolate(0, 1, opacityProgress);

            gsap.set(contentRef.current.querySelectorAll('.line'), {
              opacity: newOpacity,
              stagger: 0.1,
            });
          }

          if (progress >= 2 / steps) {
            const opacityProgress = (progress - 2 / steps) / (1 / steps);
            const newOpacity = gsap.utils.interpolate(1, 0, opacityProgress);

            gsap.set(contentRef.current.querySelectorAll('.line'), {
              opacity: newOpacity,
              stagger: 0.1,
            });
          }

          // const radiusProgress = Math.min(progress, 1);
          // const newRadius = gsap.utils.interpolate(0, 100, radiusProgress);

          // gsap.set(mainRef.current, {
          //   borderBottomLeftRadius: `${newRadius}%`,
          //   borderBottomRightRadius: `${newRadius}%`,
          // });
        },
      });
    },
    {
      scope: mainRef,
    }
  );

  return (
    <Box sx={{ position: 'relative', backgroundColor: '#000' }}>
      <Box
        ref={mainRef}
        className='main'
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          willChange: 'background-size',
          maxWidth: '600px',
          mx: 'auto',

          borderBottomLeftRadius: '100%',
          borderBottomRightRadius: '100%',
          overflow: 'hidden',
          position: "relative"
        }}
      >
        <Box
          className="background"
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url(/images/bride-groom-2.jpg)',
            backgroundSize: '200%',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(1.2px)',
            willChange: "background-size",
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,1))',
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.35)',
          }}
        />

        <Box
          ref={stickyRef}
          sx={{
            position: 'sticky',
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box className='main-content'>
            <Box
              ref={contentRef}
              sx={{
                position: 'relative',
              }}
            >
              <Box
                className='copy'
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  // top: '50%',
                  // transform: 'translateY(-50%)',
                  width: '300px',

                  '& .divider': {
                    position: 'relative',
                    margin: '0.5em 0',
                    borderColor: '#555',
                    width: '100%',
                  },

                  '& .line': {
                    position: 'relative',
                    margin: '0.5em 0',
                    textAlign: 'center',
                    opacity: 0,

                    '& p': {
                      position: 'relative',
                      color: '#fcfcfc',
                      // fontWeight: 300,
                      // fontSize: '12px',
                    },
                  },
                }}
              >
                <Box className='line'>
                  <p>Dan di antara tanda-tanda (kebesaran)-Nya ialah</p>
                </Box>
                <Box className='line'>
                  <p>
                    Dia menciptakan pasangan-pasangan untukmu dari jenismu
                    sendiri,
                  </p>
                </Box>
                <Box className='line'>
                  <p>
                    agar kamu cenderung dan merasa tenteram kepadanya, dan Dia
                    menjadikan di antaramu rasa kasih dan sayang.
                  </p>
                </Box>
                <Box className='line' sx={{ '& p': { fontWeight: 'bold' } }}>
                  <p>QS Ar-rum 21</p>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                transform: 'translateY(-50%)',
                left: 0,
                '& .row': {
                  position: 'relative',
                  width: '100vw',
                  display: 'flex',
                  justifyContent: 'center',

                  '& .card': {
                    position: 'relative',
                    width: '200px',
                    height: '380px',
                    overflow: 'hidden',
                    willChange: 'transform',
                  },
                },
              }}
            >
              <Box className='row'>
                <Card
                  className='card card-left'
                  sx={{ borderRadius: 0, borderTopLeftRadius: '100%' }}
                >
                  <Box
                    component='img'
                    src={`/images/bride-groom-0.jpg`}
                    alt=''
                    sx={{
                      objectFit: 'cover',
                      width: '160%',
                      height: '160%',
                      objectPosition: '0px -60px',
                    }}
                  />
                </Card>
                <Card
                  className='card card-right'
                  sx={{ borderRadius: 0, borderTopRightRadius: '100%' }}
                >
                  <Box
                    component='img'
                    src={`/images/bride-groom-0.jpg`}
                    alt=''
                    sx={{
                      objectFit: 'cover',
                      width: '160%',
                      height: '160%',
                      objectPosition: '-200px -60px',
                    }}
                  />
                </Card>
              </Box>

              <Box className='row'>
                <Card
                  className='card card-left'
                  sx={{ borderRadius: 0, borderBottomLeftRadius: '100%' }}
                >
                  <Box
                    component='img'
                    src={`/images/bride-groom-1.jpg`}
                    alt=''
                    sx={{
                      objectFit: 'cover',
                      width: '160%',
                      height: '160%',
                      objectPosition: '-35px -200px',
                    }}
                  />
                </Card>
                <Card
                  className='card card-right'
                  sx={{ borderRadius: 0, borderBottomRightRadius: '100%' }}
                >
                  <Box
                    component='img'
                    src={`/images/bride-groom-1.jpg`}
                    alt=''
                    sx={{
                      objectFit: 'cover',
                      width: '160%',
                      height: '160%',
                      objectPosition: '-235px -200px',
                    }}
                  />
                </Card>
              </Box>

              {/* <Box className='row'>
              <Card
                className='card card-left'
                sx={{ borderBottomLeftRadius: '100%', overflow: 'hidden' }}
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
                  <source src='/videos/bg-video-2.mp4' type='video/mp4' />
                </Box>
              </Card>
              <Card
                className='card card-right'
                sx={{ borderBottomRightRadius: '100%', overflow: 'hidden' }}
              >
                <Box
                  component='img'
                  src={`/images/img-6.jpg`}
                  alt=''
                  sx={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </Card>
            </Box> */}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(0deg, rgba(0,0,0,1), rgba(0,0,0,0))',
          }}
        />
      </Box>
    </Box>
  );
}
