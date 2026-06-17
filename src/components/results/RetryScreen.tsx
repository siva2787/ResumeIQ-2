import { useAppStore } from '@/store/useAppStore';
import { useAnalysis } from '@/hooks/useAnalysis';

/**
 * Shown when Puter is busy/overloaded.
 * Lets the user retry without losing their file/form state.
 */
export function RetryScreen() {
    const { setScreen } = useAppStore();
    const { startAnalysis } = useAnalysis();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center gap-6">
            <div className="flex flex-col items-center gap-3">
                <span className="text-5xl">⏳</span>
                <h1 className="text-2xl font-semibold tracking-tight">
                    AI is overloaded right now
                </h1>
                <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
                    Puter's AI service is under heavy load and couldn't process your
                    resume. This is temporary — try again in a moment.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
                <button
                    onClick={startAnalysis}
                    className="flex-1 bg-primary text-primary-foreground rounded-xl px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
                >
                    Try again
                </button>
                <button
                    onClick={() => setScreen('upload')}
                    className="flex-1 border border-border rounded-xl px-5 py-3 text-sm font-medium hover:bg-muted transition-colors"
                >
                    Go back
                </button>
            </div>
        </div>
    );
}