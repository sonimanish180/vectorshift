// theme.js — per-node accent colors (plain JS, no UI library).
// Keyed by the className each node passes to BaseNode.

export const NODE_ACCENTS = {
  'node--input': '#10B981',
  'node--output': '#EF4444',
  'node--llm': '#6366F1',
  'node--text': '#F59E0B',
  'node--math': '#3B82F6',
  'node--filter': '#8B5CF6',
  'node--api': '#EC4899',
  'node--delay': '#14B8A6',
  'node--note': '#EAB308',
};

export const accentFor = (className = '') => {
  const key = Object.keys(NODE_ACCENTS).find((k) => className.includes(k));
  return NODE_ACCENTS[key] || '#6366F1';
};
