import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import questionPaperReducer from './slices/questionPaperSlice.js';
import examReducer from './slices/examSlice.js';
import evaluationReducer from './slices/evaluationSlice.js';
import candidateReducer from './slices/candidateSlice.js';
import uiReducer from './slices/uiSlice.js';

const store = configureStore({
  reducer: {
    auth: authReducer,
    questionPaper: questionPaperReducer,
    exam: examReducer,
    evaluation: evaluationReducer,
    candidate: candidateReducer,
    ui: uiReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
