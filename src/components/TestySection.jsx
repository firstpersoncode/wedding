import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import {
  Button,
  Card,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  TextField,
} from '@mui/material';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardVoice,
  Mic,
  Pause,
  PlayArrowRounded,
  Videocam,
  VolumeOff,
  VolumeUp,
} from '@mui/icons-material';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  useCreateStory,
  useGetStories,
  useGetStory,
} from '@/services/stories.service';
import { useRouter } from 'next/router';
import { useSearchParams } from 'next/navigation';
import { useGetRecipient } from '@/services/recipient.service';
import { AudioVisualizer } from 'react-audio-visualize';

export default function TestySection() {
  const [isMounted, setIsMounted] = useState(false);
  const { data: _stories = [] } = useGetStories();
  const [renderSlider, setRenderSlider] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDialogSuccess, setOpenDialogSuccess] = useState(false);
  const [text, setText] = useState('');

  const { data: _recipient, isLoading, isFetched } = useGetRecipient();
  const { data: currStory } = useGetStory(_recipient);
  const createStory = useCreateStory(_recipient);

  const stories = useMemo(() => {
    return [..._stories].map((story) => {
      let normalize = {};
      normalize.id = story.id;
      normalize.owner = story.owner?.recipient ?? '';
      normalize.url = story.url;
      normalize.text = story.text;
      normalize.type = story.type;

      return normalize;
    });
  }, [_stories]);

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
    centerPadding: '40px',
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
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
  const status = search.get('recs');

  const isReady = useMemo(
    () => isMounted && !isLoading && isFetched && !!_recipient,
    [isMounted, isLoading, isFetched, _recipient]
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (status === 'MSUploaded' && isReady) {
      setOpenDialogSuccess(true);
    }
  }, [status, isReady]);

  useEffect(() => {
    if (createStory.isSuccess) {
      setOpenDialog(false);
    }
  }, [createStory.isSuccess]);

  return (
    <>
      <Box
        id='testy-section'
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
            src='/images/border-0.png'
            alt=''
            width={200}
            height={30}
          />

          <Box
            component='p'
            className='corinthia'
            sx={{
              color: '#000 !important',
              textAlign: 'center',
              fontSize: '30px',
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
            <>
              {stories.length > 1 ? (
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
              ) : (
                <Story
                  active={renderSlider}
                  onNextStory={() => {}}
                  onPrevStory={() => {}}
                  story={stories[0]}
                />
              )}
            </>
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
          {currStory ? (
            <>
              {stories.length > 1 && (
                <Button
                  variant='contained'
                  onClick={() => {
                    const index = stories.findIndex(
                      (s) => s.id === currStory.id
                    );
                    sliderRef?.slickGoTo(index);
                  }}
                  sx={{ textTransform: 'unset' }}
                >
                  Ucapan Saya
                </Button>
              )}
            </>
          ) : (
            <Button
              variant='contained'
              onClick={() => {
                setOpenDialog(true);
              }}
              sx={{ textTransform: 'unset' }}
            >
              Kirim Ucapan
            </Button>
          )}
        </Box>
      </Box>

      <Dialog
        maxWidth='xl'
        fullWidth
        open={openDialog}
        onClose={() => setOpenDialog(false)}
      >
        <DialogTitle>Kirim ucapan Anda</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label='Pesan'
            placeholder='Ucapan Anda'
            multiline
            minRows={6}
            maxRows={8}
            slotProps={{
              htmlInput: { maxLength: 255 },
            }}
            helperText={`${text.length} / 255 ${
              text.length >= 255 ? 'Melebihi jumlah maksimum' : ''
            }`}
            error={text.length >= 255}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
          <Button
            disabled={!text}
            size='large'
            variant='contained'
            fullWidth
            sx={{ my: 2, textTransform: 'unset' }}
            onClick={() => {
              createStory.mutate({
                text,
                type: "text"
              });
            }}
          >
            Kirim
          </Button>
          <Divider sx={{ mb: 2 }}>Atau</Divider>
          
          <Button
            onClick={() => {
              router.push({
                pathname: '/recorder/audio',
                query: { recipient },
              });
            }}
            variant='outlined'
            fullWidth
            sx={{ textTransform: 'unset', mb: 2 }}
            startIcon={<Mic />}
          >
            Voice Note
          </Button>
          <Button
            onClick={() => {
              router.push({
                pathname: '/recorder/video',
                query: { recipient },
              });
            }}
            variant='outlined'
            fullWidth
            sx={{ textTransform: 'unset', mb: 2 }}
            startIcon={<Videocam />}
          >
            Video Pendek
          </Button>
        </DialogContent>
      </Dialog>

      <Dialog
        maxWidth='xl'
        fullWidth
        open={openDialogSuccess}
        onClose={() => setOpenDialogSuccess(false)}
      >
        <DialogTitle>Terima kasih atas ucapan Anda</DialogTitle>
        <DialogContent>
          Klik tombol di bawah untuk melihat ucapan Anda.
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              const el = document.getElementById('testy-section');
              const elRect = el.getBoundingClientRect();
              window.scrollTo({ top: elRect.top + 850 });
              setOpenDialogSuccess(false);
            }}
            variant='contained'
            sx={{ textTransform: 'unset' }}
          >
            Lihat
          </Button>

          <Button
            onClick={() => {
              setOpenDialogSuccess(false);
            }}
            variant='text'
            sx={{ textTransform: 'unset' }}
          >
            Tutup
          </Button>
        </DialogActions>
      </Dialog>

      {createStory.isPending && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10000,
            backgroundColor: 'rgba(255,255,255,0.5)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <CircularProgress />
          <Box sx={{ color: '#000', textAlign: 'center' }}>
            Mengirimkan Ucapan ...
          </Box>
        </Box>
      )}
    </>
  );
}

