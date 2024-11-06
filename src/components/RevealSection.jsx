import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import { Divider } from '@mui/material';

export default function RevealSection() {
  gsap.registerPlugin(ScrollTrigger);
  const mainRef = useRef(null);
  const contentRef = useRef(null);
  const triggerRef = useRef(null);
  const stickyRef = useRef(null);

  useGSAP(
    () => {
      const pinnedHeight = window.innerHeight * 3;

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

          gsap.utils.toArray('.row').forEach((row, index) => {
            const cardLeft = row.querySelector('.card-left');
            const cardRight = row.querySelector('.card-right');

            cardLeft.style.transform = `translateX(${
              progress * leftXValues[index]
            }px) translateY(${progress * yValues[index]}px) rotate(${
              progress * leftRotationValues[index]
            }deg)`;

            cardLeft.style.opacity = 1 - progress * 2;

            cardRight.style.transform = `translateX(${
              progress * rightXValues[index]
            }px) translateY(${progress * yValues[index]}px) rotate(${
              progress * rightRotationValues[index]
            }deg)`;

            cardRight.style.opacity = 1 - progress * 2;
          });

          if (progress >= 0.5 / 3 && progress < 2 / 3) {
            const opacityProgress = (progress - 0.5 / 3) / (1.5 / 3);
            const newOpacity = gsap.utils.interpolate(0, 1, opacityProgress);

            gsap.set(contentRef.current.querySelectorAll('.line'), {
              opacity: newOpacity,
              stagger: 0.1,
            });
          }

          if (progress >= 2 / 3) {
            const opacityProgress = (progress - 2 / 3) / (1 / 3);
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

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    {
      scope: mainRef,
    }
  );

  return (
    <Box
      ref={mainRef}
      className='main'
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        maxWidth: '600px',
        mx: 'auto',

        backgroundImage: 'url(/images/img-4.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',

        borderBottomLeftRadius: '100%',
        borderBottomRightRadius: '100%',
        overflow: 'hidden',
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
            {/* <Box
            className='logo'
            sx={{
              position: 'relative',
              width: '150px',
              height: ' 150px',
              borderRadius: '100%',
              overflow: 'hidden',
              //   transform: 'scale(0)',
            }}
          >
            <Image src='/images/logo.png' alt='' fill objectFit='cover' />
          </Box> */}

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
                    color: '#fff',
                    // fontWeight: 300,
                    fontSize: '12px',
                  },
                },
              }}
            >
              <Box
                className='line arabic'
                sx={{ '& p': { fontSize: '24px !important' } }}
              >
                <p>
                  وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ
                  اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ
                  مَّوَدَّةً وَّرَحْمَةً ۗاِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ
                  يَّتَفَكَّرُوْنَ
                </p>
              </Box>
              <Divider className='divider' />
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
              <Divider className='divider' />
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
                  width: { xs: '150px', lg: '200px' },
                  height: { xs: '240px', lg: '360px' },
                  overflow: 'hidden',
                  willChange: 'transform',
                },
              },
            }}
          >
            <Box className='row'>
              <Card
                className='card card-left'
                sx={{ borderTopLeftRadius: '100%', overflow: 'hidden' }}
              >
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
                  <source src='/videos/bg-video-3.mp4' type='video/mp4' />
                  {/* <source src='/videos/bg-video-hi.mp4' type='video/mp4' /> */}
                </Box>
              </Card>
              <Card
                className='card card-right'
                sx={{ borderTopRightRadius: '100%', overflow: 'hidden' }}
              >
                <Image
                  src={`/images/img-2.jpg`}
                  alt=''
                  fill
                  objectFit='cover'
                />
              </Card>
            </Box>

            <Box className='row'>
              <Card className='card card-left'>
                <Image
                  src={`/images/img-3.jpg`}
                  alt=''
                  fill
                  objectFit='cover'
                />
              </Card>
              <Card className='card card-right'>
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
            </Box>

            <Box className='row'>
              <Card
                className='card card-left'
                sx={{ borderBottomLeftRadius: '100%', overflow: 'hidden' }}
              >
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
                className='card card-right'
                sx={{ borderBottomRightRadius: '100%', overflow: 'hidden' }}
              >
                <Image
                  src={`/images/img-6.jpg`}
                  alt=''
                  fill
                  objectFit='cover'
                />
              </Card>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
