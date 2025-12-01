'use client';

import { Box, CircularProgress, Typography } from '@mui/material';

export default function LoadingState() {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        gap: 2
      }}
    >
      <CircularProgress size={60} thickness={4} />
      <Typography variant="body1" color="text.secondary">
        Carregando...
      </Typography>
    </Box>
  );
}

