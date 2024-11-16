import { Box, Divider, IconButton } from '@mui/material';

export const normalizeUserStories = ({ data, muted }) => {
  return data.map((d) => {
    let normalizeData = { stories: [] };

    if (d.stories.length)
      normalizeData.stories = d.stories.map((story, index) => {
        let normalize = { index };

        // normalize.type = 'component';
        normalize.duration = story.duration * 1000;
        normalize.content = () => {
          //   const [muted, setMuted] = useState(true);
          return (
            <Box
              sx={{
                width: '100vw',
                height: '100vh',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                zIndex: 3,
              }}
            >
              <Box
                component='video'
                preload='auto'
                autoPlay
                loop
                playsInline
                muted={muted}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
              >
                <source
                  src={story.url}
                  type={`video/${story.url.split('.').pop()}`}
                />
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'column',
                  bottom: '100px',
                  left: 0,
                  right: 0,
                }}
              >
                <Box component='p' sx={{ textAlign: 'center' }}>
                  {story.text}
                </Box>
                <Divider
                  sx={{ width: '50px', borderColor: '#fcfcfc', my: 2 }}
                />
                <Box component='p' sx={{ textAlign: 'center' }}>
                  {d.recipient}
                </Box>
              </Box>
            </Box>
          );
        };

        return normalize;
      });

    return normalizeData;
  });
};
