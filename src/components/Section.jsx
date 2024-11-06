import Box from '@mui/material/Box';

export default function Section({ children }) {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        flexDirection: 'column',
      }}
    >
      {children}
    </Box>
  );
}
