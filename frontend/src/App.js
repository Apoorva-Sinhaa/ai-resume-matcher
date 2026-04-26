/**
 * App.js — Main application component
 * AI Resume & Job Matcher with RAG Career Assistant
 */
import React, { useState } from 'react';
import ResumeUpload from './components/ResumeUpload';
import SkillTags from './components/SkillTags';
import MatchResults from './components/MatchResults';
import Chatbot from './components/Chatbot';
import { analyzeJob } from './api';

// ─────────────────────────────────────────────
// Header
// ─────────────────────────────────────────────
function Header() {
  return (
    <header className="text-center py-14 px-4">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-lavender-soft rounded-full filter blur-3xl opacity-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-peach-soft rounded-full filter blur-3xl opacity-40 translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 bg-white border border-cream-200 rounded-full px-4 py-2 shadow-soft mb-5">
          <span className="w-2 h-2 rounded-full bg-sage-deep animate-pulse-soft" />
          <span className="text-xs font-mono text-muted">AI-Powered Career Tool</span>
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-ink leading-tight mb-3">
          Resume{' '}
          <span className="relative inline-block">
            <span className="relative z-10">Matcher</span>
            <span className="absolute inset-x-0 bottom-1 h-3 bg-lavender-soft -z-0 rounded" />
          </span>
        </h1>
        <p className="font-body text-lg text-muted max-w-md mx-auto leading-relaxed">
          Upload your resume, paste a job description, and let AI analyze your fit — then chat with your personal career coach.
        </p>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────
// Step badge
// ─────────────────────────────────────────────
function StepBadge({ number, label }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-8 rounded-full bg-ink text-cream-50 font-mono text-sm font-semibold flex items-center justify-center">
        {number}
      </div>
      <h2 className="font-display text-xl font-semibold text-ink">{label}</h2>
    </div>
  );
}

// ─────────────────────────────────────────────
// Job Description Input
// ─────────────────────────────────────────────
function JobDescriptionInput({ value, onChange }) {
  return (
    <div className="card-lift bg-white rounded-3xl p-8 shadow-soft border border-cream-200">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-2xl bg-peach-soft flex items-center justify-center text-xl">
          💼
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Job Description</h2>
          <p className="text-sm text-muted font-body">Paste the full job posting below</p>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job description here…

e.g. We are looking for a Senior React Developer with experience in TypeScript, GraphQL, Node.js, and AWS. The ideal candidate will have 3+ years of experience building scalable web applications..."
        rows={10}
        className="w-full px-4 py-4 rounded-2xl bg-cream-100 border border-cream-200 text-sm font-body text-ink placeholder:text-muted resize-none focus:outline-none focus:border-peach-medium focus:ring-2 focus:ring-peach-soft transition-all leading-relaxed"
      />
      <div className="mt-2 flex justify-end">
        <span className="text-xs font-mono text-muted">{value.length} chars</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Analyze Button
// ─────────────────────────────────────────────
function AnalyzeButton({ onClick, loading, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className="w-full py-4 px-8 rounded-2xl font-body font-semibold text-base transition-all shadow-medium disabled:opacity-40 disabled:cursor-not-allowed relative overflow-hidden group"
      style={{
        background: disabled || loading ? '#ccc' : 'linear-gradient(135deg, #9a6ab8, #e07878)',
        color: 'white',
      }}
    >
      {/* Shine effect */}
      {!disabled && !loading && (
        <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      )}
      <span className="relative z-10">
        {loading ? (
          <span className="flex items-center justify-center gap-3">
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Analyzing with AI…
          </span>
        ) : (
          '✨ Analyze Match'
        )}
      </span>
    </button>
  );
}

// ─────────────────────────────────────────────
// Empty State for Results
// ─────────────────────────────────────────────
function EmptyResults() {
  return (
    <div className="bg-white rounded-3xl p-12 shadow-soft border border-cream-200 text-center">
      <div className="text-5xl mb-4 animate-float">🔮</div>
      <h3 className="font-display text-xl font-semibold text-ink mb-2">Ready to analyze</h3>
      <p className="text-sm text-muted font-body">Upload your resume and paste a job description, then hit Analyze Match to see your results.</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main App
// ─────────────────────────────────────────────
export default function App() {
  // Resume state
  const [resumeData, setResumeData] = useState(null); // { raw_text, skills }
  // Job description
  const [jobDescription, setJobDescription] = useState('');
  // Analysis results
  const [analysisResults, setAnalysisResults] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState('');

  // Whether chatbot section should be shown (needs both resume + job)
  const canChat = resumeData && jobDescription.trim().length > 50;
  const canAnalyze = resumeData && jobDescription.trim().length > 20;

  const handleAnalyze = async () => {
    setAnalyzeError('');
    setAnalyzing(true);
    try {
      const results = await analyzeJob(resumeData.raw_text, jobDescription);
      setAnalysisResults(results);
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    } catch (err) {
      setAnalyzeError(err.response?.data?.detail || 'Analysis failed. Check your API key and try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: '#fdfcf8' }}>
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-lavender-soft rounded-full filter blur-3xl opacity-30" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-peach-soft rounded-full filter blur-3xl opacity-30" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-sage-soft rounded-full filter blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-20">
        {/* Header */}
        <Header />

        {/* ── Section 1 & 2: Upload + Job Description ── */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <StepBadge number="1" label="Upload Resume" />
            <ResumeUpload onUploadSuccess={setResumeData} />
          </div>
          <div>
            <StepBadge number="2" label="Job Description" />
            <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
          </div>
        </div>

        {/* Extracted Skills (shown after upload) */}
        {resumeData && (
          <div className="mb-6 animate-fade-up">
            <SkillTags skills={resumeData.skills} title="Skills Found in Resume" emptyMsg="No skills extracted. Try a more detailed resume." />
          </div>
        )}

        {/* Analyze Button */}
        <div className="mb-8">
          <AnalyzeButton onClick={handleAnalyze} loading={analyzing} disabled={!canAnalyze} />
          {!canAnalyze && (
            <p className="text-center text-xs text-muted font-body mt-2">
              Upload your resume and paste a job description to enable analysis.
            </p>
          )}
          {analyzeError && (
            <div className="mt-4 px-5 py-4 rounded-2xl bg-rose-soft text-rose-deep text-sm font-body text-center">
              ⚠️ {analyzeError}
            </div>
          )}
        </div>

        {/* ── Section 3: Results ── */}
        <div id="results">
          <StepBadge number="3" label="Analysis Results" />
          {analysisResults ? (
            <MatchResults results={analysisResults} />
          ) : (
            <EmptyResults />
          )}
        </div>

        {/* ── Section 4: Chat ── */}
        {canChat && (
          <div className="mt-10 animate-fade-up">
            <StepBadge number="4" label="Career Assistant Chat" />
            <Chatbot
              resumeText={resumeData.raw_text}
              jobDescription={jobDescription}
            />
          </div>
        )}

        {!canChat && (
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-soft border border-cream-200 text-muted text-sm font-body">
              <span className="text-2xl">💬</span>
              Upload a resume &amp; add a job description to unlock the Career Chat
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 text-xs text-muted font-mono">
          Built with ♡ using FastAPI + OpenAI + React
        </footer>
      </div>
    </div>
  );
}
