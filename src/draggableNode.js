// draggableNode.js
import { accentFor } from './theme';

// Map toolbar `type` -> the className BaseNode uses, so the toolbar chip
// and the node it creates share the same accent color.
const TYPE_TO_CLASS = {
  customInput: 'node--input',
  customOutput: 'node--output',
  llm: 'node--llm',
  text: 'node--text',
  math: 'node--math',
  filter: 'node--filter',
  api: 'node--api',
  delay: 'node--delay',
  note: 'node--note',
};

export const DraggableNode = ({ type, label }) => {
  const accent = accentFor(TYPE_TO_CLASS[type] || '');

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`node-chip ${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
      <span className="text-[13px] font-semibold text-ink">{label}</span>
    </div>
  );
};
