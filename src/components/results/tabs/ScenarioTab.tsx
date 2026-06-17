import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';

interface ScenarioTabProps {
    data: AnalysisResult;
}

export function ScenarioTab({ data }: ScenarioTabProps) {
    const questions = data.interview_questions?.scenario ?? [];

    if (questions.length === 0) {
        return (
            <Card>
                <p className="text-[13px] text-[var(--text3)]">No scenario questions generated.</p>
            </Card>
        );
    }

    return (
        <Card>
            <SectionTitle dotColor="var(--accent2)">Scenario-Based Questions</SectionTitle>
            <p className="text-[12px] text-[var(--text3)] mb-4">
                Situational questions to test your problem-solving and decision-making.
            </p>
            {questions.map((q, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="border border-[var(--border)] rounded-[10px] px-4 py-[13px] mb-2 text-[13px] text-[var(--text2)] leading-[1.7] flex gap-[10px] transition-all hover:border-[var(--border2)] hover:bg-[var(--bg)]"
                >
                    <span className="text-[9px] font-bold px-[7px] py-[2px] rounded-lg tracking-[0.05em] flex-shrink-0 h-4 mt-[1px] flex items-center bg-purple-100 text-purple-700">
                        SCENARIO
                    </span>
                    {q}
                </motion.div>
            ))}
        </Card>
    );
}