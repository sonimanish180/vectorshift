// filterNode.js
// Demonstrates: textarea + checkbox fields.
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'Filter',
      className: 'node--filter',
      fields: [
        {
          name: 'condition',
          label: 'Condition',
          type: 'textarea',
          placeholder: 'item.score > 0.5',
          default: '',
        },
        {
          name: 'keepMatches',
          label: 'Keep matches',
          type: 'checkbox',
          default: true,
        },
      ],
      handles: [
        { id: 'input', type: 'target', position: 'left' },
        { id: 'output', type: 'source', position: 'right' },
      ],
    }}
  />
);