const Story = ({ active, story, onPrevStory, onNextStory }) => {
  if (story.type === 'video')
    return (
      <StoryVideo
        active={active}
        onNextStory={onNextStory}
        onPrevStory={onPrevStory}
        story={story}
      />
    );

  if (story.type === 'audio')
    return (
      <StoryAudio
        active={active}
        onNextStory={onNextStory}
        onPrevStory={onPrevStory}
        story={story}
      />
    );

  return (
    <StoryText
      active={active}
      onNextStory={onNextStory}
      onPrevStory={onPrevStory}
      story={story}
    />
  );
};

const StoryVideo = ({ active, story, onPrevStory, onNextStory }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [play, setPlay] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  const onWaiting = () => {
    setIsBuffering(true);
  };

  const onPlay = () => {
    setIsBuffering(false);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener('waiting', onWaiting);
      videoRef.current.addEventListener('play', onPlay);
      videoRef.current.addEventListener('playing', onPlay);
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.removeEventListener('waiting', onWaiting);
        videoRef.current.removeEventListener('play', onPlay);
        videoRef.current.removeEventListener('playing', onPlay);
      }
    };
  }, []);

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
            // opacity: isBuffering ? 0.5 : 1,
          }}
          src={story.url}
          type={`video/${story.url.split('.').pop()}`}
        />

        {play && isBuffering && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(255,255,255,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <CircularProgress />
          </Box>
        )}

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            p: 1,
            pb: 2,
            background: 'linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,0.6))',

            minHeight: '20%',

            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            flexDirection: 'column',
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
            minHeight: '20%',

            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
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

const StoryAudio = ({ active, story, onPrevStory, onNextStory }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [play, setPlay] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const visualizerRef = useRef(null);

  const onWaiting = () => {
    setIsBuffering(true);
  };

  const onPlay = () => {
    setIsBuffering(false);
  };

  async function fetchAudioAsBlob(audioUrl) {
    try {
      const response = await fetch(audioUrl);

      // Check if the response is OK
      if (!response.ok) {
        throw new Error(
          `Failed to fetch audio: ${response.status} ${response.statusText}`
        );
      }

      // Convert the response to a Blob
      const audioBlob = await response.blob();
      return audioBlob;
    } catch (error) {
      console.error('Error fetching audio:', error);
      throw error;
    }
  }

  const timeUpdate = useCallback(
    (event) => {
      setCurrentTime(event.target.currentTime);
    },
    [setCurrentTime]
  );

  useEffect(() => {
    fetchAudioAsBlob(story.url).then(setAudioBlob);
  }, [story.url]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener('waiting', onWaiting);
      videoRef.current.addEventListener('play', onPlay);
      videoRef.current.addEventListener('playing', onPlay);
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.removeEventListener('waiting', onWaiting);
        videoRef.current.removeEventListener('play', onPlay);
        videoRef.current.removeEventListener('playing', onPlay);
      }
    };
  }, []);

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
          backgroundColor: '#f5dbd0',
        }}
      >
        <Box
          ref={videoRef}
          component='audio'
          playsInline
          muted={muted}
          // controls
          onEnded={() => {
            setPlay(false);
          }}
          onTimeUpdate={timeUpdate}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0,
            // opacity: isBuffering ? 0.5 : 1,
          }}
          src={story.url}
          // type={`video/${story.url.split('.').pop()}`}
        />

        {audioBlob && (
          <Box
            onClick={(e) => {
              e.stopPropagation();
              setPlay((v) => !v);
            }}
            sx={{
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <AudioVisualizer
              ref={visualizerRef}
              blob={audioBlob}
              width={250}
              height={75}
              barWidth={2}
              gap={1}
              barColor={'#ccc'}
              barPlayedColor={'#000'}
              currentTime={currentTime}
            />
          </Box>
        )}

        {play && isBuffering && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(255,255,255,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <CircularProgress />
          </Box>
        )}

        <Box
          sx={{
            top: '50px',
            position: 'absolute',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            // flexWrap: "wrap",
            height: '100%',
            width: '100%',
            flexDirection: 'column',
            overflowWrap: 'anywhere',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <Box sx={{ py: 4, px: 2, fontSize: '14px' }}>{story.owner}</Box>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            p: 1,
            pb: 2,
            // background: 'linear-gradient(0deg, rgba(0,0,0,0.6), rgba(0,0,0,0))',
            minHeight: '20%',

            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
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
                <Pause sx={{ color: '#000', width: '30px', height: '30px' }} />
              ) : (
                <PlayArrowRounded
                  sx={{ color: '#000', width: '30px', height: '30px' }}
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
                  sx={{ color: '#000', width: '25px', height: '25px' }}
                />
              ) : (
                <VolumeUp
                  sx={{ color: '#000', width: '25px', height: '25px' }}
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

const StoryText = ({ active, story, onPrevStory, onNextStory }) => {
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
          sx={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            // flexWrap: "wrap",
            height: '100%',
            width: '100%',
            flexDirection: 'column',
            overflowWrap: 'anywhere',
            textAlign: 'center',
            backgroundColor: '#f5dbd0',
          }}
        >
          <Box component='p' sx={{ px: 2 }}>
            {`"${story.text}"`}
          </Box>
          <Divider sx={{ my: 1, borderColor: '#000', width: '50px' }} />
          <Box sx={{ py: 4, px: 2, fontSize: '14px' }}>{story.owner}</Box>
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
