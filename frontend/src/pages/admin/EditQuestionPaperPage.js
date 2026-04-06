// frontend/src/pages/admin/EditQuestionPaperPage.js
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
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
  MenuItem,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import { Save as SaveIcon, Delete as DeleteIcon, Refresh as RefreshIcon, Add as AddIcon } from '@mui/icons-material'; // Added AddIcon
import PageHeader from '../../components/common/PageHeader.js';
import {
  getQuestionPaperById,
  updateQuestionPaper,
  addSection,
  removeSection,
  regenerateQuestions,
} from '../../store/slices/questionPaperSlice.js';

const EditQuestionPaperPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { paper, loading, error } = useSelector((state) => state.questionPaper);

  const [formData, setFormData] = useState({
    title: '',
    jobRole: '',
    skills: '',
    experienceLevel: '',
    duration: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const experienceLevels = ['Entry', 'Mid', 'Senior'];

  // Fetch question paper on mount
  useEffect(() => {
    if (id) {
      dispatch(getQuestionPaperById(id));
    }
  }, [id, dispatch]);

  // Update form data when paper is fetched
  useEffect(() => {
    if (paper) {
      setFormData({
        title: paper.title || '',
        jobRole: paper.jobRole || '',
        skills: paper.skills?.join(', ') || '',
        experienceLevel: paper.experienceLevel || '',
        duration: paper.duration || '',
      });
    }
  }, [paper]);

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.jobRole.trim()) errors.jobRole = 'Job role is required';
    if (!formData.skills.trim()) errors.skills = 'Skills are required';
    if (!formData.experienceLevel) errors.experienceLevel = 'Experience level is required';
    if (!formData.duration || formData.duration <= 0) errors.duration = 'Valid duration is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(updateQuestionPaper({
        id,
        ...formData,
        skills: formData.skills.split(',').map(skill => skill.trim()),
      }))
        .unwrap()
        .then(() => navigate('/admin/question-papers'))
        .catch(() => {}); // Error handled by Redux state
    }
  };

  const handleAddSection = () => {
    dispatch(addSection({ paperId: id, section: { title: 'New Section', questions: [] } }))
      .unwrap()
      .then(() => dispatch(getQuestionPaperById(id))); // Refresh paper
  };

  const handleDeleteSection = (sectionId) => {
    dispatch(removeSection({ paperId: id, sectionId }))
      .unwrap()
      .then(() => dispatch(getQuestionPaperById(id))); // Refresh paper
  };

  const handleRegenerateQuestions = (sectionId) => {
    dispatch(regenerateQuestions({ paperId: id, sectionId }))
      .unwrap()
      .then(() => dispatch(getQuestionPaperById(id))); // Refresh paper
  };

  if (loading && !paper) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error && !paper) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
        <Button variant="contained" onClick={() => navigate('/admin/question-papers')}>
          Back to Question Papers
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <PageHeader
        title="Edit Question Paper"
        subtitle="Update question paper details and manage sections"
      />
      <Paper elevation={3} sx={{ p: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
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
                  <MenuItem key={level} value={level}>{level}</MenuItem>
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
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              startIcon={loading ? <CircularProgress size={24} /> : <SaveIcon />}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </Box>
        </Box>

        {/* Sections Management */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Sections
          </Typography>
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={handleAddSection}
            disabled={loading}
            sx={{ mb: 2 }}
          >
            Add Section
          </Button>
          <List>
            {paper?.sections?.map((section) => (
              <ListItem key={section._id}>
                <ListItemText
                  primary={section.title}
                  secondary={`${section.questions.length} questions`}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    onClick={() => handleRegenerateQuestions(section._id)}
                    disabled={loading}
                    aria-label="Regenerate questions"
                  >
                    <RefreshIcon />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDeleteSection(section._id)}
                    disabled={loading}
                    aria-label="Delete section"
                  >
                    <DeleteIcon color="error" />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            )) || (
              <ListItem>
                <ListItemText primary="No sections available" />
              </ListItem>
            )}
          </List>
        </Box>
      </Paper>
    </Container>
  );
};

export default EditQuestionPaperPage;