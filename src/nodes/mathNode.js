// mathNode.js
// Demonstrates: multiple target handles on one side (auto-spaced) + a select field.
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'Math',
      className: 'node--math',
      fields: [
        {
          name: 'operator',
          label: 'Operator',
          type: 'select',
          options: [
            { value: 'add', label: '＋ Add' },
            { value: 'subtract', label: '－ Subtract' },
            { value: 'multiply', label: '× Multiply' },
            { value: 'divide', label: '÷ Divide' },
          ],
          default: 'add',
        },
      ],
      handles: [
        { id: 'a', type: 'target', position: 'left' },
        { id: 'b', type: 'target', position: 'left' },
        { id: 'result', type: 'source', position: 'right' },
      ],
    }}
  />
);
