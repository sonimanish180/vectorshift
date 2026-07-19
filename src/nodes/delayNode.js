// delayNode.js
// Demonstrates: a numeric field with a simple passthrough input/output.
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'Delay',
      className: 'node--delay',
      fields: [
        {
          name: 'seconds',
          label: 'Seconds',
          type: 'number',
          default: 1,
        },
      ],
      handles: [
        { id: 'input', type: 'target', position: 'left' },
        { id: 'output', type: 'source', position: 'right' },
      ],
    }}
  />
);
