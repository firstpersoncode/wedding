import { Close, CopyAll } from '@mui/icons-material';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  IconButton,
  Snackbar,
} from '@mui/material';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function GiftSectionV1() {
  const [isCopied, setIsCopied] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  return (
    <>
      <Box
        sx={{
          backgroundColor: '#fcfcfc',
          position: 'relative',
          py: '50px',
        }}
      >
        <Box
          sx={{
            p: 2,
            gap: '12px',
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <Image src='/images/border-1.png' alt='' width={200} height={30} />
            <Box
              className='corinthia'
              sx={{ color: '#000', my: 2, fontSize: '30px' }}
            >
              Wedding Gift
            </Box>
          </Box>
          <Box sx={{ color: '#000', mb: 4, textAlign: 'center' }}>
            Untuk keluarga dan teman-teman yang ingin mengirimkan hadiah, kami
            akan dengan senang hati menerimanya.
            <br />
            Tekan tombol berikut untuk menyalin nomor rekening kami yang tertera
            di setiap tombol
          </Box>
          {isMounted && (
            <>
              <Card sx={{ mb: 2 }}>
                <CardActionArea
                  onClick={() => {
                    navigator.clipboard.writeText('8950391881');
                    setIsCopied(true);
                  }}
                >
                  <CardContent
                    sx={{
                      p: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flex: 1,
                      }}
                    >
                      <Image
                        src='/images/bca.jpg'
                        alt=''
                        width={65}
                        height={30}
                        // style={{ transform: 'translate(-15px, -15px)' }}
                      />
                      <Box
                        sx={{
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <Box>
                          <Box
                            className='arial'
                            sx={{ mb: 2, fontWeight: 'bold' }}
                          >
                            Anindya Salsabila
                          </Box>
                          <Box className='arial' sx={{ fontSize: '18px' }}>
                            8950391881
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                    <IconButton>
                      <CopyAll />
                    </IconButton>
                  </CardContent>
                </CardActionArea>
              </Card>
              <Card>
                <CardActionArea
                  onClick={() => {
                    navigator.clipboard.writeText('1090017816182');
                    setIsCopied(true);
                  }}
                >
                  <CardContent
                    sx={{
                      p: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <Box
                      sx={{ display: 'flex', alignItems: 'center', flex: 1 }}
                    >
                      <Image
                        src='/images/mandiri.png'
                        alt=''
                        width={80}
                        height={35}
                        // style={{ transform: 'translate(-5px, -15px)' }}
                      />
                      <Box
                        sx={{
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <Box>
                          <Box
                            className='arial'
                            sx={{ mb: 2, fontWeight: 'bold' }}
                          >
                            Nasser Maronie
                          </Box>
                          <Box className='arial' sx={{ fontSize: '18px' }}>
                            1090017816182
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                    <IconButton>
                      <CopyAll />
                    </IconButton>
                  </CardContent>
                </CardActionArea>
              </Card>
            </>
          )}
        </Box>
      </Box>

      <Snackbar
        open={isCopied}
        autoHideDuration={6000}
        onClose={() => {
          setIsCopied(false);
        }}
        message='No. Rekening berhasil disalin'
        action={
          <IconButton
            size='small'
            aria-label='close'
            color='inherit'
            onClick={() => setIsCopied(false)}
          >
            <Close fontSize='small' />
          </IconButton>
        }
      />
    </>
  );
}
