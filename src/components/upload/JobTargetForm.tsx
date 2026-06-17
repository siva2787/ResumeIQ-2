import { useAppStore } from '@/store/useAppStore';
import { Card, SectionTitle } from '@/components/ui/Card';
import { SelectWithCustom } from '@/components/SelectWithCustom';
import { JOB_ROLES, TARGET_COMPANIES } from '@/constants/jobOptions';

export function JobTargetForm() {
  const { form, setForm } = useAppStore();

  return (
    <Card className="animate-fade-up" padding="p-8 md:p-10" style={{ animationDelay: '80ms' } as React.CSSProperties}>
      <SectionTitle dotColor="var(--accent)">
        Target Role
        <span className="ml-3 font-normal normal-case tracking-normal text-[12px] text-[var(--text3)] italic">
          (Optional for tailored analysis)
        </span>
      </SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-2">
        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-bold text-[var(--text3)] uppercase tracking-[0.1em]">
            Target Company
          </label>
          <SelectWithCustom
            value={form.company}
            onChange={(v) => setForm({ company: v })}
            options={TARGET_COMPANIES}
            placeholder="Select a company…"
            customPlaceholder="Type your target company"
            selectLabel="Other / Custom company…"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-bold text-[var(--text3)] uppercase tracking-[0.1em]">
            Target Position
          </label>
          <SelectWithCustom
            value={form.jobTitle}
            onChange={(v) => setForm({ jobTitle: v })}
            options={JOB_ROLES}
            placeholder="Select a role…"
            customPlaceholder="Type your target role"
            selectLabel="Other / Custom role…"
          />
        </div>

        <div className="flex flex-col gap-2 col-span-1 sm:col-span-2">
          <label
            htmlFor="jd-input"
            className="text-[11px] font-bold text-[var(--text3)] uppercase tracking-[0.1em]"
          >
            Job Description (Recommended)
          </label>
          <textarea
            id="jd-input"
            rows={5}
            placeholder="Paste the job description here for precise ATS match % and tailored skill gap analysis..."
            value={form.jd}
            onChange={(e) => setForm({ jd: e.target.value })}
            className="bg-[var(--bg)] border-2 border-[var(--border)] rounded-xl text-[14px] px-4 py-3 outline-none transition-all focus:border-[var(--accent)] focus:bg-white focus:shadow-md w-full resize-none placeholder:text-[var(--text3)] leading-relaxed"
          />
        </div>
      </div>
    </Card>
  );
}