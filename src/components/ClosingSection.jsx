import { Box, Divider } from '@mui/material';

export default function ClosingSection() {
  return (
    <Box
      sx={{
        backgroundColor: '#fcfcfc',
        p: 2,
        position: 'relative',
        color: '#000',
        pt: '100px',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px',
          mb: 2,
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i
          berkenan hadir dan memberikan doa restu kepada putra-putri kami. Atas
          kehadiran dan doa restunya kami ucapkan terima kasih.
        </Box>
        <Divider sx={{ width: '40%', borderColor: '#888', mb: 5 }} />
        <Box>Kami yang berbahagia</Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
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

      <Box
        sx={{ display: 'flex', gap: '12px', justifyContent: 'space-between' }}
      >
        <Box>
          <Box sx={{ fontSize: '14px', mb: 2 }}>Keluarga Besar</Box>
          <Box>Bpk. Sugiyanto.</Box>
          <Box>Ibu. Elly Nurlaili.</Box>
        </Box>

        <Box>
          <Box sx={{ fontSize: '14px', mb: 2 }}>Keluarga Besar</Box>
          <Box>Bpk. Jimmy Maronie, SH. MH.</Box>
          <Box>Ibu. Nurlenny Muin.</Box>
        </Box>
      </Box>
    </Box>
  );
}
