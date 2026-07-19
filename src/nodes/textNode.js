// textNode.js
// Part 3: the Text node
//  (1) auto-resizes its width/height as the user types, and
//  (2) creates a left-side target Handle for every valid {{variable}}.
import { useLayoutEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const DEFAULT_TEXT = '{{input}}';

// Match {{ name }} where `name` is a valid JS identifier. Deduped by caller.
const VARIABLE_RE = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

export const parseVariables = (text = '') => {
  const found = new Set();
  let match;
  while ((match = VARIABLE_RE.exec(text)) !== null) {
    found.add(match[1]);
  }
  return [...found];
};

// Auto-resizing textarea. A hidden mirror measures the natural width of the
// widest line; height follows scrollHeight. Text is stored in node.data.text.
const MIN_W = 180;
const MAX_W = 460;

const TextNodeBody = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const value = data?.text ?? DEFAULT_TEXT;
  const areaRef = useRef(null);
  const mirrorRef = useRef(null);

  useLayoutEffect(() => {
    const area = areaRef.current;
    const mirror = mirrorRef.current;
    if (!area) return;

    // Height: shrink then grow to content.
    area.style.height = 'auto';
    area.style.height = `${area.scrollHeight}px`;

    // Width: measure the widest line via the mirror, then clamp.
    if (mirror) {
      mirror.textContent = value || ' ';
      const width = Math.min(MAX_W, Math.max(MIN_W, mirror.offsetWidth + 26));
      area.style.width = `${width}px`;
    }
  }, [value]);

  return (
    <div className="node-field">
      <span className="node-field-label">Text</span>
      <textarea
        ref={areaRef}
        className="nodrag node-input"
        rows={1}
        value={value}
        onChange={(e) => updateNodeField(id, 'text', e.target.value)}
      />
      <span ref={mirrorRef} className="node-text-mirror" aria-hidden="true" />
    </div>
  );
};

export const TextNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    config={{
      title: 'Text',
      className: 'node--text',
      // Handles are a function of data: one left target per variable, plus the output.
      handles: (d) => [
        ...parseVariables(d?.text ?? DEFAULT_TEXT).map((name) => ({
          id: `var-${name}`,
          type: 'target',
          position: 'left',
          label: name,
        })),
        { id: 'output', type: 'source', position: 'right' },
      ],
      content: (props) => <TextNodeBody {...props} />,
    }}
  />
);
