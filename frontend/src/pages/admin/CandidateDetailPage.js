// frontend/src/pages/admin/CandidateDetailPage.js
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Download as DownloadIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader.js';
import { format } from 'date-fns';
import { getCandidateById } from '../../store/slices/candidateSlice.js';

const CandidateDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { candidate, loading, error } = useSelector((state) => state.candidate);

  useEffect(() => {
    if (id) {
      dispatch(getCandidateById(id));
    }
  }, [id, dispatch]);

  const handleDownloadReport = () => {
    // Trigger download via API (GET /api/admin/candidates/:id/report)
    window.location.href = `/api/admin/candidates/${id}/report`;
  };

  if (loading && !candidate) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error && !candidate) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/admin/candidates')}
        >
          Back to Candidates
        </Button>
      </Container>
    );
  }

  if (!candidate) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">Candidate not found</Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/admin/candidates')}
        >
          Back to Candidates
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <PageHeader
        title="Candidate Details"
        subtitle={`Details for ${candidate.name || 'Unknown Candidate'}`}
      />
      <Paper elevation={3} sx={{ p: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Personal Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Name" secondary={candidate.name || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Email" secondary={candidate.email || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Mobile" secondary={candidate.mobile || 'N/A'} />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="Registered At"
                      secondary={
                        candidate.createdAt
                          ? format(new Date(candidate.createdAt), 'MMM d, yyyy HH:mm')
                          : 'N/A'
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
                  Exam History
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Exam Title</TableCell>
                        <TableCell>Job Role</TableCell>
                        <TableCell>Score</TableCell>
                        <TableCell>Evaluated At</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {candidate.exams && candidate.exams.length > 0 ? (
                        candidate.exams.map((exam) => (
                          <TableRow key={exam.id}>
                            <TableCell>{exam.title || 'N/A'}</TableCell>
                            <TableCell>{exam.jobRole || 'N/A'}</TableCell>
                            <TableCell>{exam.score ? `${exam.score}%` : 'Pending'}</TableCell>
                            <TableCell>
                              {exam.evaluatedAt
                                ? format(new Date(exam.evaluatedAt), 'MMM d, yyyy HH:mm')
                                : 'Not Evaluated'}
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} align="center">
                            No exams found
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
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
            onClick={() => navigate('/admin/candidates')}
          >
            Back
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default CandidateDetailPage;