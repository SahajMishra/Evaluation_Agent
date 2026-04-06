// frontend/src/pages/admin/QuestionPapersPage.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { getAllQuestionPapers } from '../../store/slices/questionPaperSlice.js';
import PageHeader from '../../components/common/PageHeader.js';
import { format } from 'date-fns';

const QuestionPapersPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { papers, loading, error } = useSelector((state) => state.questionPaper);

  useEffect(() => {
    dispatch(getAllQuestionPapers());
  }, [dispatch]);

  const handleCreatePaper = () => {
    navigate('/admin/question-papers/create');
  };

  const handleEditPaper = (id) => {
    navigate(`/admin/question-papers/edit/${id}`);
  };

  return (
    <Container maxWidth="lg">
      <PageHeader
        title="Question Papers"
        subtitle="Manage all question papers for exams"
      />
      <Box sx={{ mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreatePaper}
        >
          Create New Question Paper
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Job Role</TableCell>
                <TableCell>Total Questions</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {papers && papers.length > 0 ? (
                papers.map((paper) => (
                  <TableRow key={paper.id}>
                    <TableCell>{paper.title}</TableCell>
                    <TableCell>{paper.jobRole}</TableCell>
                    <TableCell>{paper.totalQuestions}</TableCell>
                    <TableCell>
                      {format(new Date(paper.createdAt), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        onClick={() => handleEditPaper(paper.id)}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No question papers found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default QuestionPapersPage;