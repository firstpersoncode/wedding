import Box from '@mui/material/Box';
import Image from 'next/image';

export default function GallerySection() {

  return (
    <Box
      className='section-container'
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '200px',
          zIndex: 2,
          background: 'linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,1))',
        }}
      />

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',

          '& .landscape': {
            width: '100vw',
            height: '30vh',
            position: 'relative',
          },
        }}
      >
        <Box className='landscape'>
          <Box
            className='item'
            component='video'
            preload='auto'
            autoPlay
            loop
            muted
            playsInline
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              position: 'absolute',
              top: 0,
              left: 0,
            }}
          >
            <source src='/videos/bride-groom-1.mp4' type='video/mp4' />
          </Box>
        </Box>

        {/* <Box className='landscape'>
          <Image
            className='item right'
            src='/images/bride-groom-3.jpg'
            objectFit='cover'
            fill
            alt=""
          />
        </Box> */}

        <Box className='landscape'>
          <Image
            className='item left'
            src='/images/bride-groom-6.jpg'
            objectFit='cover'
            fill
            alt=""
          />
        </Box>

        <Box className='landscape'>
          <Image
            className='item bottom'
            src='/images/bride-groom-5.jpg'
            objectFit='cover'
            fill
            alt=""
          />
        </Box>
      </Box>

      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          zIndex: 2,
          background: 'linear-gradient(0deg, rgba(0,0,0,1), rgba(0,0,0,0))',
        }}
      />
    </Box>
  );
}
