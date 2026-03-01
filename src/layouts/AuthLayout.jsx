import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import useAuthStore from '../stores/useAuthStore';

const AuthLayout = () => {
  const token = useAuthStore((s) => s.token);

  // Redirect to home if already logged in
  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '70vh',
      }}
    >
      <Outlet />
    </Box>
  );
};

export default AuthLayout;