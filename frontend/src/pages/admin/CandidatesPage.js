// frontend/src/pages/admin/CandidatesPage.js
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
import { Visibility as VisibilityIcon, Download as DownloadIcon } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader.js';
import { format } from 'date-fns';
import { getAllCandidates } from '../../store/slices/candidateSlice.js';

const CandidatesPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { candidates, loading, error } = useSelector((state) => state.candidate);

  useEffect(() => {
    dispatch(getAllCandidates());
  }, [dispatch]);

  const handleViewDetails = (id) => {
    navigate(`/admin/candidates/${id}`);
  };

  const handleDownloadReport = (id) => {
    // Trigger download via API (GET /api/admin/candidates/:id/report)
    window.location.href = `/api/admin/candidates/${id}/report`;
  };

  return (
    <Container maxWidth="lg">
      <PageHeader
        title="Candidates"
        subtitle="Manage and view candidate information"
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
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Mobile</TableCell>
                <TableCell>Registered At</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {candidates && candidates.length > 0 ? (
                candidates.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell>{candidate.name || 'N/A'}</TableCell>
                    <TableCell>{candidate.email || 'N/A'}</TableCell>
                    <TableCell>{candidate.mobile || 'N/A'}</TableCell>
                    <TableCell>
                      {candidate.createdAt
                        ? format(new Date(candidate.createdAt), 'MMM d, yyyy HH:mm')
                        : 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewDetails(candidate.id)}
                        sx={{ mr: 1 }}
                      >
                        View
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<DownloadIcon />}
                        onClick={() => handleDownloadReport(candidate.id)}
                      >
                        Report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No candidates found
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

export default CandidatesPage;