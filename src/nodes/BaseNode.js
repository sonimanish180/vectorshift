import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { AutoResizeTextarea } from '../components/AutoResizeTextarea';
import { accentFor, nodeStyles } from '../constants/nodeStyles';
import { useNodeConfig } from '../hooks/useNodeConfig';
import { getNodeFieldValue } from '../services/nodeConfigService';

const positionMap = {
    Left: Position.Left,
    Right: Position.Right,
};

// Width bounds for a growable node (px).
const GROW_MIN_WIDTH = 240;
const GROW_MAX_WIDTH = 420;
// Horizontal chrome around the text: card px-3 (24) + textarea px-2.5 (20) +
// card border (2) + textarea border (2) + a couple px slack.
const GROW_CHROME = 52;

export const BaseNode = ({ id, data, type }) => {
    const accent = accentFor(type);
    const updateNodeInternals = useUpdateNodeInternals();
    const { config, initialValues, dynamicSpec, dynamicVariables } = useNodeConfig(type, data);

    const getValue = (field) => getNodeFieldValue(field, data, initialValues);

    // Width auto-sizing for growable nodes (e.g. Text). We measure the widest
    // line of the auto-resize field via a hidden mirror and set the CARD width,
    // so the card and its full-width textarea grow together. Beyond the max,
    // the textarea wraps and grows in height instead.
    const growField = config.grow ? (config.fields || []).find((f) => f.autoResize) : null;
    const growValue = growField ? getValue(growField) : '';
    const mirrorRef = useRef(null);
    const [cardWidth, setCardWidth] = useState(GROW_MIN_WIDTH);

    useLayoutEffect(() => {
        if (!growField || !mirrorRef.current) return;
        mirrorRef.current.textContent = growValue || ' ';
        const measured = mirrorRef.current.offsetWidth + GROW_CHROME;
        setCardWidth(Math.min(GROW_MAX_WIDTH, Math.max(GROW_MIN_WIDTH, measured)));
    }, [growField, growValue]);

    // Re-register handles with ReactFlow whenever the variable set changes so
    // edges stay attached to the right positions.
    useEffect(() => {
        updateNodeInternals(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, dynamicVariables.join('|')]);

    const renderField = (field) => {
        const value = getValue(field);

        const handleValueChange = (e) => {
            const nextValue =
                field.type === 'number'
                    ? e.target.value === ''
                        ? ''
                        : Number(e.target.value)
                    : e.target.value;
            data?.onChange?.(field.key, nextValue);
        };

        const commonProps = {
            className: `nodrag ${nodeStyles.input}`,
            value,
            onChange: handleValueChange,
        };

        let control;
        if (field.type === 'select') {
            control = (
                <select {...commonProps}>
                    {(field.options || []).map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            );
        } else if (field.type === 'textarea' && field.autoResize) {
            control = <AutoResizeTextarea {...commonProps} widthKey={cardWidth} />;
        } else if (field.type === 'textarea') {
            control = <textarea rows={3} {...commonProps} />;
        } else if (field.type === 'number') {
            control = <input type="number" {...commonProps} />;
        } else {
            control = <input type="text" {...commonProps} />;
        }

        return (
            <label key={field.key} className={nodeStyles.field}>
                {field.label ? <span className={nodeStyles.fieldLabel}>{field.label}</span> : null}
                {control}
            </label>
        );
    };

    // Even vertical spacing for the dynamic variable handles.
    const dynamicPosition = positionMap[dynamicSpec?.position] || Position.Left;
    const cardClass = `${nodeStyles.cardBase} ${config.grow ? '' : nodeStyles.cardMaxWidth}`;
    const cardStyle = { '--accent': accent };
    if (config.grow) cardStyle.width = cardWidth;

    return (
        <div className={cardClass} style={cardStyle}>
            {growField ? <span ref={mirrorRef} className="node-text-mirror" aria-hidden="true" /> : null}
            {(config.handles || []).map((handle) => (
                <Handle
                    key={`${id}-${handle.id}`}
                    type={handle.type}
                    position={positionMap[handle.position] || Position.Right}
                    id={`${id}-${handle.id}`}
                    style={handle.style}
                />
            ))}

            {dynamicVariables.map((name, index) => {
                const top = `${((index + 1) * 100) / (dynamicVariables.length + 1)}%`;
                return (
                    <Fragment key={`${id}-var-${name}`}>
                        <Handle
                            type={dynamicSpec.type || 'target'}
                            position={dynamicPosition}
                            id={`${id}-var-${name}`}
                            style={{ top }}
                        />
                        <span className="node-handle-label" style={{ top }}>
                            {name}
                        </span>
                    </Fragment>
                );
            })}

            <div className={nodeStyles.header} style={{ background: `linear-gradient(90deg, ${accent}1F, transparent)` }}>
                <span className={nodeStyles.headerAccent} style={{ backgroundColor: accent }} />
                <span className={nodeStyles.title}>{config.title}</span>
            </div>

            {config.description ? <div className={nodeStyles.description}>{config.description}</div> : null}

            {(config.fields || []).length > 0 ? (
                <div className={nodeStyles.body}>{(config.fields || []).map(renderField)}</div>
            ) : (
                <div className="px-3 py-3" />
            )}
        </div>
    );
};
