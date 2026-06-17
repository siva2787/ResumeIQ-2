// Drop this component wherever your jobTitle input is in the upload form
// Usage: <JobRoleSelect value={form.jobTitle} onChange={(v) => setForm({ jobTitle: v })} />

const JOB_ROLES = [
    'Data Analyst', 'Python Developer', 'Machine Learning Engineer',
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'DevOps Engineer', 'Cloud Engineer', 'UI/UX Designer',
    'Android Developer', 'iOS Developer', 'Data Scientist',
    'Cybersecurity Analyst', 'Product Manager', 'Business Analyst',
];

interface JobRoleSelectProps {
    value: string;
    onChange: (value: string) => void;
}

export function JobRoleSelect({ value, onChange }: JobRoleSelectProps) {
    return (
        <div className="flex flex-col gap-2">
            {/* Preset dropdown */}
            <select
                value={JOB_ROLES.includes(value) ? value : ''}
                onChange={(e) => { if (e.target.value) onChange(e.target.value); }}
                className="w-full text-[13px] text-[var(--text2)] bg-[var(--surface)] border border-[var(--border)] rounded-lg px-3 py-[9px] cursor-pointer focus:outline-none focus:border-[var(--accent)]"
            >
                <option value="">Select a role…</option>
                {JOB_ROLES.map((role) => (
                    <option key={role} value={role}>{role}</option>
                ))}
                <option value="__custom">Custom role…</option>
            </select>

            {/* Custom text input — shown when not a preset */}
            {(!JOB_ROLES.includes(value) || value === '') && (
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Or type your target role"
                    className="w-full text-[13px] text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] rounded-lg px-3 py-[9px] focus:outline-none focus:border-[var(--accent)] placeholder:text-[var(--text3)]"
                />
            )}
        </div>
    );
}