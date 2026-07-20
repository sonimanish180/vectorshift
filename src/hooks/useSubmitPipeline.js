import { useCallback, useState } from 'react';
import { shallow } from 'zustand/shallow';
import { parsePipeline } from '../api/pipelineApi';
import { useStore } from '../store';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const useSubmitPipeline = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);

    const submitPipeline = useCallback(async () => {
        setLoading(true);

        try {
            const { num_nodes, num_edges, is_dag } = await parsePipeline(nodes, edges);
            alert(
                `Pipeline submitted successfully!\n\n` +
                `• Nodes: ${num_nodes}\n` +
                `• Edges: ${num_edges}\n` +
                `• Valid DAG: ${is_dag ? 'Yes ✅' : 'No ❌'}`
            );
        } catch (error) {
            alert(
                `Could not reach the backend.\n\n${error.message}\n\n` +
                `Make sure it is running:\n  cd backend && uvicorn main:app --reload`
            );
        } finally {
            setLoading(false);
        }
    }, [edges, nodes]);

    return { loading, submitPipeline };
};
