import React, { useMemo, useCallback } from 'react';
import './PaperReview.css';
import TopicalPaperReview from './TopicalPaperReview';
import TheoryQuestionReview from './TheoryQuestionReview';
import PastPaperReview from './PastPaperReview';

function PaperReview({
  paper,
  paperData,
  onBackToPapers,
  onSubmit,
  userAnswers,
  setUserAnswers,
}) {
  const isTopicalPaper = useMemo(
    () => Array.isArray(paperData?.questions) && paperData.questions.length > 0,
    [paperData],
  );

  // Check if this is a theory paper (no options, just text questions)
  const isTheoryPaper = useMemo(() => {
    if (!isTopicalPaper || !paperData?.questions) return false;
    // Theory questions don't have options - they're text-based
    return paperData.questions.some(
      (q) => !q.options || Object.keys(q.options || {}).length === 0
    );
  }, [isTopicalPaper, paperData]);

  const totalQuestions = useMemo(() => {
    if (isTopicalPaper) {
      return paperData?.questions?.length || 0;
    }

    if (paperData?.totalQuestions) {
      return paperData.totalQuestions;
    }

    if (paper?.totalQuestions) {
      return paper.totalQuestions;
    }

    return 40;
  }, [isTopicalPaper, paperData, paper]);

  const handleAnswerSelect = useCallback(
    (questionNum, answer) => {
      setUserAnswers((prev) => ({
        ...prev,
        [questionNum]: answer,
      }));
    },
    [setUserAnswers],
  );

  const handleAnswerChange = useCallback(
    (questionNum, answer) => {
      setUserAnswers((prev) => ({
        ...prev,
        [questionNum]: answer,
      }));
    },
    [setUserAnswers],
  );

  const handleClearAnswers = useCallback(() => {
    setUserAnswers({});
  }, [setUserAnswers]);

  const handleSubmit = useCallback(() => {
    if (!userAnswers || Object.keys(userAnswers).length === 0) {
      window.alert('Please enter at least one answer before submitting.');
      return;
    }
    onSubmit();
  }, [userAnswers, onSubmit]);

  if (isTopicalPaper) {
    if (isTheoryPaper) {
      return (
        <TheoryQuestionReview
          paperData={paperData}
          totalQuestions={totalQuestions}
          userAnswers={userAnswers}
          onAnswerChange={handleAnswerChange}
          onClearAnswers={handleClearAnswers}
          onSubmit={handleSubmit}
          onBackToPapers={onBackToPapers}
        />
      );
    }
    return (
      <TopicalPaperReview
        paperData={paperData}
        totalQuestions={totalQuestions}
        userAnswers={userAnswers}
        onAnswerSelect={handleAnswerSelect}
        onClearAnswers={handleClearAnswers}
        onSubmit={handleSubmit}
        onBackToPapers={onBackToPapers}
      />
    );
  }

  return (
    <PastPaperReview
      paper={paper}
      paperData={paperData}
      totalQuestions={totalQuestions}
      userAnswers={userAnswers}
      onAnswerSelect={handleAnswerSelect}
      onClearAnswers={handleClearAnswers}
      onSubmit={handleSubmit}
      onBackToPapers={onBackToPapers}
    />
  );
}

export default PaperReview;

