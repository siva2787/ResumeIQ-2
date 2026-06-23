import { useAppStore } from '@/store/useAppStore';
import { ToastProvider } from '@/context/ToastContext';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { AuthOverlay } from '@/components/shared/AuthOverlay';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { UploadPage } from '@/pages/UploadPage';
import { LoadingScreen } from '@/components/analysis/LoadingScreen';
import { ResultsScreen } from '@/components/results/ResultsScreen';
import { RetryScreen } from '@/components/results/RetryScreen';
import { QuotaModal } from '@/components/ui/QuotaModal';
import { useQuotaModal } from '@/hooks/useQuotaModal';

function AppContent() {
  const { screen } = useAppStore();
  const { open, handleContinueWithGroq, handleClose } = useQuotaModal();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      <AuthOverlay />
      <Header />
      <main id="app-main" style={{ flex: 1, paddingTop: '40px', paddingBottom: '64px', position: 'relative', zIndex: 1 }}>
        <div className="app-container">
          {screen === 'upload' && <UploadPage />}
          {screen === 'loading' && <LoadingScreen />}
          {screen === 'results' && <ResultsScreen />}
          {screen === 'retry' && <RetryScreen />}
        </div>
      </main>
      <Footer />
      <ToastContainer />
      <QuotaModal
        open={open}
        onContinueWithGroq={handleContinueWithGroq}
        onClose={handleClose}
      />
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

export default App;