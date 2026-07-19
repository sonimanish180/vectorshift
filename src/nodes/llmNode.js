// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'LLM',
      className: 'node--llm',
      content: <span className="text-[13px] text-slate-600">This is a LLM.</span>,
      handles: [
        { id: 'system', type: 'target', position: 'left' },
        { id: 'prompt', type: 'target', position: 'left' },
        { id: 'response', type: 'source', position: 'right' },
      ],
    }}
  />
);
