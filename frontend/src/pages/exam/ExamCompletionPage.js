// frontend/src/pages/exam/ExamCompletionPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { CheckCircle as CheckCircleIcon, Home as HomeIcon } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader.js';

const ExamCompletionPage = () => {
  const navigate = useNavigate();

  const handleReturnHome = () => {
    navigate('/exam');
  };

  return (
    <Container maxWidth="md">
      <PageHeader
        title="Exam Completed"
        subtitle="Thank you for completing the exam"
      />
      <Paper elevation={3} sx={{ p: 4, my: 4, textAlign: 'center' }}>
        <Box sx={{ mb: 3 }}>
          <CheckCircleIcon color="success" sx={{ fontSize: 60 }} />
        </Box>
        <Typography variant="h6" gutterBottom>
          Your exam has been successfully submitted.
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Your responses have been recorded, and you will receive further instructions via email if applicable.
        </Typography>
        <Alert severity="info" sx={{ mb: 3 }}>
          Please do not attempt to retake the exam unless instructed. Your session has been closed.
        </Alert>
        <Button
          variant="contained"
          startIcon={<HomeIcon />}
          onClick={handleReturnHome}
        >
          Return to Exam Entry
        </Button>
      </Paper>
    </Container>
  );
};

export default ExamCompletionPage;