import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { Button, Card, Divider, IconButton } from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Pause,
  PlayArrowRounded,
  Videocam,
  VolumeOff,
  VolumeUp,
} from '@mui/icons-material';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useGetStories } from '@/services/stories.service';
import { useRouter } from 'next/router';
import { useSearchParams } from 'next/navigation';

export default function TestySection() {
  const { data: recipients = [] } = useGetStories();
  const [renderSlider, setRenderSlider] = useState(false);

  const stories = useMemo(() => {
    return [...recipients]
      .map((d) => {
        let normalizeData = { stories: [] };

        normalizeData.stories = d.stories.map((story) => {
          let normalize = {};
          normalize.id = story.id;
          normalize.owner = d.recipient;
          normalize.duration = story.duration * 1000;
          normalize.preloadResource = true;
          normalize.url = story.url;
          normalize.type = 'video';
          normalize.text = story.text;
          normalize.header = {
            heading: d.recipient,
            subheading: story.text,
            profileImage: 'https://picsum.photos/100/100',
          };

          return normalize;
        });

        return normalizeData;
      })
      .filter((s) => s.stories.length > 0)
      .map((s) => s.stories)
      .flat();
  }, [recipients]);

  const router = useRouter();

  let sliderRef = useRef(null);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    centerMode: true,
    centerPadding: '35px',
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
        start: 'top 30%',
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

          <Box
            component='p'
            sx={{
              color: '#000 !important',
              textAlign: 'center',
            }}
          >
            Kartu Ucapan
          </Box>
        </Box>

        <Box
          sx={{
            position: 'relative',
            width: '100vw',
            overflow: 'hidden',
          }}
        >
          {stories.length > 0 && (
            <Slider
              ref={(ref) => {
                sliderRef = ref;
              }}
              {...settings}
            >
              {stories.map((story, i) => (
                <Story
                  key={i}
                  active={renderSlider && currentIndex === i}
                  onNextStory={() => {
                    setCurrentIndex((v) =>
                      v < stories.length - 1 ? v + 1 : 0
                    );
                    sliderRef?.slickNext();
                  }}
                  onPrevStory={() => {
                    setCurrentIndex((v) => (v > 0 ? v - 1 : 0));
                    sliderRef?.slickPrev();
                  }}
                  story={story}
                />
              ))}
            </Slider>
          )}
        </Box>

        <Box
          sx={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            py: 2,
            gap: '12px',
          }}
        >
          <Image src='/images/border-0.png' width={200} height={30} />
          <Button
            variant='contained'
            onClick={() =>
              router.push({
                pathname: '/recorder',
                query: { recipient },
              })
            }
            sx={{ textTransform: 'unset', backgroundColor: '#664b40' }}
            startIcon={<Videocam />}
          >
            Kirim Ucapan
          </Button>
        </Box>
      </Box>
    </>
  );
}

const Story = ({ active, story, onPrevStory, onNextStory }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (play) {
      videoRef.current?.play?.();
    } else {
      videoRef.current?.pause?.();
    }
  }, [play]);

  useEffect(() => {
    if (!active && play) {
      videoRef.current?.pause?.();
      setPlay(false);
    }
  }, [active, play]);

  return (
    <Box
      sx={{
        // p: 2,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Card
        sx={{
          position: 'relative',
          width: '300px',
          height: '500px',
          // p: 2,
        }}
      >
        <Box
          onClick={(e) => {
            e.stopPropagation();
            setPlay((v) => !v);
          }}
          ref={videoRef}
          component='video'
          preload='auto'
          playsInline
          muted={muted}
          onEnded={() => {
            setPlay(false);
          }}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
          src={story.url}
          type={`video/${story.url.split('.').pop()}`}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            p: 1,
            pb: 2,
            background: 'linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,0.6))',
          }}
        >
          <Box component='p' sx={{ color: '#fcfcfc', fontSize: '18px' }}>
            {story.owner}
          </Box>
          <Divider sx={{ width: '50px', borderColor: '#fcfcfc', my: 1 }} />
          <Box component='p' sx={{ color: '#fcfcfc' }}>
            {story.text}
          </Box>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            p: 1,
            pb: 2,
            background: 'linear-gradient(0deg, rgba(0,0,0,0.6), rgba(0,0,0,0))',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              mb: -1,
            }}
          >
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                setPlay((v) => !v);
              }}
            >
              {play ? (
                <Pause
                  sx={{ color: '#fcfcfc', width: '30px', height: '30px' }}
                />
              ) : (
                <PlayArrowRounded
                  sx={{ color: '#fcfcfc', width: '30px', height: '30px' }}
                />
              )}
            </IconButton>

            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                setMuted((v) => !v);
              }}
            >
              {muted ? (
                <VolumeOff
                  sx={{ color: '#fcfcfc', width: '25px', height: '25px' }}
                />
              ) : (
                <VolumeUp
                  sx={{ color: '#fcfcfc', width: '25px', height: '25px' }}
                />
              )}
            </IconButton>
          </Box>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: '80px',
            left: 0,
            width: '15%',
          }}
          onClick={active ? onPrevStory : onNextStory}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: '80px',
            right: 0,
            width: '15%',
          }}
          onClick={active ? onNextStory : onPrevStory}
        />
      </Card>
    </Box>
  );
};
