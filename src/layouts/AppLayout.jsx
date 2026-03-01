import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Container, Box } from '@mui/material';
import Navbar from '../components/Navbar';
import useAuthStore from '../stores/useAuthStore';

const AppLayout = () => {
  const initAuth = useAuthStore((s) => s.initAuth);

  useEffect(() => {
    initAuth();
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  );
};

export default AppLayout;