import { useLayoutEffect, useRef } from 'react';

export const AutoResizeTextarea = ({ value, onChange, className, widthKey }) => {
    const areaRef = useRef(null);

    useLayoutEffect(() => {
        const area = areaRef.current;
        if (!area) return;

        area.style.height = 'auto';
        area.style.height = `${area.scrollHeight}px`;
    }, [value, widthKey]);

    return <textarea ref={areaRef} rows={1} className={className} value={value} onChange={onChange} />;
};