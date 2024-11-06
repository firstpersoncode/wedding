import { Box, Divider } from '@mui/material';

export default function OpeningSection() {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      <Box component='p' sx={{ fontSize: '30px' }}>
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيْمِ
      </Box>

      <Divider sx={{ my: 4, width: '80%', borderColor: '#555' }} />

      <Box component='p' sx={{ fontSize: '24px' }}>
        اَلسَلامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَا تُهُ
      </Box>

      <Box
        // ref={infoScrollRef}
        component='span'
        sx={{
          position: 'absolute',
          bottom: '50px',
          left: '50%',
          transform: 'translateX(-50%)',
          p: 2,
          animation: 'bounce 1s infinite alternate',
          color: '#666',
          // opacity: 0,
          fontSize: '12px',
        }}
      >
        Scroll
      </Box>
    </Box>
  );
}
