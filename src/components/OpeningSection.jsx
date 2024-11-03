import { Box } from '@mui/material';

export default function OpeningSection() {
  return (
    <>
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <Box component='p' sx={{ fontSize: '30px' }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيْمِ
        </Box>
      </Box>
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <Box component='p' sx={{ fontSize: '30px' }}>
          اَلسَلامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَا تُهُ
        </Box>
      </Box>
    </>
  );
}
