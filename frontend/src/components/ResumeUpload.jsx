/**
 * ResumeUpload.jsx
 * Drag & drop or click to upload PDF resume
 */
import React, { useState, useRef } from 'react';
import { uploadResume } from '../api';

export default function ResumeUpload({ onUploadSuccess }) {
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file || !file.name.endsWith('.pdf')) {
      setError('Please upload a PDF file.');
      return;
    }
    setError('');
    setFileName(file.name);
    setLoading(true);
    try {
      const data = await uploadResume(file);
      onUploadSuccess(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div className="card-lift bg-white rounded-3xl p-8 shadow-soft border border-cream-200">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-lavender-soft flex items-center justify-center text-xl">
          📄
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Upload Resume</h2>
          <p className="text-sm text-muted font-body">PDF format only</p>
        </div>
      </div>

      {/* Drop Zone */}
      <div
        className={`upload-zone rounded-2xl p-10 text-center cursor-pointer ${isDragging ? 'drag-over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />

        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full border-4 border-lavender-medium border-t-lavender-deep animate-spin" />
            <p className="text-muted font-body text-sm animate-pulse-soft">Extracting resume text & skills…</p>
          </div>
        ) : fileName ? (
          <div className="flex flex-col items-center gap-2 animate-fade-up">
            <div className="text-4xl animate-float">✅</div>
            <p className="font-body font-medium text-sage-deep">{fileName}</p>
            <p className="text-xs text-muted">Click to replace</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="text-5xl animate-float">☁️</div>
            <p className="font-body font-medium text-ink">Drop your PDF here</p>
            <p className="text-sm text-muted">or click to browse</p>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-4 px-4 py-3 rounded-2xl bg-rose-soft text-rose-deep text-sm font-body">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
}
