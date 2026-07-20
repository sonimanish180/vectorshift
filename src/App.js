import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './hooks/useTheme';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex h-screen flex-col bg-canvas text-content">
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      {/* Full-screen canvas with floating toolbar (top) and submit (bottom) */}
      <main className="relative min-h-0 flex-1">
        <PipelineUI theme={theme} />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center p-4">
          <div className="pointer-events-auto w-full max-w-6xl">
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
