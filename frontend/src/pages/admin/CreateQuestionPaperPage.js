// frontend/src/pages/admin/CreateQuestionPaperPage.js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Alert,
  CircularProgress,
  Chip,
  MenuItem,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader.js';
import { createQuestionPaper } from '../../store/slices/questionPaperSlice.js';

const CreateQuestionPaperPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.questionPaper);

  const [formData, setFormData] = useState({
    title: '',
    jobRole: '',
    skills: '',
    experienceLevel: '',
    duration: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const experienceLevels = ['Entry', 'Mid', 'Senior'];

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) {
      errors.title = 'Title is required';
    }
    if (!formData.jobRole.trim()) {
      errors.jobRole = 'Job role is required';
    }
    if (!formData.skills.trim()) {
      errors.skills = 'Skills are required';
    }
    if (!formData.experienceLevel) {
      errors.experienceLevel = 'Experience level is required';
    }
    if (!formData.duration || formData.duration <= 0) {
      errors.duration = 'Valid duration is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(createQuestionPaper({
        ...formData,
        skills: formData.skills.split(',').map(skill => skill.trim()), // Convert skills to array
      }))
        .unwrap()
        .then(() => {
          navigate('/admin/question-papers');
        })
        .catch(() => {
          // Error is handled by Redux state
        });
    }
  };

  return (
    <Container maxWidth="md">
      <PageHeader
        title="Create Question Paper"
        subtitle="Generate a new question paper using LLM-powered automation"
      />
      <Paper elevation={3} sx={{ p: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="title"
                label="Question Paper Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={!!formErrors.title}
                helperText={formErrors.title}
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                id="jobRole"
                label="Job Role"
                name="jobRole"
                value={formData.jobRole}
                onChange={handleChange}
                error={!!formErrors.jobRole}
                helperText={formErrors.jobRole}
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                id="experienceLevel"
                label="Experience Level"
                name="experienceLevel"
                select
                value={formData.experienceLevel}
                onChange={handleChange}
                error={!!formErrors.experienceLevel}
                helperText={formErrors.experienceLevel}
                disabled={loading}
              >
                {experienceLevels.map((level) => (
                  <MenuItem key={level} value={level}>
                    {level}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="skills"
                label="Skills (comma-separated)"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                error={!!formErrors.skills}
                helperText={formErrors.skills || 'e.g., JavaScript, React, Node.js'}
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="duration"
                label="Duration (minutes)"
                name="duration"
                type="number"
                value={formData.duration}
                onChange={handleChange}
                error={!!formErrors.duration}
                helperText={formErrors.duration}
                disabled={loading}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<AddIcon />}
              disabled={loading}
            >
              {loading ? (
                <>
                  <CircularProgress size={24} sx={{ mr: 1 }} />
                  Creating...
                </>
              ) : (
                'Create Question Paper'
              )}
            </Button>
          </Box>
        </Box>
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Chip
            label="Questions will be generated automatically using LLM"
            color="info"
          />
        </Box>
      </Paper>
    </Container>
  );
};

export default CreateQuestionPaperPage;