// nodeStyles.js
// Central styling for every node. BaseNode composes these class strings,
// so restyling all nodes (or retheming them) is a one-file change.

// Per-type accent color. Injected onto each node as the --accent CSS var,
// which colors the header dot, the left border, and the handles.
export const NODE_ACCENTS = {
  customInput: '#10B981',
  customOutput: '#EF4444',
  llm: '#6366F1',
  text: '#F59E0B',
  knowledgeBase: '#0EA5E9',
  webSearch: '#22C55E',
  condition: '#8B5CF6',
  apiRequest: '#EC4899',
  imageGeneration: '#14B8A6',
};

export const accentFor = (type) => NODE_ACCENTS[type] || '#6366F1';

// Shared class strings. `field-input` is defined in index.css (@layer).
export const nodeStyles = {
  // Base card without a width cap; BaseNode appends either a max-width
  // (normal nodes) or fit-content growth (nodes with config.grow).
  cardBase:
    'min-w-[220px] overflow-hidden rounded-2xl border border-line bg-surface text-content shadow-node transition-shadow duration-150 hover:shadow-node-hover',
  cardMaxWidth: 'max-w-[300px]',
  cardGrow: 'w-fit max-w-[460px]',
  card:
    'min-w-[220px] max-w-[300px] overflow-hidden rounded-2xl border border-line bg-surface text-content shadow-node transition-shadow duration-150 hover:shadow-node-hover',
  header:
    'flex items-center gap-2 border-b border-line px-3 py-2',
  headerAccent:
    'h-2.5 w-2.5 shrink-0 rounded-full',
  title: 'text-[13px] font-bold tracking-wide text-content',
  description: 'px-3 pt-2 text-[11px] leading-snug text-muted',
  body: 'flex flex-col gap-2.5 px-3 py-3',
  field: 'flex flex-col gap-1',
  fieldLabel: 'text-[11px] font-semibold uppercase tracking-wide text-muted',
  input: 'field-input',
};
