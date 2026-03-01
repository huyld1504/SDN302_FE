import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  RadioGroup,
  Radio,
  FormControlLabel,
  FormControl,
  Alert,
  LinearProgress,
  Divider,
  Chip,
  Paper,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import useQuizStore from '../../stores/useQuizStore';
import LoadingSpinner from '../../components/LoadingSpinner';

const QuizTakePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentQuiz, loading, error, fetchQuizById } = useQuizStore();

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  useEffect(() => {
    fetchQuizById(id);
  }, [id, fetchQuizById]);

  const questions = currentQuiz?.questions || [];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;

  const handleAnswerChange = (questionId, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: Number(optionIndex) }));
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q._id] === q.correctAnswerIndex) {
        correct++;
      }
    });
    setScore(correct);
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(null);
  };

  if (loading) return <LoadingSpinner message="Loading quiz..." />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!currentQuiz) return <Alert severity="info">Quiz not found.</Alert>;

  return (
    <Box>
      <Button onClick={() => navigate(`/quizzes/${id}`)} sx={{ mb: 2 }}>
        ← Back to Quiz Details
      </Button>

      <Typography variant="h4" gutterBottom>
        {currentQuiz.title}
      </Typography>

      {/* Progress bar */}
      {!submitted && (
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">
              Progress: {answeredCount}/{totalQuestions} answered
            </Typography>
            <Typography variant="body2">
              {Math.round((answeredCount / totalQuestions) * 100)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={(answeredCount / totalQuestions) * 100}
          />
        </Box>
      )}

      {/* Score card */}
      {submitted && (
        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 3,
            textAlign: 'center',
            bgcolor: score / totalQuestions >= 0.7 ? 'success.light' : 'warning.light',
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
            {score}/{totalQuestions}
          </Typography>
          <Typography variant="h6">
            {Math.round((score / totalQuestions) * 100)}% —{' '}
            {score / totalQuestions >= 0.7 ? 'Passed!' : 'Try Again'}
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" onClick={handleRetake}>
              Retake Quiz
            </Button>
            <Button variant="outlined" onClick={() => navigate('/quizzes')}>
              Back to Quizzes
            </Button>
          </Box>
        </Paper>
      )}

      {/* Questions */}
      {questions.map((q, index) => {
        const selectedAnswer = answers[q._id];
        const isCorrect = submitted && selectedAnswer === q.correctAnswerIndex;
        const isWrong = submitted && selectedAnswer !== undefined && selectedAnswer !== q.correctAnswerIndex;

        return (
          <Card
            key={q._id}
            sx={{
              mb: 2,
              borderLeft: submitted
                ? `4px solid ${isCorrect ? '#4caf50' : isWrong ? '#f44336' : '#9e9e9e'}`
                : 'none',
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                {index + 1}. {q.text}
              </Typography>

              <FormControl component="fieldset" fullWidth>
                <RadioGroup
                  value={selectedAnswer !== undefined ? String(selectedAnswer) : ''}
                  onChange={(e) => handleAnswerChange(q._id, e.target.value)}
                >
                  {q.options?.map((opt, i) => {
                    let labelColor = 'inherit';
                    if (submitted) {
                      if (i === q.correctAnswerIndex) labelColor = 'success.main';
                      else if (i === selectedAnswer && i !== q.correctAnswerIndex)
                        labelColor = 'error.main';
                    }

                    return (
                      <FormControlLabel
                        key={i}
                        value={String(i)}
                        control={<Radio disabled={submitted} />}
                        label={
                          <Typography sx={{ color: labelColor }}>
                            {String.fromCharCode(65 + i)}. {opt}
                            {submitted && i === q.correctAnswerIndex && ' ✓'}
                          </Typography>
                        }
                      />
                    );
                  })}
                </RadioGroup>
              </FormControl>

              {submitted && isWrong && (
                <Alert severity="error" sx={{ mt: 1 }}>
                  Correct answer: {String.fromCharCode(65 + q.correctAnswerIndex)}.{' '}
                  {q.options[q.correctAnswerIndex]}
                </Alert>
              )}
            </CardContent>
          </Card>
        );
      })}

      {/* Submit button */}
      {!submitted && (
        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Button
            variant="contained"
            size="large"
            color="success"
            onClick={handleSubmit}
            disabled={answeredCount === 0}
          >
            Submit Quiz ({answeredCount}/{totalQuestions} answered)
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default QuizTakePage;
