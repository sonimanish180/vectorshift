// noteNode.js
// Demonstrates: a node with NO handles — the abstraction makes handles optional.
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'Note',
      className: 'node--note',
      fields: [
        {
          name: 'note',
          label: '',
          type: 'textarea',
          placeholder: 'Write a comment...',
          default: '',
        },
      ],
      handles: [],
    }}
  />
);
