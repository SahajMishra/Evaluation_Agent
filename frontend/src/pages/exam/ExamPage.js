// frontend/src/pages/exam/ExamPage.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Container, Box, CircularProgress, Alert } from '@mui/material';
import { getSessionStatus } from '../../store/slices/examSlice.js'; // Corrected import

const ExamPage = () => {
  const { sessionId } = useParams(); // Assuming sessionId comes from URL params
  const dispatch = useDispatch();
  const { sessionStatus, loading, error, remainingTime, isSubmitted } = useSelector((state) => state.exam);

  useEffect(() => {
    if (sessionId) {
      dispatch(getSessionStatus(sessionId)); // Corrected to getSessionStatus
    }
  }, [sessionId, dispatch]);

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box>
        <h1>Exam Session</h1>
        <p>Session Status: {sessionStatus || 'N/A'}</p>
        <p>Remaining Time: {remainingTime} seconds</p>
        <p>Submitted: {isSubmitted ? 'Yes' : 'No'}</p>
      </Box>
    </Container>
  );
};

export default ExamPage;