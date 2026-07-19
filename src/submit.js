// submit.js
// Part 4: send the pipeline (nodes + edges) to the backend and alert the result.
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const API_URL = 'http://localhost:8000/pipelines/parse';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const { num_nodes, num_edges, is_dag } = await response.json();
      const dag = is_dag ? 'Yes ✅' : 'No ❌';
      alert(
        `Pipeline submitted successfully!\n\n` +
          `• Nodes: ${num_nodes}\n` +
          `• Edges: ${num_edges}\n` +
          `• Valid DAG: ${dag}`
      );
    } catch (error) {
      alert(
        `Could not reach the backend.\n\n${error.message}\n\n` +
          `Make sure it is running:\n  cd backend && uvicorn main:app --reload`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="rounded-xl bg-brand px-10 py-3 text-[15px] font-semibold text-white shadow-[0_6px_18px_rgba(99,102,241,0.35)] transition hover:bg-brand-dark hover:shadow-[0_8px_22px_rgba(99,102,241,0.45)] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Submitting…' : 'Submit Pipeline'}
      </button>
    </div>
  );
};
