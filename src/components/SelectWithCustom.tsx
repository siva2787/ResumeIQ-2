import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SelectWithCustomProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder: string;
    customPlaceholder: string;
    selectLabel: string;
}

export function SelectWithCustom({
    value,
    onChange,
    options,
    placeholder,
    customPlaceholder,
    selectLabel,
}: SelectWithCustomProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const isPreset = options.includes(value);
    const isCustomMode = !isPreset && value !== '';
    const wrapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function onClickOutside(e: MouseEvent) {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
                setOpen(false);
                setQuery('');
            }
        }
        document.addEventListener('mousedown', onClickOutside);
        return () => document.removeEventListener('mousedown', onClickOutside);
    }, []);

    const filtered = query.trim() === ''
        ? options
        : options.filter((o) => o.toLowerCase().includes(query.toLowerCase()));

    const displayLabel = isPreset
        ? value
        : isCustomMode
            ? (value === '__custom' ? 'Custom…' : value)
            : placeholder;

    function pick(opt: string) {
        onChange(opt);
        setOpen(false);
        setQuery('');
    }

    function pickCustom() {
        onChange('__custom');
        setOpen(false);
        setQuery('');
    }

    return (
        <div className="flex flex-col gap-2" ref={wrapRef}>
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    className={`flex items-center justify-between w-full bg-[var(--bg)] border-2 rounded-xl text-[14px] px-4 py-3 outline-none transition-all text-left ${open ? 'border-[var(--accent)] bg-white shadow-md' : 'border-[var(--border)] hover:border-[var(--text3)]'
                        } ${isPreset || isCustomMode ? 'text-[var(--text)]' : 'text-[var(--text3)]'}`}
                >
                    <span className="truncate">{displayLabel}</span>
                    <motion.svg
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        width="16" height="16" viewBox="0 0 16 16" fill="none"
                        className="flex-shrink-0 ml-2 text-[var(--text3)]"
                    >
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                </button>

                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute z-50 mt-2 w-full bg-white border border-[var(--border)] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] overflow-hidden"
                        >
                            <div className="p-2 border-b border-[var(--border)]">
                                <input
                                    autoFocus
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search…"
                                    className="w-full text-[13px] px-3 py-[7px] rounded-lg bg-[var(--bg)] outline-none border border-transparent focus:border-[var(--accent)]"
                                />
                            </div>
                            <div className="max-h-[220px] overflow-y-auto py-1">
                                {filtered.length === 0 && (
                                    <div className="px-4 py-3 text-[13px] text-[var(--text3)]">No matches</div>
                                )}
                                {filtered.map((opt) => (
                                    <button
                                        key={opt}
                                        type="button"
                                        onClick={() => pick(opt)}
                                        className={`w-full text-left px-4 py-[9px] text-[13px] transition-colors ${opt === value
                                                ? 'bg-[var(--accent-light)] text-[var(--accent)] font-semibold'
                                                : 'text-[var(--text2)] hover:bg-[var(--bg2)]'
                                            }`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                                <div className="border-t border-[var(--border)] mt-1">
                                    <button
                                        type="button"
                                        onClick={pickCustom}
                                        className="w-full text-left px-4 py-[9px] text-[13px] font-medium text-[var(--accent)] hover:bg-[var(--accent-light)] transition-colors flex items-center gap-2"
                                    >
                                        <span className="text-[15px] leading-none">+</span>{selectLabel}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {isCustomMode && (
                <motion.input
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2 }}
                    type="text"
                    value={value === '__custom' ? '' : value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={customPlaceholder}
                    autoFocus
                    className="bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-[14px] px-4 py-3 outline-none transition-all focus:border-[var(--accent)] focus:bg-white focus:shadow-md w-full placeholder:text-[var(--text3)]"
                />
            )}
        </div>
    );
}