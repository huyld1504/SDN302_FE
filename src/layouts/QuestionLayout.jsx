import React from 'react';
import { Outlet } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import AdminRoute from '../components/AdminRoute';

const QuestionLayout = () => {
  return (
    <ProtectedRoute>
      <AdminRoute>
        <Outlet />
      </AdminRoute>
    </ProtectedRoute>
  );
};

export default QuestionLayout;