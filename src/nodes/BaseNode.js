// nodes/BaseNode.js
// ------------------------------------------------------------------
// A single, config-driven node renderer. Every concrete node (Input,
// LLM, Text, ...) describes itself with a plain config object and lets
// BaseNode build the shell, the handles, and the fields. Styling is
// Tailwind + hand-written classes (see index.css), so restyling every
// node is a one-file change.
//
// config shape:
// {
//   title:   string | (data) => string,
//   className?: string,                       // selects the accent color
//   handles: HandleDef[] | (data) => HandleDef[],
//   fields?:  FieldDef[],
//   content?: ReactNode | ({ id, data }) => ReactNode,  // free-form body
// }
//
// HandleDef = { id, type:'source'|'target', position?, top?, style? }
// FieldDef  = { name, label?, type?, options?, placeholder?, default? }
// ------------------------------------------------------------------

import { Fragment, useEffect, useMemo } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { useStore } from '../store';
import { accentFor } from '../theme';

const POSITION_MAP = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

// handles may be a static array or a function of the node's data
// (the function form is what lets the Text node create handles from {{variables}})
const resolveHandles = (handles, data) =>
  typeof handles === 'function' ? handles(data) || [] : handles || [];

// evenly distribute handles that share a side, unless an explicit `top` is given
const withOffsets = (handles) => {
  const groups = {};
  handles.forEach((h) => {
    const side = h.position || 'left';
    (groups[side] = groups[side] || []).push(h);
  });
  return handles.map((h) => {
    const side = h.position || 'left';
    const group = groups[side];
    const index = group.indexOf(h);
    const computedTop = h.top ?? `${((index + 1) * 100) / (group.length + 1)}%`;
    return { ...h, computedTop };
  });
};

// ---- Field renderer -----------------------------------------------
// `nodrag` keeps ReactFlow from dragging the node while editing a field.
const Field = ({ nodeId, field, value, onChange }) => {
  const { name, label, type = 'text', options = [], placeholder } = field;
  const inputId = `${nodeId}-${name}`;

  if (type === 'checkbox') {
    return (
      <label className="nodrag node-checkbox" htmlFor={inputId}>
        <input
          id={inputId}
          type="checkbox"
          checked={!!value}
          onChange={(e) => onChange(name, e.target.checked)}
        />
        {label}
      </label>
    );
  }

  const control = (() => {
    if (type === 'select') {
      return (
        <select
          id={inputId}
          className="nodrag node-input"
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
        >
          {options.map((opt) => {
            const o = typeof opt === 'string' ? { value: opt, label: opt } : opt;
            return (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            );
          })}
        </select>
      );
    }
    if (type === 'textarea') {
      return (
        <textarea
          id={inputId}
          className="nodrag node-input"
          rows={2}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
        />
      );
    }
    return (
      <input
        id={inputId}
        type={type === 'number' ? 'number' : 'text'}
        className="nodrag node-input"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
      />
    );
  })();

  return (
    <div className="node-field">
      {label ? (
        <label className="node-field-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      {control}
    </div>
  );
};

// ---- BaseNode ------------------------------------------------------
export const BaseNode = ({ id, data, config }) => {
  const { title, handles = [], fields = [], content, className = '' } = config;
  const accent = accentFor(className);

  const updateNodeField = useStore((s) => s.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();

  const resolvedHandles = useMemo(
    () => withOffsets(resolveHandles(handles, data)),
    [handles, data]
  );

  // Re-register handles with ReactFlow whenever their set changes so edges
  // attach to the correct positions (essential for dynamic handles, Part 3).
  useEffect(() => {
    updateNodeInternals(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, resolvedHandles.map((h) => h.id).join('|')]);

  const getValue = (field) => data?.[field.name] ?? field.default ?? '';
  const handleChange = (name, value) => updateNodeField(id, name, value);
  const titleText = typeof title === 'function' ? title(data) : title;

  // Accent is dynamic per node type, so it's passed as CSS variables that
  // the hand-written classes in index.css consume.
  const accentVars = { '--accent': accent, '--accent-soft': `${accent}1A` };

  return (
    <div className={`node-card ${className}`} style={accentVars}>
      <div className="node-header">
        <span className="node-dot" />
        <span className="node-title">{titleText}</span>
      </div>

      <div className="node-body">
        {fields.map((field) => (
          <Field
            key={field.name}
            nodeId={id}
            field={field}
            value={getValue(field)}
            onChange={handleChange}
          />
        ))}
        {typeof content === 'function' ? content({ id, data }) : content}
      </div>

      {resolvedHandles.map((h) => (
        <Fragment key={h.id}>
          <Handle
            type={h.type}
            position={POSITION_MAP[h.position] ?? Position.Left}
            id={`${id}-${h.id}`}
            style={{ top: h.computedTop, background: accent, ...(h.style || {}) }}
          />
          {h.label ? (
            <span
              className="node-handle-label"
              data-side={h.position || 'left'}
              style={{ top: h.computedTop }}
            >
              {h.label}
            </span>
          ) : null}
        </Fragment>
      ))}
    </div>
  );
};

export default BaseNode;
