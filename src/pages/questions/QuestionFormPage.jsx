import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import useQuestionStore from '../../stores/useQuestionStore';
import LoadingSpinner from '../../components/LoadingSpinner';

const QuestionFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { currentQuestion, loading, fetchQuestionById, createQuestion, updateQuestion } =
    useQuestionStore();

  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [options, setOptions] = useState(['', '']);
  const [keywordsInput, setKeywordsInput] = useState('');
  const [keywords, setKeywords] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      text: '',
      correctAnswerIndex: 0,
    },
  });

  useEffect(() => {
    if (isEdit) {
      fetchQuestionById(id);
    }
  }, [id, isEdit, fetchQuestionById]);

  useEffect(() => {
    if (isEdit && currentQuestion) {
      reset({
        text: currentQuestion.text || '',
        correctAnswerIndex: currentQuestion.correctAnswerIndex || 0,
      });
      setOptions(currentQuestion.options || ['', '']);
      setKeywords(currentQuestion.keywords || []);
    }
  }, [currentQuestion, isEdit, reset]);

  const handleAddOption = () => {
    setOptions([...options, '']);
  };

  const handleRemoveOption = (index) => {
    if (options.length <= 2) return;
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const handleAddKeyword = () => {
    const trimmed = keywordsInput.trim();
    if (trimmed && !keywords.includes(trimmed)) {
      setKeywords([...keywords, trimmed]);
    }
    setKeywordsInput('');
  };

  const handleRemoveKeyword = (kw) => {
    setKeywords(keywords.filter((k) => k !== kw));
  };

  const onSubmit = async (data) => {
    setSubmitError('');
    const validOptions = options.filter((o) => o.trim());
    if (validOptions.length < 2) {
      setSubmitError('At least 2 options are required');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        text: data.text,
        options: validOptions,
        correctAnswerIndex: Number(data.correctAnswerIndex),
        keywords,
      };

      if (isEdit) {
        await updateQuestion(id, payload);
      } else {
        await createQuestion(payload);
      }
      navigate('/questions');
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to save question');
    } finally {
      setSubmitting(false);
    }
  };

  if (isEdit && loading) return <LoadingSpinner message="Loading question..." />;

  return (
    <Box>
      <Button onClick={() => navigate('/questions')} sx={{ mb: 2 }}>
        ← Back to Questions
      </Button>

      <Typography variant="h4" gutterBottom>
        {isEdit ? 'Edit Question' : 'Create Question'}
      </Typography>

      <Card sx={{ maxWidth: 700 }}>
        <CardContent>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              label="Question Text"
              fullWidth
              multiline
              rows={3}
              margin="normal"
              {...register('text', { required: 'Question text is required' })}
              error={!!errors.text}
              helperText={errors.text?.message}
            />

            {/* Options */}
            <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
              Options
            </Typography>
            {options.map((opt, i) => (
              <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Typography variant="body2" sx={{ minWidth: 30 }}>
                  {String.fromCharCode(65 + i)}.
                </Typography>
                <TextField
                  size="small"
                  fullWidth
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  placeholder={`Option ${String.fromCharCode(65 + i)}`}
                />
                {options.length > 2 && (
                  <IconButton size="small" color="error" onClick={() => handleRemoveOption(i)}>
                    <Remove />
                  </IconButton>
                )}
              </Box>
            ))}
            <Button size="small" startIcon={<Add />} onClick={handleAddOption} sx={{ mb: 2 }}>
              Add Option
            </Button>

            {/* Correct Answer */}
            <Controller
              name="correctAnswerIndex"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth margin="normal">
                  <InputLabel>Correct Answer</InputLabel>
                  <Select {...field} label="Correct Answer">
                    {options.map((opt, i) => (
                      <MenuItem key={i} value={i}>
                        {String.fromCharCode(65 + i)}. {opt || `Option ${i + 1}`}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />

            {/* Keywords */}
            <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
              Keywords
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Add a keyword..."
                value={keywordsInput}
                onChange={(e) => setKeywordsInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddKeyword();
                  }
                }}
              />
              <Button variant="outlined" onClick={handleAddKeyword}>
                Add
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
              {keywords.map((kw) => (
                <Chip
                  key={kw}
                  label={kw}
                  onDelete={() => handleRemoveKeyword(kw)}
                  size="small"
                />
              ))}
            </Box>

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
                  ? 'Update Question'
                  : 'Create Question'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default QuestionFormPage;
