import React, { useEffect, useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  TextField,
  Box,
  IconButton,
  Alert,
  Chip,
} from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import useQuizStore from '../../stores/useQuizStore';
import useAuthStore from '../../stores/useAuthStore';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmDialog from '../../components/ConfirmDialog';

const QuizListPage = () => {
  const { quizzes, loading, error, fetchQuizzes, deleteQuiz } = useQuizStore();
  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchQuizzes();
  }, [fetchQuizzes]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchQuizzes(search || undefined);
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteQuiz(deleteId);
      } catch (err) {
        console.error('Failed to delete quiz:', err);
      }
      setDeleteId(null);
    }
  };

  if (loading) return <LoadingSpinner message="Loading quizzes..." />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Quizzes</Typography>
        {isAdmin && (
          <Button variant="contained" component={Link} to="/quizzes/create">
            Create Quiz
          </Button>
        )}
      </Box>

      {/* Search */}
      <Box component="form" onSubmit={handleSearch} sx={{ mb: 3, display: 'flex', gap: 1 }}>
        <TextField
          size="small"
          placeholder="Search quizzes by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flexGrow: 1 }}
        />
        <Button type="submit" variant="outlined">
          Search
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {quizzes.length === 0 ? (
        <Alert severity="info">No quizzes found.</Alert>
      ) : (
        <Grid container spacing={3}>
          {quizzes.map((quiz) => (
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
                <CardActions sx={{ justifyContent: 'space-between' }}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => navigate(`/quizzes/${quiz._id}`)}
                  >
                    View Details
                  </Button>
                  {isAdmin && (
                    <Box>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate(`/quizzes/${quiz._id}/edit`)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteId(quiz._id)}
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Quiz"
        message="Are you sure you want to delete this quiz? All its questions will also be deleted."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default QuizListPage;
