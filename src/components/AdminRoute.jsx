import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Alert, Container } from '@mui/material';
import useAuthStore from '../stores/useAuthStore';

const AdminRoute = ({ children }) => {
  const user = useAuthStore((s) => s.user);

  if (user?.role !== 'admin') {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">
          Access Denied. You need admin privileges to view this page.
        </Alert>
      </Container>
    );
  }

  return children || <Outlet />;
};

export default AdminRoute;
