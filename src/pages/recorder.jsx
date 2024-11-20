'use client';

import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import {
  Button,
  ButtonGroup,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  Portal,
  TextField,
} from '@mui/material';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Stories from 'react-insta-stories';
import {
  ArrowBack,
  CameraAlt,
  RadioButtonChecked,
  Refresh,
  StopCircle,
} from '@mui/icons-material';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useRecordWebcam } from 'react-record-webcam';
import CloseIcon from '@mui/icons-material/Close';
import { BottomSheet } from 'react-spring-bottom-sheet';
import {
  useGetRecipient,
  useGetRecipients,
} from '@/services/recipient.service';
import { useRouter } from 'next/router';
import { useCreateStory, useGetStory } from '@/services/stories.service';
import { useSearchParams } from 'next/navigation';
import Head from 'next/head';

export default function Recorder() {
  const [recordingCam, setRecordingCam] = useState(null);
  const [recordingId, setRecordingId] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recorded, setRecorded] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [text, setText] = useState('');
  const [totalSeconds, setTotalSeconds] = useState(0);
  const intervalRef = useRef(null);

  const { replace, back } = useRouter();

  const {
    activeRecordings,
    createRecording,
    openCamera,
    startRecording,
    stopRecording,
    clearAllRecordings,
    clearPreview,
    // closeCamera,
  } = useRecordWebcam({
    options: { fileType: 'webm' },
    mediaRecorderOptions: { mimeType: 'video/webm; codecs=vp8' },
    mediaTrackConstraints: { video: true, audio: true, aspectRatio: 1 / 2 },
  });

  const { data: recipient } = useGetRecipient();
  const createStory = useCreateStory(recipient);
  const { data: currStory } = useGetStory(recipient);

  const requestPermission = async () => {
    window.location.reload();
  };

  const startCountDown = () => {
    setTotalSeconds(0);
    intervalRef.current = setInterval(() => {
      setTotalSeconds((v) => v + 1);
    }, 1000);
  };

  const stopCountDown = () => {
    clearInterval(intervalRef.current);
  };

  const recordVideo = async () => {
    startCountDown();
    await startRecording(recordingId);
    setIsRecording(true);
  };

  const stopRecordVideo = async () => {
    stopCountDown();
    setIsRecording(false);
    const r = await stopRecording(recordingId);
    setRecorded(r);
  };

  const search = useSearchParams();
  const _recipient = search.get('recipient');

  useEffect(() => {
    if (!!currStory) {
      // replace({
      //   pathname: '/',
      //   query: { recipient: _recipient, recs: 'MSUploaded' },
      // });
      window.location.href = `${process.env.NEXT_PUBLIC_APP_URI}?recipient=${_recipient}&recs=MSUploaded`;
      return;
    }

    (async () => {
      const recording = await createRecording();
      setRecordingCam(recording);
      await openCamera(recording.id);
      setRecordingId(recording.id);
    })();

    return () => {
      (async () => {
        await clearAllRecordings();
      })();
    };
  }, [currStory, _recipient]);

  useEffect(() => {
    if (totalSeconds >= 30) {
      (async () => {
        stopCountDown();
        setIsRecording(false);
        const r = await stopRecording(recordingId);
        setRecorded(r);
      })();
    }
  }, [totalSeconds, recordingId]);

  useEffect(() => {
    if (createStory.isSuccess) {
      setOpenDialog(false);
      // replace({
      //   pathname: '/',
      //   query: { recipient: _recipient, recs: 'MSUploaded' },
      // });
      window.location.href = `${process.env.NEXT_PUBLIC_APP_URI}?recipient=${_recipient}&recs=MSUploaded`;
    }
  }, [createStory.isSuccess, _recipient]);

  return (
    <>
      <Head>
        <title>Nindy & Nasser&apos;s Wedding Invitation</title>
        <meta
          name='description'
          content='Sabtu, 7 Desember, 2024, 07:00 - 11:00 WIB, Restaurant Kampung Kecil Senayan, Jl. Tentara Pelajar. Grogol Utara, Kec. Kby. Lama, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12210. Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada putra-putri kami. Atas kehadiran dan doa restunya kami ucapkan terima kasih.'
        />
        <link rel='icon' href='/favicon.ico' />
        <meta property='image' content='/images/banner.jpg' />
        <meta property='og:image' content='/images/banner.jpg' />
        <meta
          property='og:image:alt'
          content='A beautiful wedding invitation for Nindy & Nasser'
        />
        <meta property='og:image:width' content='1200' />
        <meta property='og:image:height' content='630' />
      </Head>

      <Box
        sx={{
          backgroundColor: '#fcfcfc',
          minHeight: '100vh',
          // position: 'relative',
          // display: 'flex',
          // flexDirection: 'column',
          // justifyContent: 'center',
          // alignItems: 'center',
        }}
      >
        <Box
          sx={{
            p: 1,
            width: '100%',
            borderBottom: '1px solid #ccc',
            display: 'flex',
            justifyContent: 'space-between',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 2,
            backgroundColor: 'rgba(255,255,255,0.5)',
            backdropFilter: 'blur(2px)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <IconButton
              onClick={() => {
                back();
              }}
            >
              <ArrowBack />
            </IconButton>
            <Box component='p' sx={{ color: '#000' }}>
              Back
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            width: '100%',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'center',
          }}
        >
          {activeRecordings.map((recording) => (
            <Box
              key={recording.id}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'center',
                width: '100%',
                height: '100%',
                position: 'relative',
              }}
            >
              <Box
                component='video'
                sx={{
                  position: 'absolute',
                  objectFit: 'cover',
                  width: '100%',
                  height: '100%',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                }}
                ref={recording.webcamRef}
                autoPlay
                muted
                playsInline
              />
              <Box
                sx={{
                  position: 'absolute',
                  objectFit: 'cover',
                  width: '100%',
                  height: '100%',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                }}
                component='video'
                ref={recording.previewRef}
                autoPlay
                loop
                playsInline
              />
            </Box>
          ))}
        </Box>

        {!recordingCam?.status || recordingCam.status === 'INITIAL' ? (
          <Box
            sx={{
              color: '#000',
              px: 2,
              pt: '80px',
              position: 'relative',

              '& ul': {
                ml: 2,
                mb: 2,
              },
              '& li, & p': {
                mb: 1,
              },
              '& h3, & h4': {
                fontWeight: 700,
                mb: 2,
              },
            }}
          >
            <h3>Panduan Mengatasi Masalah Izin Kamera</h3>
            <Divider sx={{ mb: 2 }} />
            <p>
              Jika dialog izin kamera tidak muncul atau Anda sebelumnya telah
              menolak izin, ikuti langkah-langkah berikut:
            </p>
            <h4>1. Muat Ulang Halaman Web</h4>
            <ul>
              <li>
                Klik tombol <strong>&lsquo;Muat Ulang&lsquo;</strong> di browser
                Anda, biasanya berupa ikon panah melingkar di dekat bilah
                alamat, atau gunakan tombol{' '}
                <Button
                  variant='outlined'
                  sx={{ textTransform: 'unset' }}
                  onClick={requestPermission}
                  startIcon={<Refresh />}
                  size='small'
                >
                  Muat ulang
                </Button>{' '}
                ini.
              </li>
              <li>Coba akses kamera lagi.</li>
            </ul>
            <h4>2. Periksa dan Reset Izin Kamera</h4>
            <ul>
              <li>
                Buka <strong>Pengaturan Browser</strong>:
                <ul>
                  <li>
                    <strong>Google Chrome:</strong> Klik ikon tiga titik &gt;{' '}
                    <strong>Pengaturan</strong> &gt;{' '}
                    <strong>Setelan Situs</strong> &gt; <strong>Kamera</strong>.
                  </li>
                  <li>
                    <strong>Mozilla Firefox:</strong> Klik ikon menu (tiga
                    garis) &gt; <strong>Pengaturan</strong> &gt;{' '}
                    <strong>Privasi & Keamanan</strong> &gt; bagian{' '}
                    <strong>Izin</strong> &gt; <strong>Kamera</strong>.
                  </li>
                  <li>
                    <strong>Microsoft Edge:</strong> Klik ikon tiga titik &gt;{' '}
                    <strong>Pengaturan</strong> &gt; <strong>Izin Situs</strong>{' '}
                    &gt; <strong>Kamera</strong>.
                  </li>
                </ul>
              </li>
              <li>
                Cari nama situs web yang Anda gunakan, lalu hapus atau reset
                izinnya.
              </li>
              <li>Muat ulang halaman.</li>
            </ul>

            <p>
              Jika masalah tetap terjadi, pastikan kamera Anda berfungsi dan
              tidak sedang digunakan oleh aplikasi lain.
            </p>
          </Box>
        ) : (
          <Box
            sx={{
              color: '#000 !important',
              p: 2,
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 2,
              backgroundColor: '#fcfcfc',
            }}
          >
            <Box sx={{ textAlign: 'center' }}>
              {!recorded ? (
                <>
                  <Box component='p' sx={{ fontSize: '14px', mb: 1 }}>
                    Rekam ucapan Anda dalam bentuk video pendek dengan menekan
                    tombol di bawah ini
                  </Box>
                  <Box component='p' sx={{ fontSize: '14px', mb: 2 }}>
                    Maksimal durasi video 30 detik
                  </Box>

                  <IconButton
                    onClick={!isRecording ? recordVideo : stopRecordVideo}
                  >
                    {!isRecording ? (
                      <RadioButtonChecked
                        sx={{
                          width: '50px',
                          height: '50px',
                          color: (theme) => theme.palette.error.main,
                        }}
                      />
                    ) : (
                      <StopCircle
                        sx={{
                          width: '50px',
                          height: '50px',
                        }}
                      />
                    )}
                  </IconButton>
                </>
              ) : (
                <ButtonGroup>
                  <Button
                    color='error'
                    onClick={async () => {
                      setRecorded(null);
                      await clearPreview(recordingId);
                    }}
                  >
                    Hapus
                  </Button>
                  <Button
                    onClick={() => {
                      setOpenDialog(true);
                    }}
                  >
                    Kirim
                  </Button>
                </ButtonGroup>
              )}
            </Box>
          </Box>
        )}
      </Box>

      <Dialog
        maxWidth='xl'
        fullWidth
        open={openDialog}
        onClose={() => setOpenDialog(false)}
      >
        <DialogContent>
          <TextField
            fullWidth
            label='Pesan'
            placeholder='Ucapan Anda'
            multiline
            minRows={3}
            maxRows={6}
            slotProps={{
              htmlInput: { maxLength: 125 },
            }}
            helperText={`${text.length} / 125 ${
              text.length >= 125 ? 'Melebihi jumlah maksimum' : ''
            }`}
            error={text.length >= 125}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={async () => {
              const formData = new FormData();
              formData.append(
                'file',
                recorded.blob,
                `${recorded.fileName}.${recorded.fileType}`
              );

              createStory.mutate({
                duration: totalSeconds,
                text,
                path: `${recorded.fileName}.${recorded.fileType}`,
                file: formData,
                configs: {
                  contentType: recorded.mimeType,
                },
              });
            }}
          >
            Kirim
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
