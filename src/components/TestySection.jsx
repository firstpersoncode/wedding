import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { Button, Dialog, Divider, IconButton } from '@mui/material';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Stories from 'react-insta-stories';
import { CameraAlt, RadioButtonChecked, StopCircle } from '@mui/icons-material';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useRecordWebcam } from 'react-record-webcam';
import CloseIcon from '@mui/icons-material/Close';
import { BottomSheet } from 'react-spring-bottom-sheet';
import { useGetRecipients } from '@/services/recipient.service';
import { useRouter } from 'next/router';

// const users = [
//   {
//     name: 'tester',
//     stories: [
//       {
//         index: 0,
//         url: 'https://via.placeholder.com/300',
//         // duration: 1500,
//       },
//       {
//         index: 1,
//         content: () => <div>Hello 2</div>,
//         // duration: 1500,
//       },
//       {
//         index: 2,
//         url: 'https://via.placeholder.com/300',
//         // duration: 1500,
//       },
//     ],
//   },
//   {
//     name: 'tester',
//     stories: [
//       {
//         index: 0,
//         url: 'https://via.placeholder.com/300',
//         // duration: 1500,
//       },
//       {
//         index: 1,
//         content: () => <div>Hello 2</div>,
//         // duration: 1500,
//       },
//     ],
//   },
//   {
//     name: 'tester',
//     stories: [
//       {
//         index: 0,
//         url: 'https://via.placeholder.com/300',
//         // duration: 1500,
//       },
//     ],
//   },
// ];

export default function TestySection() {
  const { data: recipients = [], isLoading } = useGetRecipients();

  const users = recipients.filter((d) => d.stories.length > 0);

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
            height: '100vh',
            backgroundColor: '#000',
            overflow: "hidden",
            '& .item': {
              height: '100vh',

              '& .content': {
                height: '100%',

                '& video': {
                  width: '100vw',
                  height: '100vh',
                  objectFit: 'cover',
                },
              },
            },
          }}
        >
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
          sx={{ textTransform: 'unset', color: '#888' }}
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
          isPaused={!active}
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
