import { Close } from '@mui/icons-material';
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Snackbar,
  TextField,
} from '@mui/material';
import { useState } from 'react';

export default function Generator() {
  const [recipient, setRecipient] = useState('');
  const [text, setText] = useState('');
  const [plainText, setPlainText] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [eligible, setEligible] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function generateText() {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URI;
    const res = `Assalamualaikum Wr. Wb.

Yth. _Bapak/Ibu/Saudara/i_ _*${recipient}*_

Tanpa mengurangi rasa hormat, perkenankan Kami mengundang Anda untuk menghadiri acara pernikahan putra-putri Kami.
  
Berikut link undangan Kami, untuk info lengkap dari acara bisa kunjungi : 
${baseUrl}?recipient=${encodeURIComponent(recipient)}
  
Merupakan suatu kehormatan dan kebahagiaan bagi Kami apabila _Bapak/Ibu/Saudara/i_ berkenan hadir dan memberikan doa restu kepada putra-putri Kami. Atas kehadiran dan doa restunya kami ucapkan terima kasih.
  
*Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.*

Terima kasih banyak atas perhatiannya.

Hormat Kami,
> Keluarga besar Anindya Salsabila & Nasser Maronie, S. Si.`;

    const resPlain = `Assalamualaikum Wr. Wb.

Yth. Bapak/Ibu/Saudara/i ${recipient}

Tanpa mengurangi rasa hormat, perkenankan Kami mengundang Anda untuk menghadiri acara pernikahan putra-putri Kami.
  
Berikut link undangan Kami, untuk info lengkap dari acara bisa kunjungi : 
${baseUrl}?recipient=${encodeURIComponent(recipient)}
  
Merupakan suatu kehormatan dan kebahagiaan bagi Kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada putra-putri Kami. Atas kehadiran dan doa restunya kami ucapkan terima kasih.
  
*Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.*

Terima kasih banyak atas perhatiannya.

Hormat Kami,
Keluarga besar Anindya Salsabila & Nasser Maronie, S. Si.`;

    setText(res);
    setPlainText(resPlain);
  }

  return (
    <>
      <Dialog maxWidth='xl' fullWidth open={!eligible}>
        <DialogContent>
          <TextField
            label='Password'
            fullWidth
            type='password'
            value={password}
            onChange={(e) => {
              setError('');
              setPassword(e.target.value);
            }}
            sx={{ mb: 2 }}
            error={!!error}
            helperText={error}
          />

          <Button
            fullWidth
            disabled={!password}
            variant='contained'
            onClick={() => {
              if (password === process.env.NEXT_PUBLIC_GENERATOR_KEY)
                setEligible(true);
              else setError('Wrong Password');
            }}
            size='large'
          >
            Submit
          </Button>
        </DialogContent>
      </Dialog>

      {eligible && (
        <Box
          sx={{
            backgroundColor: '#fcfcfc',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            p: 2,
            minHeight: '100vh',
          }}
        >
          <TextField
            label='Nama Penerima'
            placeholder='Contoh: Anindya Salsabila'
            fullWidth
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />

          <TextField
            label='Text Undangan'
            fullWidth
            multiline
            minRows={6}
            value={text}
            disabled={!text}
            // onChange={(e) => setText(e.target.value)}
            onFocus={() => {
              if (text) {
                navigator.clipboard.writeText(text);
                setIsCopied(true);
              }
            }}
          />

          <TextField
            label='Text Undangan'
            fullWidth
            multiline
            minRows={6}
            value={plainText}
            disabled={!plainText}
            // onChange={(e) => setText(e.target.value)}
            onFocus={() => {
              if (plainText) {
                navigator.clipboard.writeText(plainText);
                setIsCopied(true);
              }
            }}
          />

          <Button
            disabled={!recipient}
            variant='contained'
            fullWidth
            onClick={generateText}
          >
            Generate
          </Button>
        </Box>
      )}

      <Snackbar
        open={isCopied}
        autoHideDuration={6000}
        onClose={() => {
          setIsCopied(false);
        }}
        message='Text Undangan berhasil disalin.'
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
