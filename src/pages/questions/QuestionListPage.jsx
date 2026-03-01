import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Alert,
} from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import useQuestionStore from '../../stores/useQuestionStore';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmDialog from '../../components/ConfirmDialog';

const QuestionListPage = () => {
  const { questions, loading, error, fetchQuestions, deleteQuestion } = useQuestionStore();
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteQuestion(deleteId);
      } catch (err) {
        console.error('Failed to delete question:', err);
      }
      setDeleteId(null);
    }
  };

  if (loading) return <LoadingSpinner message="Loading questions..." />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Questions</Typography>
        <Button variant="contained" component={Link} to="/questions/create">
          Create Question
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {questions.length === 0 ? (
        <Alert severity="info">No questions found.</Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Question</TableCell>
                <TableCell>Options</TableCell>
                <TableCell>Correct</TableCell>
                <TableCell>Keywords</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {questions.map((q, index) => (
                <TableRow key={q._id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell sx={{ maxWidth: 300 }}>
                    <Typography variant="body2" noWrap>
                      {q.text}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {q.options?.map((opt, i) => (
                      <Typography key={i} variant="caption" display="block">
                        {String.fromCharCode(65 + i)}. {opt}
                      </Typography>
                    ))}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`${String.fromCharCode(65 + q.correctAnswerIndex)}`}
                      color="success"
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {q.keywords?.map((kw) => (
                      <Chip key={kw} label={kw} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                    ))}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => navigate(`/questions/${q._id}/edit`)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleteId(q._id)}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Question"
        message="Are you sure you want to delete this question? It will be removed from all quizzes."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default QuestionListPage;