'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Button } from '../ui/button';
import { cn, shuffle } from '@/lib/utils';
import { useAccount } from 'wagmi';

type QuizQuestion = {
  id: string;
  prompt: string;
  options: {
    id: string;
    text: string;
    order: number;
  }[];
};

type QuizResult = {
  score: number;
  passed: boolean;
  correctCount: number;
  totalQuestions: number;
  firstCompletion: boolean;
};

type Props = {
  moduleId: string;
  questions: QuizQuestion[];
  rewardAmount: number;
  initialProgress: {
    isCompleted: boolean;
    bestScore: number;
    rewardClaimed: boolean;
  } | null;
  hasQuestions: boolean;
};

const QuizForm = ({
  moduleId,
  questions,
  rewardAmount,
  initialProgress,
  hasQuestions,
}: Props) => {
  const [started, setStarted] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [error, setError] = useState<string>('');

  const { isConnected, address } = useAccount();

  const [isCompleted, setIsCompleted] = useState<boolean>(
    initialProgress?.isCompleted ?? false,
  );
  const [rewardClaimed, setRewardClaimed] = useState<boolean>(
    initialProgress?.rewardClaimed ?? false,
  );
  const [showRewardButton, setShowRewardButton] = useState<boolean>(
    (initialProgress?.isCompleted &&
      !Boolean(initialProgress?.rewardClaimed)) ??
      false,
  );
  console.log(initialProgress);
  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmit = async () => {
    setError('');
    setResult(null);

    if (Object.keys(answers).length !== questions.length) {
      setError('Please answer every question before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/modules/${moduleId}/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: Object.entries(answers).map(([questionId, optionId]) => ({
            questionId,
            optionId,
          })),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? 'Unable to submit quiz.');
        return;
      }

      setResult(data);

      if (data.passed) {
        setIsCompleted(true);
      }

      if (data.firstCompletion) {
        setShowRewardButton(true);
      }
    } catch (err) {
      setError('Something went wrong while submitting the quiz.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClaimReward = async () => {
    setError('');

    try {
      setIsSubmitting(true);
      const res = await fetch(`/api/modules/${moduleId}/reward`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wallet: address,
        }),
      });
      const { success, txHash, rewardAmount } = await res.json();

      if (success) {
        setShowRewardButton(false);
        setRewardClaimed(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const shuffledQuestions = useMemo(() => {
    return questions.map((q) => ({
      ...q,
      options: shuffle(q.options),
    }));
  }, [questions]);

  if (!hasQuestions) {
    return (
      <section className='space-y-8 mt-3'>
        <h2 className='text-4xl font-semibold'>Whoops!</h2>
        <p className='text-md text-muted-foreground'>
          It would appear that quiz questions haven&apos;t been created for this
          module yet. Sorry about that. Please check back later!
        </p>
      </section>
    );
  }

  return (
    <section className='space-y-8 mt-3'>
      {isCompleted ? (
        <>
          <div>
            <h2 className='text-4xl font-semibold'>Module Completed</h2>
            <p className='text-md text-muted-foreground'>
              You have successfully passed this module!
            </p>
          </div>
          {!rewardClaimed && showRewardButton ? (
            <Button onClick={handleClaimReward}>
              Claim {rewardAmount} Token{rewardAmount === 1 ? '' : 's'}
            </Button>
          ) : null}

          {!rewardClaimed &&
          !showRewardButton &&
          initialProgress?.isCompleted ? (
            <p className='text-sm text-muted-foreground'>
              Reward available to claim.
            </p>
          ) : null}

          {rewardClaimed ? (
            <p className='text-sm text-muted-foreground'>
              Reward already claimed.
            </p>
          ) : null}
        </>
      ) : (
        <>
          <div>
            <h2 className='text-4xl font-semibold'>Quiz</h2>
            <p className='text-md text-muted-foreground'>
              See what you&apos;ve learned and test your knowledge. Successfully
              pass the quiz to earn rewards.
            </p>
          </div>
          {started ? (
            <>
              <div className='space-y-8'>
                {shuffledQuestions.map((question, index) => (
                  <div key={question.id} className='space-y-4'>
                    <h3 className='text-lg font-medium'>
                      {index + 1}. {question.prompt}
                    </h3>

                    <div>
                      {question.options.map((option) => {
                        const selected = answers[question.id] === option.id;

                        return (
                          <label
                            key={option.id}
                            htmlFor={`${question.id}-${option.id}`}
                            className={cn(
                              'flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors',
                              selected && 'border-primary bg-accent',
                            )}
                          >
                            <input
                              id={`${question.id}-${option.id}`}
                              type='radio'
                              name={question.id}
                              value={option.id}
                              checked={selected}
                              onChange={() =>
                                handleSelect(question.id, option.id)
                              }
                              className='h-4 w-4 accent-primary'
                            />
                            <span className='font-normal'>{option.text}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {error ? (
                <p className='text-sm text-destructive'>{error}</p>
              ) : null}

              {result ? (
                <div className='rounded-lg border p-4'>
                  <p className='font-medium'>
                    Score: {result.score}% ({result.correctCount}/
                    {result.totalQuestions})
                  </p>
                  <p className='text-sm text-muted-foreground'>
                    {result.passed
                      ? 'Nice work — you passed this quiz.'
                      : 'Not quite yet — review the lesson and try again.'}
                  </p>
                </div>
              ) : null}

              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
              </Button>
            </>
          ) : (
            <div>
              <Button
                variant='outline'
                onClick={() => {
                  setStarted(true);
                }}
              >
                Start Quiz
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default QuizForm;
