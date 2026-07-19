import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="flex h-screen flex-col bg-surface">
      <header className="z-20 flex items-center gap-3 bg-gradient-to-r from-ink to-panel px-6 py-4 text-white">
        <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-brand to-violet-500" />
        <h1 className="text-lg font-bold tracking-wide">VectorShift Pipeline Builder</h1>
      </header>

      {/* Full-screen canvas with floating toolbar (top) and submit (bottom) */}
      <main className="relative min-h-0 flex-1">
        <PipelineUI />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center p-4">
          <div className="pointer-events-auto w-full max-w-5xl">
            <PipelineToolbar />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center p-5">
          <div className="pointer-events-auto">
            <SubmitButton />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
