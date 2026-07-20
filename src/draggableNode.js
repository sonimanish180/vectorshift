// draggableNode.js
import { accentFor } from './constants/nodeStyles';

export const DraggableNode = ({ type, label }) => {
  const accent = accentFor(type);

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`${type} flex h-11 min-w-[92px] shrink-0 cursor-grab select-none items-center gap-2 rounded-xl border border-line bg-surface px-3 text-content shadow-panel transition-all duration-150 hover:-translate-y-px hover:shadow-node-hover active:cursor-grabbing`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
      <span className="text-[13px] font-semibold">{label}</span>
    </div>
  );
};
