/**
 * SkillTags.jsx
 * Renders extracted skills as cute pastel tags
 */
import React from 'react';

const COLORS = [
  'bg-lavender-soft text-lavender-deep',
  'bg-sage-soft text-sage-deep',
  'bg-peach-soft text-peach-deep',
  'bg-rose-soft text-rose-deep',
  'bg-cream-200 text-ink',
];

export default function SkillTags({ skills, title = 'Extracted Skills', emptyMsg = 'No skills found.' }) {
  return (
    <div className="card-lift bg-white rounded-3xl p-6 shadow-soft border border-cream-200">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">✨</span>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        {skills.length > 0 && (
          <span className="ml-auto text-xs font-mono font-medium bg-lavender-soft text-lavender-deep px-2 py-1 rounded-full">
            {skills.length}
          </span>
        )}
      </div>

      {skills.length === 0 ? (
        <p className="text-muted text-sm font-body">{emptyMsg}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className={`skill-tag px-3 py-1.5 rounded-full text-sm font-body font-medium cursor-default ${COLORS[idx % COLORS.length]}`}
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
