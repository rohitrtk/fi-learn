import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

type RouteContext = {
  params: Promise<{
    moduleId: string;
  }>;
};

export async function POST(req: Request, { params }: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { moduleId } = await params;
  const body = await req.json();

  const submittedAnswers = Array.isArray(body.answers) ? body.answers : [];

  if (submittedAnswers.length === 0) {
    return NextResponse.json(
      { error: 'No answers submitted.' },
      { status: 400 },
    );
  }

  const moduleData = await prisma.module.findUnique({
    where: { id: moduleId },
    include: {
      questions: {
        orderBy: { order: 'asc' },
        include: {
          options: true,
        },
      },
    },
  });

  if (!moduleData) {
    return NextResponse.json({ error: 'Module not found.' }, { status: 404 });
  }

  const submittedMap = new Map<string, string>(
    submittedAnswers.map((answer: { questionId: string; optionId: string }) => [
      answer.questionId,
      answer.optionId,
    ]),
  );

  const gradedAnswers = moduleData.questions.map((question) => {
    const selectedOptionId = submittedMap.get(question.id);
    const selectedOption = question.options.find(
      (option) => option.id === selectedOptionId,
    );
    const correctOption = question.options.find((option) => option.isCorrect);

    const isCorrect = Boolean(
      selectedOption && correctOption && selectedOption.id === correctOption.id,
    );

    return {
      questionId: question.id,
      optionId: selectedOption?.id ?? '',
      isCorrect,
    };
  });

  if (gradedAnswers.some((answer) => !answer.optionId)) {
    return NextResponse.json(
      { error: 'Every question must be answered.' },
      { status: 400 },
    );
  }

  const correctCount = gradedAnswers.filter(
    (answer) => answer.isCorrect,
  ).length;
  const totalQuestions = moduleData.questions.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const passed = score >= moduleData.passingScore;
  let firstCompletion = false;

  await prisma.$transaction(async (tx) => {
    await tx.quizAttempt.create({
      data: {
        userId: session.user!.id,
        moduleId: moduleData.id,
        score,
        passed,
        answers: {
          create: gradedAnswers.map((answer) => ({
            questionId: answer.questionId,
            optionId: answer.optionId,
            isCorrect: answer.isCorrect,
          })),
        },
      },
    });

    const existingProgress = await tx.moduleProgress.findUnique({
      where: {
        userId_moduleId: {
          userId: session.user!.id,
          moduleId: moduleData.id,
        },
      },
    });

    firstCompletion = !existingProgress?.isCompleted && passed;

    await tx.moduleProgress.upsert({
      where: {
        userId_moduleId: {
          userId: session.user!.id,
          moduleId: moduleData.id,
        },
      },
      update: {
        bestScore: Math.max(existingProgress?.bestScore ?? 0, score),
        attemptsCount: { increment: 1 },
        lastAttemptAt: new Date(),
        isCompleted: existingProgress?.isCompleted ? true : passed,
        completedAt:
          existingProgress?.completedAt ?? (passed ? new Date() : null),
      },
      create: {
        userId: session.user!.id,
        moduleId: moduleData.id,
        isCompleted: passed,
        completedAt: passed ? new Date() : null,
        bestScore: score,
        attemptsCount: 1,
        lastAttemptAt: new Date(),
      },
    });
  });

  return NextResponse.json({
    score,
    passed,
    correctCount,
    totalQuestions,
    firstCompletion,
  });
}
