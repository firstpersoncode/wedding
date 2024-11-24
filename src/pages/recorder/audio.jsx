import { useGetRecipient } from '@/services/recipient.service';
import { useCreateStory, useGetStory } from '@/services/stories.service';
import { ArrowBack, Mic, StopCircle } from '@mui/icons-material';
import {
  Box,
  Button,
  ButtonGroup,
  CircularProgress,
  IconButton,
} from '@mui/material';

import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { useAudioRecorder } from 'react-audio-voice-recorder';
import { LiveAudioVisualizer } from 'react-audio-visualize';

export default function Recorder() {
  const [audioData, setAudioData] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const intervalRef = useRef(null);

  const {
    startRecording,
    stopRecording,
    recordingBlob,
    isRecording,
    mediaRecorder,
  } = useAudioRecorder();

  const { back } = useRouter();

  const search = useSearchParams();
  const _recipient = search.get('recipient');

  const { data: recipient } = useGetRecipient();
  const createStory = useCreateStory(recipient);
  const { data: currStory } = useGetStory(recipient);

  const startCountDown = () => {
    setTotalSeconds(0);
    intervalRef.current = setInterval(() => {
      setTotalSeconds((v) => v + 1);
    }, 1000);
  };

  const stopCountDown = () => {
    clearInterval(intervalRef.current);
  };

  const onStart = () => {
    startCountDown();
    startRecording();
  };
  const onStop = () => {
    stopCountDown();
    stopRecording();
  };

  useEffect(() => {
    setIsReady(true);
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
    if (createStory.isSuccess) {
      // setOpenDialog(false);
      // replace({
      //   pathname: '/',
      //   query: { recipient: _recipient, recs: 'MSUploaded' },
      // });
      window.location.href = `${process.env.NEXT_PUBLIC_APP_URI}?recipient=${_recipient}&recs=MSUploaded`;
    }
  }, [createStory.isSuccess, _recipient]);

  useEffect(() => {
    if (totalSeconds >= 30) {
      (async () => {
        stopCountDown();
      })();
    }
  }, [totalSeconds]);

  useEffect(() => {
    if (isRecording) {
      startCountDown();
    } else {
      stopCountDown();
    }
  }, [isRecording]);

  useEffect(() => {
    if (!isRecording && recordingBlob) {
      setAudioData({
        blob: recordingBlob,
        url: URL.createObjectURL(recordingBlob),
      });
    }
  }, [isRecording, recordingBlob]);

  console.log(mediaRecorder);

  return (
    <>
      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: '#fcfcfc',
          display: 'flex',
          flexDirection: 'column',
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
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {isRecording && mediaRecorder && (
            <LiveAudioVisualizer
              mediaRecorder={mediaRecorder}
              width={250}
              height={75}
            />
          )}

          {audioData && (
            <Box
              sx={{
                position: 'absolute',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
              controls
              playsInline
              controlsList='nodownload'
              component='audio'
              src={audioData.url}
            />
          )}
        </Box>

        {isReady && !audioData && (
          <Box
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              p: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
            }}
          >
            <Box sx={{ textAlign: 'center', color: '#000' }}>
              <Box component='p' sx={{ fontSize: '14px', mb: 1 }}>
                Rekam ucapan Anda dalam bentuk voice note dengan menekan tombol
                di bawah ini
              </Box>
              <Box component='p' sx={{ fontSize: '14px', mb: 2 }}>
                Maksimal durasi rekaman 30 detik
              </Box>
            </Box>

            <IconButton
              sx={{ borderRadius: '50%', border: '1px solid #888' }}
              onClick={isRecording ? onStop : onStart}
            >
              {isRecording ? (
                <StopCircle sx={{ width: '35px', height: '35px' }} />
              ) : (
                <Mic sx={{ width: '35px', height: '35px' }} />
              )}
            </IconButton>
          </Box>
        )}

        {audioData && (
          <Box
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              p: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
            }}
          >
            <ButtonGroup>
              <Button
                color='error'
                onClick={() => {
                  setAudioData(null);
                }}
              >
                Hapus
              </Button>
              <Button
                color='info'
                onClick={() => {
                  const formData = new FormData();
                  const path = `${Date.now()}.webm`;

                  formData.append('file', audioData.blob, path);

                  createStory.mutate({
                    path,
                    file: formData,
                    configs: {
                      contentType: 'audio/webm;codecs=opus',
                    },
                    type: 'audio',
                  });
                }}
              >
                Kirim
              </Button>
            </ButtonGroup>
          </Box>
        )}
      </Box>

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
