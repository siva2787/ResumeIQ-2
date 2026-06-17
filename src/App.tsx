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
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AuthOverlay />
      <Header />
      <main id="app-main" style={{ flex: 1, paddingTop: '40px', paddingBottom: '64px' }}>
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