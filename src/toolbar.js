// toolbar.js
import { useRef } from 'react';
import { DraggableNode } from './draggableNode';
import nodeConfigs from './services/nodeConfigs.json';

const toolbarNodeEntries = Object.entries(nodeConfigs).map(([type, config]) => ({
    type,
    label: config.title,
}));

const ChevronLeft = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 18l-6-6 6-6" />
    </svg>
);
const ChevronRight = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18l6-6-6-6" />
    </svg>
);

const arrowClasses =
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-content transition hover:text-brand hover:shadow-node-hover';

export const PipelineToolbar = () => {
    const trackRef = useRef(null);

    const scroll = (direction) => {
        const el = trackRef.current;
        if (!el) return;
        el.scrollBy({ left: direction * 220, behavior: 'smooth' });
    };

    return (
        <div className="mx-auto w-full max-w-xl rounded-3xl border border-line bg-surface px-3 py-3 shadow-node">
            <div className="flex items-center gap-2">
                <button type="button" onClick={() => scroll(-1)} className={arrowClasses} aria-label="Previous nodes">
                    <ChevronLeft />
                </button>

                <div ref={trackRef} className="no-scrollbar flex flex-1 gap-2.5 overflow-x-auto scroll-smooth">
                    {toolbarNodeEntries.map((node) => (
                        <DraggableNode key={node.type} type={node.type} label={node.label} />
                    ))}
                </div>

                <button type="button" onClick={() => scroll(1)} className={arrowClasses} aria-label="Next nodes">
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
};
