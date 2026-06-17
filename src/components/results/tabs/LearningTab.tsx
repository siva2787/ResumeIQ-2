import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult, SkillResource } from '@/types';
import { getCoursesForSkills } from '@/utils/courseMap';

interface LearningTabProps {
    data: AnalysisResult;
    targetRole?: string;
}

const PLATFORM_COLORS: Record<string, { bg: string; color: string; border: string }> = {
    Coursera: { bg: '#EEF2FF', color: '#4F46E5', border: '#4F46E5' },
    YouTube: { bg: '#FFF1F1', color: '#DC2626', border: '#DC2626' },
    Udemy: { bg: '#FFF7ED', color: '#EA580C', border: '#EA580C' },
    freeCodeCamp: { bg: '#F0FDF4', color: '#16A34A', border: '#16A34A' },
    Google: { bg: '#EFF6FF', color: '#2563EB', border: '#2563EB' },
    LinkedIn: { bg: '#EFF6FF', color: '#0A66C2', border: '#0A66C2' },
    edX: { bg: '#F5F3FF', color: '#7C3AED', border: '#7C3AED' },
    Udacity: { bg: '#EFFCFB', color: '#0D9488', border: '#0D9488' },
    default: { bg: 'var(--bg2)', color: 'var(--text2)', border: 'var(--border)' },
};

function getPlatformStyle(platform: string) {
    for (const key of Object.keys(PLATFORM_COLORS)) {
        if (platform.toLowerCase().includes(key.toLowerCase())) return PLATFORM_COLORS[key];
    }
    return PLATFORM_COLORS.default;
}

function ResourceCard({ resource, index }: { resource: SkillResource; index: number }) {
    const style = getPlatformStyle(resource.platform);
    return (
        <motion.a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            className="group block border border-[var(--border)] rounded-[12px] p-4 mb-3 bg-[var(--surface)] cursor-pointer transition-all duration-200 hover:border-[var(--accent)] hover:shadow-[0_4px_18px_rgba(45,106,79,0.12)]"
        >
            <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--accent)] bg-[var(--accent-light)] px-2 py-[3px] rounded-md">
                    {resource.skill}
                </span>
                <span
                    className="text-[10px] font-semibold px-[8px] py-[3px] rounded-full border"
                    style={{ background: style.bg, color: style.color, borderColor: style.border }}
                >
                    {resource.platform}
                </span>
            </div>

            <div className="text-[14px] font-semibold text-[var(--text)] mb-2 leading-[1.5] group-hover:text-[var(--accent)] transition-colors">
                {resource.course}
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2">
                {resource.cert ? (
                    <span className="text-[11px] text-[var(--warn)] bg-[var(--warn-light)] border border-dashed border-[var(--warn)] rounded-md px-2 py-[3px] inline-block">
                        🏅 Cert: {resource.cert}
                    </span>
                ) : <span />}

                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--accent)] opacity-80 group-hover:opacity-100 group-hover:gap-[6px] transition-all">
                    Start Learning
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-[2px]">
                        <path d="M3 7h8M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </div>
        </motion.a>
    );
}

export function LearningTab({ data, targetRole }: LearningTabProps) {
    const jdGaps = data.jd_missing_skills ?? [];
    const resumeGaps = data.missing_keywords ?? [];
    const missing = useMemo(() => {
        const seen = new Set<string>();
        const ordered: string[] = [];
        for (const skill of [...jdGaps, ...resumeGaps]) {
            const key = skill.toLowerCase().trim();
            if (!seen.has(key)) { seen.add(key); ordered.push(skill); }
        }
        return ordered;
    }, [jdGaps, resumeGaps]);

    const resources = useMemo(() => getCoursesForSkills(missing), [missing]);

    if (missing.length === 0) {
        return (
            <Card>
                <p className="text-[13px] text-[var(--text3)]">No missing skills detected — nothing to recommend!</p>
            </Card>
        );
    }

    return (
        <div>
            <Card className="mb-4">
                <SectionTitle dotColor="var(--accent)">Learning Roadmap — Fill Your Skill Gaps</SectionTitle>
                <p className="text-[12px] text-[var(--text3)] mb-4">
                    {targetRole && targetRole.trim() !== ''
                        ? <>Curated courses to close the skill gaps that matter most for <span className="font-semibold text-[var(--text2)]">{targetRole}</span> roles.</>
                        : 'Curated courses and certifications for each missing skill in your profile.'}
                </p>
                {resources.map((r, i) => <ResourceCard key={r.skill} resource={r} index={i} />)}
            </Card>

            <Card>
                <SectionTitle dotColor="var(--warn)">Skills to Target ({missing.length})</SectionTitle>
                <div className="flex flex-wrap gap-2">
                    {missing.map((skill) => (
                        <span key={skill}
                            className="inline-flex items-center px-3 py-[5px] rounded-full text-[12px] font-medium bg-[var(--warn-light)] text-[var(--warn)] border border-dashed border-[var(--warn)]">
                            {skill}
                        </span>
                    ))}
                </div>
            </Card>
        </div>
    );
}