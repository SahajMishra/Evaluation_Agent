// frontend/src/pages/admin/EvaluationDetailPage.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Grid,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { Refresh as RefreshIcon, Download as DownloadIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader.js';
import { format } from 'date-fns';
import { getEvaluationById, regenerateEvaluation } from '../../store/slices/evaluationSlice.js';

const EvaluationDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { evaluation, loading, error } = useSelector((state) => state.evaluation);

  useEffect(() => {
    if (id) {
      dispatch(getEvaluationById(id));
    }
  }, [id, dispatch]);

  const handleRegenerateEvaluation = () => {
    dispatch(regenerateEvaluation(id))
      .unwrap()
      .then(() => dispatch(getEvaluationById(id))); // Refresh evaluation
  };

  const handleDownloadReport = () => {
    // Trigger download via API (GET /api/admin/evaluations/:id/report)
    window.location.href = `/api/admin/evaluations/${id}/report`;
  };

  if (loading && !evaluation) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error && !evaluation) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/admin/evaluations')}
        >
          Back to Evaluations
        </Button>
      </Container>
    );
  }

  if (!evaluation) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">Evaluation not found</Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/admin/evaluations')}
        >
          Back to Evaluations
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <PageHeader
        title="Evaluation Details"
        subtitle={`Evaluation for ${evaluation.candidate?.name || 'Unknown Candidate'}`}
      />
      <Paper elevation={3} sx={{ p: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Candidate Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Name" secondary={evaluation.candidate?.name || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Email" secondary={evaluation.candidate?.email || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Mobile" secondary={evaluation.candidate?.mobile || 'N/A'} />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Exam Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Title" secondary={evaluation.exam?.title || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Job Role" secondary={evaluation.exam?.jobRole || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="Evaluated At"
                      secondary={
                        evaluation.evaluatedAt
                          ? format(new Date(evaluation.evaluatedAt), 'MMM d, yyyy HH:mm')
                          : 'Not Evaluated'
                      }
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Evaluation Results
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText
                      primary="Score"
                      secondary={evaluation.score ? `${evaluation.score}%` : 'Pending'}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="Feedback"
                      secondary={evaluation.feedback || 'No feedback available'}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={handleRegenerateEvaluation}
            disabled={loading}
          >
            Regenerate Evaluation
          </Button>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={handleDownloadReport}
            disabled={loading}
          >
            Download Report
          </Button>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/admin/evaluations')}
          >
            Back
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default EvaluationDetailPage;