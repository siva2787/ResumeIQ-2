import type { AnalysisResult, AnalysisMeta } from '@/types';

function escape(value: unknown): string {
    const str = value == null ? '' : String(value);
    const escaped = str.replace(/"/g, '""');
    return `"${escaped}"`;
}

function row(...cells: unknown[]): string {
    return cells.map(escape).join(',');
}

export function exportToCSV(result: AnalysisResult, meta: AnalysisMeta): void {
    const lines: string[] = [];

    // Header info
    lines.push(row('ResumeIQ Analysis Report'));
    lines.push(row('File', meta.fileName));
    lines.push(row('Job Title', meta.jobTitle ?? ''));
    lines.push(row('Company', meta.company ?? ''));
    lines.push(row('Generated', new Date().toLocaleString()));
    lines.push('');

    // Candidate profile
    lines.push(row('CANDIDATE PROFILE'));
    if (result.candidate_name) lines.push(row('Name', result.candidate_name));
    if (result.education) lines.push(row('Education', result.education));
    if (result.work_experience) lines.push(row('Experience', result.work_experience));
    if (result.experience_level) lines.push(row('Level', result.experience_level));
    if (result.salary_range) lines.push(row('Estimated Salary', result.salary_range));
    lines.push('');

    // Scores
    lines.push(row('SCORES'));
    lines.push(row('Metric', 'Score'));
    lines.push(row('Overall Score', result.overall_score));
    lines.push(row('ATS Score', result.ats_score));
    lines.push(row('Readability Score', result.readability_score));
    lines.push(row('Impact Score', result.impact_score));
    lines.push(row('Technical Depth', result.technical_depth));
    if (result.jd_match_percent != null) {
        lines.push(row('JD Match %', result.jd_match_percent));
    }
    lines.push('');

    // Summary
    lines.push(row('SUMMARY'));
    lines.push(row(result.summary ?? ''));
    lines.push(row('Recruiter Impression', result.recruiter_impression ?? ''));
    lines.push('');

    // Skills
    lines.push(row('SKILLS FOUND'));
    (result.skills_found ?? []).forEach((s) => lines.push(row(s)));
    lines.push('');

    lines.push(row('MISSING KEYWORDS'));
    (result.missing_keywords ?? []).forEach((k) => lines.push(row(k)));
    lines.push('');

    if (result.jd_missing_skills && result.jd_missing_skills.length > 0) {
        lines.push(row('JD MISSING SKILLS'));
        result.jd_missing_skills.forEach((s) => lines.push(row(s)));
        lines.push('');
    }

    // Strengths & Weaknesses
    lines.push(row('STRENGTHS', 'Detail'));
    (result.strengths ?? []).forEach((s) => lines.push(row(s.tip, s.explanation)));
    lines.push('');

    lines.push(row('WEAKNESSES', 'Detail'));
    (result.weaknesses ?? []).forEach((w) => lines.push(row(w.tip, w.explanation)));
    lines.push('');

    // Suggestions
    lines.push(row('SUGGESTIONS', 'Tip'));
    (result.suggestions ?? []).forEach((s) => lines.push(row(s.category, s.tip)));
    lines.push('');

    // Top roles
    if (result.top_roles && result.top_roles.length > 0) {
        lines.push(row('BEST-FIT ROLES'));
        result.top_roles.forEach((r) => lines.push(row(r)));
        lines.push('');
    }

    // Learning roadmap
    if (result.learning_roadmap && result.learning_roadmap.length > 0) {
        lines.push(row('LEARNING ROADMAP'));
        result.learning_roadmap.forEach((step, i) => lines.push(row(`Step ${i + 1}`, step)));
        lines.push('');
    }

    // Certifications
    if (result.certifications && result.certifications.length > 0) {
        lines.push(row('CERTIFICATIONS'));
        result.certifications.forEach((c) => lines.push(row(c)));
        lines.push('');
    }

    // Interview questions
    const iq = result.interview_questions;
    if (iq) {
        lines.push(row('INTERVIEW QUESTIONS', 'Type'));
        (iq.technical ?? []).forEach((q) => lines.push(row(q, 'Technical')));
        (iq.hr ?? []).forEach((q) => lines.push(row(q, 'HR')));
        (iq.project ?? []).forEach((q) => lines.push(row(q, 'Project')));
        (iq.scenario ?? []).forEach((q) => lines.push(row(q, 'Scenario')));
        lines.push('');
    }

    // Roast
    if (result.roast_feedback && result.roast_feedback.length > 0) {
        lines.push(row('ROAST FEEDBACK'));
        result.roast_feedback.forEach((r) => lines.push(row(r)));
        lines.push('');
    }

    // Rewritten bullets
    if (result.rewritten_bullets && result.rewritten_bullets.length > 0) {
        lines.push(row('REWRITTEN BULLETS'));
        result.rewritten_bullets.forEach((b) => lines.push(row(b)));
    }

    const csv = lines.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ResumeIQ_${meta.fileName.replace(/\.[^.]+$/, '')}_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}