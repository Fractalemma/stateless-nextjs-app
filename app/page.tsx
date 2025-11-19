'use client';

import { Brightness4, Brightness7 } from '@mui/icons-material';
import { Box, Button, Container, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useThemeMode } from './AppThemeProvider';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { mode, toggleTheme } = useThemeMode();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: mode === 'light' 
          ? 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' 
          : 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header with theme toggle */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '1.5rem 2rem',
        }}
      >
        <Button
          onClick={toggleTheme}
          variant="contained"
          startIcon={mode === 'light' ? <Brightness4 /> : <Brightness7 />}
          sx={{
            borderRadius: '2rem',
            textTransform: 'none',
            fontSize: '1rem',
          }}
        >
          {mode === 'light' ? 'Dark' : 'Light'}
        </Button>
      </Box>

      {/* Main content */}
      <Container
        maxWidth="sm"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              marginBottom: '1rem',
              background: mode === 'light'
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Welcome!
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: mode === 'light' ? '#333' : '#ddd',
              lineHeight: 1.8,
            }}
          >
            This is your Next.js app with Material UI and Tailwind CSS integrated.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
