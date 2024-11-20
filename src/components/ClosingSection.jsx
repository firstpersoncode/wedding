import { Box, Divider } from '@mui/material';
import Image from 'next/image';

export default function ClosingSection() {
  return (
    <Box
      sx={{
        backgroundColor: '#fcfcfc',
        position: 'relative',
        color: '#000',
        pt: '100px',
      }}
    >
      <Box sx={{ position: 'relative' }}>
      <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            zIndex: 2,
            background:
              'linear-gradient(0deg, rgba(255,255,255,0), rgba(255,255,255,1))',
          }}
        />

        <Box
          sx={{
            width: '100vw',
            pb: '40vh',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Image
            src='/images/bride-groom-4.jpg'
            objectFit='cover'
            fill
            alt=''
          />
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            zIndex: 2,
            background:
              'linear-gradient(0deg, rgba(255,255,255,1), rgba(255,255,255,0))',
          }}
        />
      </Box>

      <Box
        sx={{
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px',
          mb: 2,
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada
          putra-putri kami. Atas kehadiran dan doa restunya kami ucapkan terima
          kasih.
        </Box>
        <Divider sx={{ width: '40%', borderColor: '#888', mb: 5 }} />
        <Box>Kami yang berbahagia</Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              transform: 'scale(2)',
              opacity: 0.05,
            }}
          >
            <Image
              src='/images/heart-border.png'
              alt=''
              fill
              objectFit='cover'
            />
          </Box>

          <Box
            className='monsieur'
            sx={{ fontSize: '45px', transform: 'translateX(-50px)' }}
          >
            Nindy
          </Box>
          <Box sx={{ fontSize: '24px' }}>&</Box>
          <Box
            className='monsieur'
            sx={{ fontSize: '45px', transform: 'translateX(50px)' }}
          >
            Nasser
          </Box>
        </Box>
      </Box>

      <Box sx={{ px: 2, fontSize: '14px', my: 3, textAlign: 'center' }}>
        Beserta
        <br />
        Keluarga Besar
      </Box>

      <Box
        sx={{
          px: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Box>Bpk. Sugiyanto.</Box>
          <Box>Ibu. Elly Nurlaili.</Box>
        </Box>

        <Box sx={{ textAlign: 'center' }}>&</Box>

        <Box sx={{ textAlign: 'center' }}>
          <Box>Bpk. H. Jimmy Maronie, SH. MH.</Box>
          <Box>Ibu. Hj. Nurlenny Muin.</Box>
        </Box>
      </Box>
    </Box>
  );
}
