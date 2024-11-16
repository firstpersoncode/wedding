import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { Button, Card, Divider, IconButton } from '@mui/material';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Stories from 'react-insta-stories';
import { CameraAlt, VolumeOff, VolumeUp } from '@mui/icons-material';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useGetStories } from '@/services/stories.service';
import { useRouter } from 'next/router';
import { useSearchParams } from 'next/navigation';

export default function TestySection() {
  const { data: recipients = [], isLoading } = useGetStories();
  const [muted, setMuted] = useState(true);
  const [renderSlider, setRenderSlider] = useState(false);

  const users = useMemo(() => {
    const res = recipients.filter((d) => d.stories.length > 0);

    if (!res.length) return [];

    return res.map((d) => {
      let normalizeData = { stories: [] };

      if (d.stories.length)
        normalizeData.stories = d.stories.map((story, index) => {
          let normalize = {};
          normalize.duration = story.duration * 1000;
          normalize.url = story.url;
          normalize.type = 'video';
          normalize.header = {
            heading: d.recipient,
            subheading: story.text,
            profileImage: 'https://picsum.photos/100/100',
          };
          // normalize.content = ({ action, isPaused }) => {
          //   // console.log(story.text, isPaused)
          //   return (
          //     <Box
          //       sx={{
          //         width: '100%',
          //         height: '100%',
          //         position: 'relative',
          //         display: 'flex',
          //         justifyContent: 'center',
          //         alignItems: 'center',
          //         flexDirection: 'column',
          //         zIndex: 3,
          //       }}
          //     >
          //       <Box
          //         component='video'
          //         // preload='auto'
          //         autoPlay
          //         playsInline
          //         muted={muted}
          //         onLoadStart={() => action('pause')}
          //         onLoadedData={() => action('play')}
          //         sx={{
          //           width: '100%',
          //           height: '100%',
          //           objectFit: 'cover',
          //           position: 'absolute',
          //           top: 0,
          //           left: 0,
          //         }}
          //       >
          //         <source
          //           src={story.url}
          //           type={`video/${story.url.split('.').pop()}`}
          //         />
          //       </Box>

          //       <Box
          //         sx={{
          //           position: 'absolute',
          //           display: 'flex',
          //           justifyContent: 'center',
          //           alignItems: 'center',
          //           flexDirection: 'column',
          //           bottom: '100px',
          //           left: 0,
          //           right: 0,
          //         }}
          //       >
          //         <Box
          //           component='p'
          //           sx={{ textAlign: 'center', color: '#fcfcfc' }}
          //         >
          //           {story.text}
          //         </Box>
          //         <Divider
          //           sx={{ width: '50px', borderColor: '#fcfcfc', my: 2 }}
          //         />
          //         <Box
          //           component='p'
          //           sx={{ textAlign: 'center', color: '#fcfcfc' }}
          //         >
          //           {d.recipient}
          //         </Box>
          //       </Box>
          //     </Box>
          //   );
          // };

          return normalize;
        });

      return normalizeData;
    });
  }, [recipients, muted]);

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
            setRenderSlider(true);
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

  // useEffect(() => {
  //   setRenderSlider(false);
  //   let timeout = setTimeout(() => {
  //     setRenderSlider(true);
  //   }, 1000);

  //   return () => {
  //     clearTimeout(timeout);
  //   };
  // }, [users]);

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

          {users.length > 0 && renderSlider && (
            <Slider
              ref={(slider) => {
                sliderRef = slider;
              }}
              {...settings}
            >
              {users.map((user, i) => (
                <Box className='item' key={i}>
                  <Box className='content'>
                    <Stories
                      isPaused={currentIndex !== i}
                      loop
                      keyboardNavigation
                      onAllStoriesEnd={() => {
                        if (currentIndex === users.length - 1)
                          setCurrentIndex(0);
                        else setCurrentIndex(currentIndex + 1);

                        sliderRef?.slickNext();
                      }}
                      stories={user.stories}
                      width='300px'
                      height='500px'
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
