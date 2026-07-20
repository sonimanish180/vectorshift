// submit.js
// Part 4: send the pipeline (nodes + edges) to the backend and alert the result.
import { useSubmitPipeline } from './hooks/useSubmitPipeline';

export const SubmitButton = () => {
  const { loading, submitPipeline } = useSubmitPipeline();

  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={submitPipeline}
        disabled={loading}
        className="rounded-xl bg-brand px-10 py-3 text-[15px] font-semibold text-white shadow-node transition hover:bg-brand-strong hover:shadow-node-hover active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Submitting…' : 'Submit Pipeline'}
      </button>
    </div>
  );
};
