// apiNode.js
// Demonstrates: a dynamic title derived from data + mixed field types.
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: (d) => `API · ${d?.method || 'GET'}`,
      className: 'node--api',
      fields: [
        {
          name: 'method',
          label: 'Method',
          type: 'select',
          options: ['GET', 'POST', 'PUT', 'DELETE'],
          default: 'GET',
        },
        {
          name: 'url',
          label: 'URL',
          type: 'text',
          placeholder: 'https://api.example.com',
          default: '',
        },
      ],
      handles: [
        { id: 'body', type: 'target', position: 'left' },
        { id: 'response', type: 'source', position: 'right' },
      ],
    }}
  />
);
