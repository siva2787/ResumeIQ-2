import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';
import { IQ_BADGE_CLASSES, IQ_BADGE_LABELS } from '@/constants';

interface InterviewTabProps {
  data: AnalysisResult;
}

function QuestionList({
  questions,
  type,
  delay,
}: {
  questions: string[];
  type: keyof typeof IQ_BADGE_CLASSES;
  delay: number;
}) {
  return (
    <>
      {questions.map((q, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.06 }}
          className="border border-[var(--border)] rounded-[10px] px-4 py-[13px] mb-2 text-[13px] text-[var(--text2)] leading-[1.7] flex gap-[10px] transition-all hover:border-[var(--border2)] hover:bg-[var(--bg)]"
        >
          <span
            className={`text-[9px] font-bold px-[7px] py-[2px] rounded-lg tracking-[0.05em] flex-shrink-0 h-4 mt-[1px] flex items-center ${IQ_BADGE_CLASSES[type]}`}
          >
            {IQ_BADGE_LABELS[type]}
          </span>
          {q}
        </motion.div>
      ))}
    </>
  );
}

export function InterviewTab({ data }: InterviewTabProps) {
  const iq = data.interview_questions;

  if (!iq) {
    return (
      <Card>
        <p className="text-[13px] text-[var(--text3)]">
          No interview questions generated.
        </p>
      </Card>
    );
  }

  const technical = iq.technical?.filter(Boolean) ?? [];
  const roleBased = (iq.role_based ?? iq.roleBased ?? []).filter(Boolean);
  const project = iq.project?.filter(Boolean) ?? [];

  return (
    <div className="flex flex-col gap-4">
      {technical.length > 0 && (
        <Card>
          <SectionTitle dotColor="var(--accent)">Technical Questions</SectionTitle>
          <QuestionList questions={technical} type="technical" delay={0} />
        </Card>
      )}

      {roleBased.length > 0 && (
        <Card>
          <SectionTitle dotColor="var(--accent2)">Role-Based Questions</SectionTitle>
          <QuestionList questions={roleBased} type="hr" delay={0.06} />
        </Card>
      )}

      {project.length > 0 && (
        <Card>
          <SectionTitle dotColor="var(--warn)">Project-Based Questions</SectionTitle>
          <QuestionList questions={project} type="project" delay={0.12} />
        </Card>
      )}

      {technical.length === 0 && roleBased.length === 0 && project.length === 0 && (
        <Card>
          <p className="text-[13px] text-[var(--text3)]">No interview questions generated.</p>
        </Card>
      )}
    </div>
  );
}