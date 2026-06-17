import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';

interface CandidateProfileCardProps {
    data: AnalysisResult;
    targetRole?: string;
}

function ProfileRow({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="flex items-start gap-3 py-[10px] border-b border-[var(--border)] last:border-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text3)] w-[110px] flex-shrink-0 mt-[2px]">
                {label}
            </span>
            <span className="text-[13px] text-[var(--text2)] leading-[1.6]">{value}</span>
        </div>
    );
}

export function CandidateProfileCard({ data, targetRole }: CandidateProfileCardProps) {
    const hasProfile =
        data.candidate_name || data.education || data.work_experience || data.projects_count != null;

    if (!hasProfile) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4"
        >
            <Card>
                <SectionTitle dotColor="var(--accent)">Candidate Profile</SectionTitle>

                {data.candidate_name && (
                    <ProfileRow label="Name" value={data.candidate_name} />
                )}
                {targetRole && targetRole.trim() !== '' && (
                    <ProfileRow label="Target Role" value={targetRole} />
                )}
                {data.education && (
                    <ProfileRow label="Education" value={data.education} />
                )}
                {data.work_experience && (
                    <ProfileRow label="Experience" value={data.work_experience} />
                )}
                {data.projects_count != null && (
                    <ProfileRow label="Projects" value={`${data.projects_count} project${data.projects_count !== 1 ? 's' : ''} listed`} />
                )}
                {data.certifications && data.certifications.length > 0 && (
                    <div className="py-[10px]">
                        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text3)] block mb-2">
                            Certifications
                        </span>
                        <div className="flex flex-wrap gap-2">
                            {data.certifications.map((cert) => (
                                <span
                                    key={cert}
                                    className="text-[12px] px-3 py-[4px] rounded-full bg-[var(--accent-light)] text-[var(--accent)] border border-[var(--accent)] font-medium"
                                >
                                    🏅 {cert}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {data.skills_found && data.skills_found.length > 0 && (
                    <ProfileRow label="Skills" value={`${data.skills_found.length} skills detected`} />
                )}
                <ProfileRow label="Level" value={data.experience_level ?? 'N/A'} />
            </Card>
        </motion.div>
    );
}