/**
 * aiService.ts
 * Primary: Puter (Claude) — Fallback: Groq (after user confirms via modal)
 */

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY ?? '';
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const TIMEOUT_MS = 60_000;   // 60s — PDF analysis is heavy
const MAX_RETRIES = 1;       // retry once on timeout before giving up

// ── Quota exceeded event — triggers modal in UI ───────────────────────────────
export const PUTER_QUOTA_EVENT = 'puter:quota-exceeded';

function emitQuotaExceeded() {
    window.dispatchEvent(new CustomEvent(PUTER_QUOTA_EVENT));
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    return Promise.race([
        promise,
        new Promise<T>((_, reject) =>
            setTimeout(() => reject(new Error('AI request timed out. Please try again.')), ms)
        ),
    ]);
}

/**
 * Inspect any error thrown by Puter and return true if it signals
 * insufficient balance / quota exhaustion.
 */
function isPuterQuotaError(err: any): boolean {
    if (!err) return false;

    const QUOTA_CODES = [
        'insufficient_funds',
        'balance_too_low',
        'payment_required',
        'low_balance',
        'quota_exceeded',
        'not_enough_funding',
    ];

    const QUOTA_PHRASES = [
        'balance',
        'funds',
        'quota',
        'credit',
        'payment',
        'low balance',
        'not enough',
    ];

    if (err.status === 402 || err.statusCode === 402) return true;

    const code: string = (err.code ?? err.error?.code ?? '').toLowerCase();
    if (QUOTA_CODES.some(c => code.includes(c))) return true;

    const message: string = (err.message ?? err.error?.message ?? '').toLowerCase();
    if (QUOTA_PHRASES.some(p => message.includes(p))) return true;

    return false;
}

function isTimeoutError(err: any): boolean {
    return err?.message?.toLowerCase().includes('timed out');
}

async function callPuterOnce(messages: any[], model: string): Promise<string> {
    let response: any;

    try {
        response = await withTimeout(
            (window as any).puter.ai.chat(messages, { model }),
            TIMEOUT_MS
        );
    } catch (err: any) {
        if (isPuterQuotaError(err)) throw new Error('PUTER_QUOTA_EXCEEDED');
        if (err instanceof Error) throw err;
        const detail = err?.error?.message ?? err?.message ?? err?.error;
        throw new Error(typeof detail === 'string' ? detail : JSON.stringify(err));
    }

    const msg = response?.message ?? response;
    if (typeof msg?.content === 'string') return msg.content;
    if (Array.isArray(msg?.content))
        return msg.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join('');
    if (typeof response === 'string') return response;
    throw new Error('Unexpected Puter response format.');
}

/** Calls Puter with one automatic retry on timeout */
async function callPuter(messages: any[], model: string): Promise<string> {
    let lastErr: any;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
            return await callPuterOnce(messages, model);
        } catch (err: any) {
            lastErr = err;

            // Quota errors should never be retried — surface immediately
            if (err?.message === 'PUTER_QUOTA_EXCEEDED') throw err;

            // Only retry on timeout
            if (!isTimeoutError(err)) throw err;

            // Last attempt — stop retrying
            if (attempt === MAX_RETRIES) break;

            console.warn(`[ResumeIQ] Puter timed out, retrying… (attempt ${attempt + 1}/${MAX_RETRIES})`);
        }
    }

    throw lastErr;
}

async function callGroq(prompt: string): Promise<string> {
    if (!GROQ_API_KEY) throw new Error('Groq API key not configured.');
    const res = await withTimeout(
        fetch(GROQ_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_API_KEY}` },
            body: JSON.stringify({
                model: GROQ_MODEL,
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.3,
                max_tokens: 4096,
            }),
        }),
        TIMEOUT_MS
    );
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(`Groq error ${res.status}: ${err?.error?.message ?? res.statusText}`);
    }
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? '';
}

/** Wait for user to confirm Groq fallback via modal */
function waitForUserGroqConfirm(): Promise<void> {
    return new Promise((resolve, reject) => {
        emitQuotaExceeded();
        const onConfirm = () => { cleanup(); resolve(); };
        const onCancel = () => { cleanup(); reject(new Error('User cancelled backup AI.')); };
        const cleanup = () => {
            window.removeEventListener('puter:groq-confirmed', onConfirm);
            window.removeEventListener('puter:groq-cancelled', onCancel);
        };
        window.addEventListener('puter:groq-confirmed', onConfirm, { once: true });
        window.addEventListener('puter:groq-cancelled', onCancel, { once: true });
    });
}

export async function sendPrompt(prompt: string, model: string): Promise<string> {
    try {
        return await callPuter([{ role: 'user', content: prompt }], model);
    } catch (err: any) {
        if (err?.message === 'PUTER_QUOTA_EXCEEDED') {
            await waitForUserGroqConfirm();
            return await callGroq(prompt);
        }
        throw err;
    }
}

export async function sendPDFPrompt(
    puterPath: string,
    extractedText: string,
    prompt: string,
    model: string
): Promise<string> {
    try {
        return await callPuter([{
            role: 'user',
            content: [
                { type: 'file', puter_path: puterPath },
                { type: 'text', text: prompt },
            ],
        }], model);
    } catch (err: any) {
        if (err?.message === 'PUTER_QUOTA_EXCEEDED') {
            await waitForUserGroqConfirm();
            const groqPrompt = extractedText
                ? `Here is the resume content extracted from the PDF:\n\n${extractedText}\n\n${prompt}`
                : prompt;
            return await callGroq(groqPrompt);
        }
        throw err;
    }
}