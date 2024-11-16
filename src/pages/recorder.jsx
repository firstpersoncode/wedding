'use client';

import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Image from 'next/image';
import {
  Button,
  ButtonGroup,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  TextField,
} from '@mui/material';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Stories from 'react-insta-stories';
import {
  ArrowBack,
  CameraAlt,
  RadioButtonChecked,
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
import { useCreateStory } from '@/services/stories.service';

export default function Recorder() {
  const [recordingCam, setRecordingCam] = useState(null);
  const [recordingId, setRecordingId] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recorded, setRecorded] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [text, setText] = useState('');
  const [totalSeconds, setTotalSeconds] = useState(0);
  const intervalRef = useRef(null);

  const router = useRouter();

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
    if (totalSeconds >= 15) {
      (async () => {
        stopCountDown();
        setIsRecording(false);
        const r = await stopRecording(recordingId);
        setRecorded(r);
      })();
    }
  }, [totalSeconds, recordingId]);

  return (
    <>
      <Box
        sx={{
          backgroundColor: '#fcfcfc',
          height: '100vh',
          position: 'relative',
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
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <IconButton
              onClick={() => {
                router.back();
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
          {recordingCam?.status && recordingCam.status !== 'INITIAL' ? (
            <Box sx={{ textAlign: 'center' }}>
              {!recorded ? (
                <>
                  <Box component='p' sx={{ fontSize: '14px', mb: 1 }}>
                    Rekam ucapan Anda dalam bentuk video pendek dengan menekan
                    tombol di bawah ini
                  </Box>
                  <Box component='p' sx={{ fontSize: '14px', mb: 2 }}>
                    Maksimal durasi video 15 detik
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
          ) : (
            <Box sx={{ textAlign: 'center', color: '#000' }}>
              Izinkan aplikasi untuk mengakses camera
            </Box>
          )}
        </Box>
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

              router.back();
            }}
          >
            Kirim
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
