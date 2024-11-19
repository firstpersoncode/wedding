import { Box } from "@mui/material";
import Image from "next/image";

export default function PaymentSection() {
  return (
    <Box sx={{
        backgroundColor: "#fcfcfc",
        position: "relative"
    }}>
      <Box
        sx={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          py: 2,
          gap: '12px',
        }}
      >
        <Image src='/images/border-0.png' alt='' width={200} height={30} />
        <Box sx={{color: "#000"}}>Wedding Gift</Box>
        {/* {currStory ? (
          <>
            {stories.length > 1 && (
              <Button
                variant='contained'
                onClick={() => {
                  const index = stories.findIndex((s) => s.id === currStory.id);
                  sliderRef?.slickGoTo(index);
                }}
                sx={{ textTransform: 'unset', backgroundColor: '#664b40' }}
              >
                Ucapan Saya
              </Button>
            )}
          </>
        ) : (
          <Button
            variant='contained'
            onClick={() => {
              router.push({
                pathname: '/recorder',
                query: { recipient },
              });
            }}
            sx={{ textTransform: 'unset', backgroundColor: '#664b40' }}
            startIcon={<Videocam />}
          >
            Kirim Ucapan
          </Button>
        )} */}
      </Box>
    </Box>
  );
}
