/**
 * MatchResults.jsx
 * Shows match %, missing skills, and improvement suggestions
 */
import React, { useEffect, useState } from 'react';

function MatchMeter({ percentage }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Animate progress bar after mount
    const timer = setTimeout(() => setWidth(percentage), 200);
    return () => clearTimeout(timer);
  }, [percentage]);

  const getColor = () => {
    if (percentage >= 75) return 'from-sage-medium to-sage-deep';
    if (percentage >= 50) return 'from-peach-medium to-peach-deep';
    return 'from-rose-medium to-rose-deep';
  };

  const getEmoji = () => {
    if (percentage >= 75) return '🎉';
    if (percentage >= 50) return '👍';
    return '💪';
  };

  const getLabel = () => {
    if (percentage >= 75) return 'Great Match!';
    if (percentage >= 50) return 'Decent Match';
    return 'Needs Work';
  };

  return (
    <div className="card-lift bg-white rounded-3xl p-8 shadow-soft border border-cream-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{getEmoji()}</span>
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">Match Score</h3>
            <p className="text-sm text-muted font-body">{getLabel()}</p>
          </div>
        </div>
        <span className="font-display text-4xl font-bold text-ink">
          {percentage}%
        </span>
      </div>

      {/* Progress track */}
      <div className="h-4 bg-cream-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${getColor()} progress-fill`}
          style={{ width: `${width}%` }}
        />
      </div>

      {/* Scale labels */}
      <div className="flex justify-between mt-2">
        <span className="text-xs text-muted font-mono">0%</span>
        <span className="text-xs text-muted font-mono">50%</span>
        <span className="text-xs text-muted font-mono">100%</span>
      </div>
    </div>
  );
}

function MissingSkills({ skills }) {
  return (
    <div className="card-lift bg-white rounded-3xl p-6 shadow-soft border border-cream-200">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">🔍</span>
        <h3 className="font-display text-lg font-semibold text-ink">Missing Skills</h3>
        <span className="ml-auto text-xs font-mono font-medium bg-rose-soft text-rose-deep px-2 py-1 rounded-full">
          {skills.length} gaps
        </span>
      </div>
      {skills.length === 0 ? (
        <p className="text-sage-deep text-sm font-body">✅ No major skill gaps found!</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-full text-sm font-body font-medium bg-rose-soft text-rose-deep skill-tag"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Suggestions({ suggestions }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-xl">💡</span>
        <h3 className="font-display text-lg font-semibold text-ink">Improvement Tips</h3>
      </div>
      {suggestions.map((tip, idx) => (
        <div
          key={idx}
          className="card-lift bg-white rounded-2xl p-5 shadow-soft border border-cream-200 animate-fade-up"
          style={{ animationDelay: `${idx * 0.08}s` }}
        >
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-peach-soft text-peach-deep flex items-center justify-center text-sm font-mono font-medium flex-shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <p className="text-sm font-body text-ink leading-relaxed">{tip}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function MatchResults({ results }) {
  const { match_percentage, missing_skills, suggestions } = results;

  return (
    <div className="space-y-5 animate-fade-up">
      <MatchMeter percentage={match_percentage} />
      <MissingSkills skills={missing_skills} />
      <Suggestions suggestions={suggestions} />
    </div>
  );
}
