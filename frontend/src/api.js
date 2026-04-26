/**
 * api.js - All backend API calls
 * Base URL points to FastAPI server on port 8000
 */
import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000, // 60s for LLM calls
});

/**
 * Upload PDF resume → returns { raw_text, skills }
 */
export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await api.post('/upload-resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

/**
 * Analyze job match → returns { match_percentage, missing_skills, suggestions }
 */
export const analyzeJob = async (resumeText, jobDescription) => {
  const res = await api.post('/analyze-job', {
    resume_text: resumeText,
    job_description: jobDescription,
  });
  return res.data;
};

/**
 * Chat with career AI → returns { reply }
 */
export const sendChatMessage = async (resumeText, jobDescription, messages) => {
  const res = await api.post('/chat', {
    resume_text: resumeText,
    job_description: jobDescription,
    messages: messages,
  });
  return res.data;
};
