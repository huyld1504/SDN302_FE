import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/useAuthStore';
import useQuizStore from '../stores/useQuizStore';

const HomePage = () => {
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const isAuthenticated = !!token;
  const { quizzes, fetchQuizzes } = useQuizStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const featuredQuizzes = quizzes.slice(0, 6);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 6,
          bgcolor: 'primary.main',
          color: 'white',
          borderRadius: 2,
          mb: 4,
        }}
      >
        <Typography variant="h3" gutterBottom>
          Welcome to QuizBank
        </Typography>
        <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
          Test your knowledge with interactive quizzes
        </Typography>
        {isAuthenticated ? (
          <Button
            variant="contained"
            color="secondary"
            size="large"
            component={Link}
            to="/quizzes"
          >
            Browse Quizzes
          </Button>
        ) : (
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              component={Link}
              to="/login"
            >
              Login
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/register"
              sx={{ color: 'white', borderColor: 'white' }}
            >
              Register
            </Button>
          </Box>
        )}
      </Box>

      {/* Welcome message */}
      {isAuthenticated && user && (
        <Typography variant="h5" sx={{ mb: 3 }}>
          Hello, {user.username}! 👋
        </Typography>
      )}

      {/* Featured Quizzes */}
      {featuredQuizzes.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom>
            {isAuthenticated ? 'Available Quizzes' : 'Featured Quizzes'}
          </Typography>
          <Grid container spacing={3}>
            {featuredQuizzes.map((quiz) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={quiz._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" gutterBottom>
                      {quiz.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {quiz.description || 'No description'}
                    </Typography>
                    <Chip
                      label={`${quiz.questions?.length || 0} questions`}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </CardContent>
                  <CardActions>
                    {isAuthenticated ? (
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => navigate(`/quizzes/${quiz._id}`)}
                      >
                        View Quiz
                      </Button>
                    ) : (
                      <Button size="small" component={Link} to="/login">
                        Login to view
                      </Button>
                    )}
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {quizzes.length > 6 && isAuthenticated && (
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Button variant="outlined" component={Link} to="/quizzes">
                View All Quizzes
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default HomePage;