import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { Button, IconButton } from '@mui/material';
import { useCallback, useMemo, useRef, useState } from 'react';
import Stories from 'react-insta-stories';
import { CameraAlt, VolumeOff, VolumeUp } from '@mui/icons-material';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useGetStories } from '@/services/stories.service';
import { useRouter } from 'next/router';
import { normalizeUserStories } from '@/libs/normalizeUserStories';

export default function TestySection() {
  const { data: recipients = [], isLoading } = useGetStories();
  const [muted, setMuted] = useState(true);

  const users = useMemo(
    () =>
      normalizeUserStories({
        data: recipients.filter((d) => d.stories.length > 0),
        muted,
      }),
    [muted, recipients]
  );

  console.log(users);

  const router = useRouter();

  let sliderRef = useRef(null);
  const uploadRef = useRef(null);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (index) => setCurrentIndex(index),
  };

  useGSAP(
    () => {
      let steps = 2;
      const pinnedHeight = window.innerHeight * steps;

      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top 50%',
        end: `+=${pinnedHeight}`,
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          if (progress >= 0 / steps) {
            gsap.to(uploadRef.current, {
              opacity: 1,
              bottom: '30px',
              left: '30px',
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
      <Box ref={containerRef} sx={{ position: 'relative' }}>
        <Box
          ref={triggerRef}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            backgroundColor: '#fcfcfc',
            gap: '15px',
            py: 2,
          }}
        >
          <Image
            className='border'
            src='/images/border-1.png'
            width={200}
            height={30}
          />
          <Box component='p' sx={{ color: '#000' }}>
            Ucapan
          </Box>
        </Box>

        <Box
          sx={{
            position: 'relative',
            height: '100vh',
            backgroundColor: '#000',
            overflow: 'hidden',
            '& .item': {
              height: '100vh',

              '& .content': {
                height: '100%',

                '& video': {
                  width: '100vw',
                  height: '100vh',
                  objectFit: 'cover',
                },

                '& > div > div:nth-child(3)': {
                  display: 'flex',
                  justifyContent: 'space-between',
                  '& > div': {
                    width: '30% !important',
                  },
                },
              },
            },
          }}
        >
          <IconButton
            sx={{
              position: 'absolute',
              zIndex: 999,
              top: '30px',
              right: '15px',
            }}
            onClick={() => {
              setMuted((v) => !v);
            }}
          >
            {muted ? (
              <VolumeOff sx={{ width: '30px', height: '30px' }} />
            ) : (
              <VolumeUp sx={{ width: '30px', height: '30px' }} />
            )}
          </IconButton>

          {users.length > 0 && (
            <Slider
              ref={(slider) => {
                sliderRef = slider;
              }}
              {...settings}
            >
              {users.map((user, i) => (
                <Box className='item' key={i}>
                  <Box className='content'>
                    <Story
                      active={currentIndex === i}
                      onAllStoriesEnd={() => {
                        if (currentIndex === users.length - 1)
                          setCurrentIndex(0);
                        else setCurrentIndex(currentIndex + 1);

                        sliderRef?.slickNext();
                      }}
                      stories={user.stories}
                    />
                  </Box>
                </Box>
              ))}
            </Slider>
          )}
        </Box>
      </Box>

      <Box
        ref={uploadRef}
        sx={{
          position: 'fixed',
          opacity: 0,
          bottom: '-100px',
          left: '-100px',
          zIndex: 3,
        }}
      >
        <Button
          onClick={() => router.push('/recorder')}
          sx={{ textTransform: 'unset', color: '#fcfcfc' }}
          startIcon={<CameraAlt />}
        >
          Upload Ucapan
        </Button>
      </Box>
    </>
  );
}

const Story = ({ active, stories, onAllStoriesEnd }) => {
  const handleAllStoriesEnd = useCallback(() => {
    onAllStoriesEnd();
  }, [onAllStoriesEnd]);

  return useMemo(
    () =>
      active ? (
        <Stories
          onAllStoriesEnd={handleAllStoriesEnd}
          loop
          stories={stories}
          defaultInterval={1500}
          width='100vw'
          height='100vh'
        />
      ) : (
        <Box>Please ewait..</Box>
      ),
    [active, handleAllStoriesEnd, stories]
  );
};
