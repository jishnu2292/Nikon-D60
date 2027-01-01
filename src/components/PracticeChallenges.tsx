import React from 'react';
import { Check, ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  PRACTICE_CHALLENGES,
  type PracticeChallenge,
} from '../data/nikonD60Data';

interface PracticeChallengesProps {
  completedIds: string[];
  activeChallengeId: string | null;
  onStartChallenge: (challenge: PracticeChallenge) => void;
  onResetProgress: () => void;
}

export const PracticeChallenges: React.FC<PracticeChallengesProps> = ({
  completedIds,
  activeChallengeId,
  onStartChallenge,
  onResetProgress,
}) => {
  return (
    <section id="challenges" className="scroll-mt-20 pt-14 border-t border-line">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-ink-muted mb-1">Hands-on drills using the simulator above</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Practice Challenges
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs text-ink-muted">
          <span className="tabular-nums font-medium text-ink">
            {completedIds.length} / {PRACTICE_CHALLENGES.length} completed
          </span>
          {completedIds.length > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1 hover:text-ink transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear progress</span>
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-line border-t border-b border-line">
        {PRACTICE_CHALLENGES.map((challenge) => {
          const isDone = completedIds.includes(challenge.id);
          const isActive = activeChallengeId === challenge.id;

          return (
            <div
              key={challenge.id}
              className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="min-w-0 max-w-2xl">
                <div className="flex items-center gap-2 text-xs text-ink-muted mb-1">
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    0{challenge.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Starts in {challenge.mode} mode</span>
                  {isDone && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Completed
                      </span>
                    </>
                  )}
                </div>
                <h3 className="text-base font-semibold text-ink">{challenge.title}</h3>
                <p className="text-sm text-ink-muted mt-1 leading-relaxed">{challenge.goal}</p>
                <p className="text-xs text-ink-muted/85 mt-1">Hint: {challenge.hint}</p>
              </div>

              <button
                type="button"
                onClick={() => onStartChallenge(challenge)}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center ${
                  isActive
                    ? 'bg-nikon text-ink'
                    : isDone
                    ? 'border border-line bg-surface text-ink hover:bg-canvas-subtle'
                    : 'bg-ink text-white hover:bg-neutral-800'
                }`}
              >
                <span>{isActive ? 'Currently Active' : isDone ? 'Practice Again' : 'Try Challenge'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
