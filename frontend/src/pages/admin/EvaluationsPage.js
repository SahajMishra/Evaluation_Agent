// frontend/src/pages/admin/EvaluationsPage.js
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
import { Visibility as VisibilityIcon, Refresh as RefreshIcon, Download as DownloadIcon } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader.js';
import { format } from 'date-fns';
import { getAllEvaluations, regenerateEvaluation } from '../../store/slices/evaluationSlice.js'; // Updated import

const EvaluationsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { evaluations, loading, error } = useSelector((state) => state.evaluation);

  useEffect(() => {
    dispatch(getAllEvaluations()); // Updated to getAllEvaluations
  }, [dispatch]);

  const handleViewDetails = (id) => {
    navigate(`/admin/evaluations/${id}`);
  };

  const handleRegenerateEvaluation = (id) => {
    dispatch(regenerateEvaluation(id))
      .unwrap()
      .then(() => dispatch(getAllEvaluations())); // Refresh evaluations
  };

  const handleDownloadReport = (id) => {
    // Trigger download via API (GET /api/admin/evaluations/:id/report)
    window.location.href = `/api/admin/evaluations/${id}/report`;
  };

  return (
    <Container maxWidth="lg">
      <PageHeader
        title="Evaluations"
        subtitle="View and manage candidate evaluations"
      />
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
                <TableCell>Candidate</TableCell>
                <TableCell>Exam</TableCell>
                <TableCell>Score</TableCell>
                <TableCell>Evaluated At</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {evaluations && evaluations.length > 0 ? (
                evaluations.map((evaluation) => (
                  <TableRow key={evaluation.id}>
                    <TableCell>{evaluation.candidate?.name || 'N/A'}</TableCell>
                    <TableCell>{evaluation.exam?.title || 'N/A'}</TableCell>
                    <TableCell>{evaluation.score ? `${evaluation.score}%` : 'Pending'}</TableCell>
                    <TableCell>
                      {evaluation.evaluatedAt
                        ? format(new Date(evaluation.evaluatedAt), 'MMM d, yyyy HH:mm')
                        : 'Not Evaluated'}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewDetails(evaluation.id)}
                        sx={{ mr: 1 }}
                      >
                        View
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<RefreshIcon />}
                        onClick={() => handleRegenerateEvaluation(evaluation.id)}
                        sx={{ mr: 1 }}
                      >
                        Regenerate
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<DownloadIcon />}
                        onClick={() => handleDownloadReport(evaluation.id)}
                      >
                        Report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No evaluations found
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

export default EvaluationsPage;