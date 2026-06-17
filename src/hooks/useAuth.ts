import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import {
  checkSignedIn,
  getCurrentUser,
  signIn as puterSignIn,
  signOut as puterSignOut,
} from '@/services/puterService';
import { useToastContext } from '@/context/ToastContext';

/**
 * Manages Puter authentication lifecycle.
 * Checks auth on mount, exposes signIn / signOut actions.
 */
export function useAuth() {
  const { isAuthenticated, username, setAuth, resetToUpload } = useAppStore();
  const { showToast } = useToastContext();

  useEffect(() => {
    (async () => {
      try {
        const signedIn = await checkSignedIn();
        if (signedIn) {
          const user = await getCurrentUser();
          setAuth(true, user.username);
        }
      } catch {
        // Puter not ready — will be retried on sign-in attempt
      }
    })();
  }, [setAuth]);

  const signIn = async () => {
    try {
      await puterSignIn();
      const signedIn = await checkSignedIn();
      if (signedIn) {
        const user = await getCurrentUser();
        setAuth(true, user.username);
      }
    } catch {
      showToast('Sign in failed. Please try again.', 'error');
    }
  };

  const signOut = async () => {
    try {
      await puterSignOut();
      setAuth(false, '');
      resetToUpload();
    } catch {
      showToast('Sign out failed.', 'error');
    }
  };

  return { isAuthenticated, username, signIn, signOut };
}
