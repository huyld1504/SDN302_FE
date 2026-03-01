import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import useQuizStore from '../../stores/useQuizStore';
import LoadingSpinner from '../../components/LoadingSpinner';

const QuizFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { currentQuiz, loading, fetchQuizById, createQuiz, updateQuiz } = useQuizStore();
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { title: '', description: '' },
  });

  useEffect(() => {
    if (isEdit) {
      fetchQuizById(id);
    }
  }, [id, isEdit, fetchQuizById]);

  useEffect(() => {
    if (isEdit && currentQuiz) {
      reset({
        title: currentQuiz.title || '',
        description: currentQuiz.description || '',
      });
    }
  }, [currentQuiz, isEdit, reset]);

  const onSubmit = async (data) => {
    setSubmitError('');
    setSubmitting(true);
    try {
      if (isEdit) {
        await updateQuiz(id, data);
        navigate(`/quizzes/${id}`);
      } else {
        const quiz = await createQuiz(data);
        navigate(`/quizzes/${quiz._id}`);
      }
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to save quiz');
    } finally {
      setSubmitting(false);
    }
  };

  if (isEdit && loading) return <LoadingSpinner message="Loading quiz..." />;

  return (
    <Box>
      <Button onClick={() => navigate(isEdit ? `/quizzes/${id}` : '/quizzes')} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Typography variant="h4" gutterBottom>
        {isEdit ? 'Edit Quiz' : 'Create Quiz'}
      </Typography>

      <Card sx={{ maxWidth: 600 }}>
        <CardContent>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              label="Title"
              fullWidth
              margin="normal"
              {...register('title', { required: 'Title is required' })}
              error={!!errors.title}
              helperText={errors.title?.message}
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={4}
              margin="normal"
              {...register('description')}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{ mt: 2 }}
              disabled={submitting}
            >
              {submitting
                ? 'Saving...'
                : isEdit
                  ? 'Update Quiz'
                  : 'Create Quiz'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default QuizFormPage;
