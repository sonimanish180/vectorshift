// outputNode.js
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'Output',
      className: 'node--output',
      fields: [
        {
          name: 'outputName',
          label: 'Name',
          type: 'text',
          default: id.replace('customOutput-', 'output_'),
        },
        {
          name: 'outputType',
          label: 'Type',
          type: 'select',
          options: ['Text', 'Image'],
          default: 'Text',
        },
      ],
      handles: [{ id: 'value', type: 'target', position: 'left' }],
    }}
  />
);
