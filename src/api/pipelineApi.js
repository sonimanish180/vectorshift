const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const parsePipeline = async (nodes, edges) => {
    const response = await fetch(`${API_BASE}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
    });

    if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
    }

    return response.json();
};
