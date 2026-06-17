import { useEffect, useState } from 'react';
import { PUTER_QUOTA_EVENT } from '@/services/aiService';

export function useQuotaModal() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handler = () => setOpen(true);
        window.addEventListener(PUTER_QUOTA_EVENT, handler);
        return () => window.removeEventListener(PUTER_QUOTA_EVENT, handler);
    }, []);

    const handleContinueWithGroq = () => {
        setOpen(false);
        window.dispatchEvent(new CustomEvent('puter:groq-confirmed'));
    };

    const handleClose = () => {
        setOpen(false);
        window.dispatchEvent(new CustomEvent('puter:groq-cancelled'));
    };

    return { open, handleContinueWithGroq, handleClose };
}