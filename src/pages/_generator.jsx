import { Box, Button, TextField } from '@mui/material';
import { useState } from 'react';

export default function Generator() {
  const [recipient, setRecipient] = useState('');
  const [text, setText] = useState('');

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
> Keluarga besar Nindy & Nasser`;

    setText(res);
  }

  return (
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
        placeholder='Tanpa menggunakan Bapak/Ibu/Saudara/i. Contoh: Anindya Salsabila'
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
        onChange={(e) => setText(e.target.value)}
        onFocus={() => {
          navigator.clipboard.writeText(text);
        }}
      />

      <Button variant='contained' fullWidth onClick={generateText}>
        Generate
      </Button>
    </Box>
  );
}
