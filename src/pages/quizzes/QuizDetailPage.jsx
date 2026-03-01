import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
  Alert,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { Delete, Edit, Add } from '@mui/icons-material';
import { useParams, useNavigate, Link } from 'react-router-dom';
import useQuizStore from '../../stores/useQuizStore';
import useAuthStore from '../../stores/useAuthStore';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmDialog from '../../components/ConfirmDialog';

const QuizDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentQuiz, loading, error, fetchQuizById, addQuestionToQuiz } = useQuizStore();
  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === 'admin';

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswerIndex: 0,
    keywords: '',
  });
  const [addError, setAddError] = useState('');

  useEffect(() => {
    fetchQuizById(id);
  }, [id, fetchQuizById]);

  const handleOptionChange = (index, value) => {
    const updated = [...newQuestion.options];
    updated[index] = value;
    setNewQuestion({ ...newQuestion, options: updated });
  };

  const handleAddQuestion = async () => {
    setAddError('');
    try {
      const data = {
        text: newQuestion.text,
        options: newQuestion.options.filter((o) => o.trim()),
        correctAnswerIndex: Number(newQuestion.correctAnswerIndex),
        keywords: newQuestion.keywords
          ? newQuestion.keywords.split(',').map((k) => k.trim())
          : [],
      };

      if (!data.text || data.options.length < 2) {
        setAddError('Question text and at least 2 options are required');
        return;
      }

      await addQuestionToQuiz(id, data);
      setAddDialogOpen(false);
      setNewQuestion({ text: '', options: ['', '', '', ''], correctAnswerIndex: 0, keywords: '' });
    } catch (err) {
      setAddError(err.response?.data?.message || 'Failed to add question');
    }
  };

  if (loading) return <LoadingSpinner message="Loading quiz..." />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!currentQuiz) return <Alert severity="info">Quiz not found.</Alert>;

  return (
    <Box>
      <Button onClick={() => navigate('/quizzes')} sx={{ mb: 2 }}>
        ← Back to Quizzes
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4">{currentQuiz.title}</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {currentQuiz.description || 'No description'}
          </Typography>
          <Chip
            label={`${currentQuiz.questions?.length || 0} questions`}
            color="primary"
            sx={{ mt: 1 }}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {currentQuiz.questions?.length > 0 && (
            <Button
              variant="contained"
              color="success"
              onClick={() => navigate(`/quizzes/${id}/take`)}
            >
              Take Quiz
            </Button>
          )}
          {isAdmin && (
            <>
              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={() => setAddDialogOpen(true)}
              >
                Add Question
              </Button>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                component={Link}
                to={`/quizzes/${id}/edit`}
              >
                Edit Quiz
              </Button>
            </>
          )}
        </Box>
      </Box>

      {/* Questions list */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Questions
      </Typography>

      {(!currentQuiz.questions || currentQuiz.questions.length === 0) ? (
        <Alert severity="info">No questions in this quiz yet.</Alert>
      ) : (
        <Card>
          <List>
            {currentQuiz.questions.map((q, index) => (
              <React.Fragment key={q._id}>
                {index > 0 && <Divider />}
                <ListItem>
                  <ListItemText
                    primary={
                      <Typography variant="subtitle1">
                        {index + 1}. {q.text}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        {q.options?.map((opt, i) => (
                          <Typography
                            key={i}
                            variant="body2"
                          >
                            {String.fromCharCode(65 + i)}. {opt}
                            {isAdmin && i === q.correctAnswerIndex && ' ✓'}
                          </Typography>
                        ))}
                        {q.keywords?.length > 0 && (
                          <Box sx={{ mt: 0.5 }}>
                            {q.keywords.map((kw) => (
                              <Chip key={kw} label={kw} size="small" sx={{ mr: 0.5, mt: 0.5 }} />
                            ))}
                          </Box>
                        )}
                      </Box>
                    }
                  />
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        </Card>
      )}

      {/* Add Question Dialog */}
      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Question to Quiz</DialogTitle>
        <DialogContent>
          {addError && (
            <Alert severity="error" sx={{ mb: 2, mt: 1 }}>
              {addError}
            </Alert>
          )}
          <TextField
            label="Question Text"
            fullWidth
            margin="normal"
            value={newQuestion.text}
            onChange={(e) => setNewQuestion({ ...newQuestion, text: e.target.value })}
          />
          {newQuestion.options.map((opt, i) => (
            <TextField
              key={i}
              label={`Option ${String.fromCharCode(65 + i)}`}
              fullWidth
              margin="dense"
              value={opt}
              onChange={(e) => handleOptionChange(i, e.target.value)}
            />
          ))}
          <TextField
            label="Correct Answer Index (0-based)"
            type="number"
            fullWidth
            margin="normal"
            value={newQuestion.correctAnswerIndex}
            onChange={(e) =>
              setNewQuestion({ ...newQuestion, correctAnswerIndex: e.target.value })
            }
            inputProps={{ min: 0, max: newQuestion.options.length - 1 }}
          />
          <TextField
            label="Keywords (comma-separated)"
            fullWidth
            margin="normal"
            value={newQuestion.keywords}
            onChange={(e) => setNewQuestion({ ...newQuestion, keywords: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleAddQuestion} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default QuizDetailPage;
