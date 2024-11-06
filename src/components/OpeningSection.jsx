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
        maxWidth: "600px",
        mx: "auto",
      }}
    >
      <Box component='p' sx={{ fontSize: '40px' }}>
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيْمِ
      </Box>

      <Divider sx={{ width: '80%', my: 6, borderColor: '#555' }} />

      <Box component='p' sx={{ '& span': { color: '#888' }, mb: 2 }}>
        <span>Yth.</span> {_recipient}
      </Box>
      <Box component='p' sx={{ fontSize: '12px', color: '#888' }}>
        di tempat
      </Box>

      {/* <Box
        component='p'
        className='centralwell'
        sx={{ fontSize: '40px', mb: 2 }}
      >
        Undangan Pernikahan
      </Box>

      <Box component='p'  className='centralwell'  sx={{ fontSize: '30px', mb: 2 }}>Nasser & Nindy</Box> */}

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
