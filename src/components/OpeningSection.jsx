import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

export default function OpeningSection() {
  const search = useSearchParams();
  const recipient = search.get('recipient');
  const _recipient = useMemo(() => {
    if (recipient) {
      return decodeURIComponent(recipient).toString().replace(/-_/g, ' ');
    }
    return 'Penerima';
  }, [recipient]);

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
        maxWidth: '600px',
        mx: 'auto',
      }}
    >
      <Box
        component='p'
        sx={{
          position: 'absolute',
          top: '50px',
          textAlign: 'center',
          width: '100%',
          fontSize: '24px',
        }}
      >
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيْمِ
      </Box>

      <Box component='p' sx={{ fontSize: '24px', '& span': { color: '#888' } }}>
        <span>Yth.</span> {_recipient}
      </Box>
      <Divider
        sx={{ borderColor: '#fff', opacity: 0.3, width: '50%', my: 3 }}
      />
      <Box component='p' sx={{ color: '#888' }}>
        di tempat
      </Box>

      {/* <Box
        component='p'
        className='corinthia'
        sx={{ fontSize: '40px', mb: 2 }}
      >
        Undangan Pernikahan
      </Box>

      <Box component='p'  className='corinthia'  sx={{ fontSize: '30px', mb: 2 }}>Nasser & Nindy</Box> */}

      <Box
        // ref={infoScrollRef}
        component='span'
        sx={{
          position: 'absolute',
          bottom: '50px',
          width: '100%',
          textAlign: 'center',
          animation: 'bounce 1s infinite alternate',
          color: '#666',
        }}
      >
        Scroll
      </Box>
    </Box>
  );
}
