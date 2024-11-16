import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { Button, Card, IconButton } from '@mui/material';
import { useCallback, useMemo, useRef, useState } from 'react';
import Stories from 'react-insta-stories';
import { CameraAlt, VolumeOff, VolumeUp } from '@mui/icons-material';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useGetStories } from '@/services/stories.service';
import { useRouter } from 'next/router';
import { normalizeUserStories } from '@/libs/normalizeUserStories';
import { useSearchParams } from 'next/navigation';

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

  const router = useRouter();

  let sliderRef = useRef(null);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = {
    dots: false,
    arrows: false,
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
          }
        },
      });
    },
    {
      scope: containerRef,
    }
  );

  const search = useSearchParams();
  const recipient = search.get('recipient');

  return (
    <>
      <Box
        ref={containerRef}
        sx={{ position: 'relative', backgroundColor: '#fcfcfc', py: '100px' }}
      >
        <Box
          ref={triggerRef}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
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
        </Box>

        <Card
          sx={{
            position: 'relative',
            width: '300px',
            height: '500px',
            mx: 'auto',
            backgroundColor: '#000',
            overflow: 'hidden',
            '& .item': {
              height: '500px',

              '& .content': {
                height: '100%',

                '& video': {
                  width: '100%',
                  height: '100%',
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
        </Card>

        <Box sx={{ textAlign: 'center', py: 2 }}>
          <Button
            variant='contained'
            onClick={() =>
              router.push({
                pathname: '/recorder',
                query: { recipient },
              })
            }
            sx={{ textTransform: 'unset' }}
            startIcon={<CameraAlt />}
          >
            Kirim Ucapan
          </Button>
        </Box>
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
          width='100%'
          height='100%'
        />
      ) : (
        <Box>Please ewait..</Box>
      ),
    [active, handleAllStoriesEnd, stories]
  );
};
