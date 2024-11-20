'use client';

import Box from '@mui/material/Box';
import {
  Button,
  ButtonGroup,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  TextField,
} from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowBack,
  RadioButtonChecked,
  Refresh,
  StopCircle,
} from '@mui/icons-material';
import { useRecordWebcam } from 'react-record-webcam';
import { useGetRecipient } from '@/services/recipient.service';
import { useRouter } from 'next/router';
import { useCreateStory, useGetStory } from '@/services/stories.service';
import { useSearchParams } from 'next/navigation';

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
  }, []);

  useEffect(() => {
    if (!!currStory) {
      // replace({
      //   pathname: '/',
      //   query: { recipient: _recipient, recs: 'MSUploaded' },
      // });
      window.location.href = `${process.env.NEXT_PUBLIC_APP_URI}?recipient=${_recipient}&recs=MSUploaded`;
      return;
    }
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

  console.log(recordingCam?.status, activeRecordings);

  return (
    <>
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

        {/* {recordingCam?.status && recordingCam.status !== 'INITIAL' && (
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
        )} */}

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
            zIndex:
              !recordingCam?.status || recordingCam.status === 'INITIAL'
                ? -1
                : 1,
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
            <h4>
              1. Pastikan Anda mengakses halaman ini melalui browser HP Anda,
              dan bukan dari aplikasi Instagram, dll.
            </h4>
            <h4>2. Muat Ulang Halaman Web</h4>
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
            <h4>3. Periksa dan Reset Izin Kamera</h4>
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
