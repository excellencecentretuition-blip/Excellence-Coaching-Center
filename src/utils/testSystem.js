import { supabase } from './supabase';
import TopicalPaperProcessor from './TopicalPaperProcessor';

const topicalProcessor = new TopicalPaperProcessor();

/**
 * Test System Utility Functions
 */

/**
 * Create a new test
 */
export const createTest = async (testData) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('tests')
      .insert([{
        title: testData.title,
        description: testData.description,
        subject_code: testData.subjectCode,
        subject_name: testData.subjectName,
        created_by: user.id,
        time_limit_minutes: testData.timeLimitMinutes || null,
        total_marks: testData.totalMarks,
        is_published: testData.isPublished || false,
        start_date: testData.startDate || null,
        end_date: testData.endDate || null,
      }])
      .select()
      .single();

    if (error) throw error;

    // Insert questions
    if (testData.questions && testData.questions.length > 0) {
      const questions = testData.questions.map((q, index) => ({
        test_id: data.id,
        question_number: index + 1,
        question_type: q.type, // 'mcq' or 'theory'
        question_text: q.text,
        question_image: q.image || null,
        marks: q.marks,
        options: q.type === 'mcq' ? q.options : null,
        correct_answer: q.type === 'mcq' ? q.correctAnswer : null,
        explanation: q.explanation || null,
        model_answer: q.type === 'theory' ? q.modelAnswer : null,
        marking_points: q.type === 'theory' ? q.markingPoints : null,
        answer_rows: q.type === 'theory' ? (q.answerRows || 6) : null,
      }));

      const { error: questionsError } = await supabase
        .from('test_questions')
        .insert(questions);

      if (questionsError) throw questionsError;
    }

    // Assign to students/classes
    if (testData.assignments && testData.assignments.length > 0) {
      const assignments = testData.assignments.map(assignment => ({
        test_id: data.id,
        assigned_to_type: assignment.type, // 'student' or 'class'
        assigned_to_id: assignment.id,
        assigned_by: user.id,
      }));

      const { error: assignmentsError } = await supabase
        .from('test_assignments')
        .insert(assignments);

      if (assignmentsError) throw assignmentsError;
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error creating test:', error);
    // Log specific details from the Supabase error object for better debugging
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message };
  }
};

/**
 * Get tests for a teacher (tests they created)
 */
export const getTeacherTests = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('created_by', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('Error fetching teacher tests:', error);
    // Log specific details from the Supabase error object for better debugging
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    // Log the full error object to see everything
    console.error('Full Error Object:', JSON.stringify(error, null, 2));
    return { success: false, error: error.message, data: [] };
  }
};

/**
 * Get available tests for a student
 */
export const getStudentTests = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Get all published tests
    const { data: allTests, error: testsError } = await supabase
      .from('tests')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (testsError) throw testsError;

    // Get assignments for these tests
    if (!allTests || allTests.length === 0) {
      return { success: true, data: [] };
    }

    const testIds = allTests.map(t => t.id);
    const { data: assignments, error: assignmentsError } = await supabase
      .from('test_assignments')
      .select('*')
      .in('test_id', testIds);

    if (assignmentsError) throw assignmentsError;

    // Get student's class memberships
    const { data: classStudents } = await supabase
      .from('class_students')
      .select('class_id')
      .eq('student_id', user.id);

    const studentClassIds = classStudents?.map(cs => cs.class_id) || [];

    // Filter tests that are assigned to this student
    const availableTests = allTests.filter(test => {
      const testAssignments = assignments?.filter(a => a.test_id === test.id) || [];
      return testAssignments.some(assignment => {
        if (assignment.assigned_to_type === 'student') {
          return assignment.assigned_to_id === user.id;
        } else if (assignment.assigned_to_type === 'class') {
          return studentClassIds.includes(assignment.assigned_to_id);
        }
        return false;
      });
    });

    // Check date availability
    const now = new Date();
    const filteredTests = availableTests.filter(test => {
      if (test.start_date && new Date(test.start_date) > now) return false;
      if (test.end_date && new Date(test.end_date) < now) return false;
      return true;
    });

    return { success: true, data: filteredTests };
  } catch (error) {
    console.error('Error fetching student tests:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message, data: [] };
  }
};

/**
 * Get test details with questions
 */
export const getTestDetails = async (testId) => {
  try {
    const { data: test, error: testError } = await supabase
      .from('tests')
      .select('*')
      .eq('id', testId)
      .single();

    if (testError) throw testError;

    const { data: questions, error: questionsError } = await supabase
      .from('test_questions')
      .select('*')
      .eq('test_id', testId)
      .order('question_number', { ascending: true });

    if (questionsError) throw questionsError;

    return {
      success: true,
      data: {
        ...test,
        questions: questions.map(q => ({
          number: q.question_number,
          type: q.question_type,
          text: q.question_text,
          image: q.question_image,
          marks: q.marks,
          options: q.options,
          correctAnswer: q.correct_answer,
          explanation: q.explanation,
          modelAnswer: q.model_answer,
          markingPoints: q.marking_points,
          answerRows: q.answer_rows,
        })),
      },
    };
  } catch (error) {
    console.error('Error fetching test details:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message };
  }
};

/**
 * Submit test attempt
 */
export const submitTestAttempt = async (testId, userAnswers, timeTaken) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Get test details
    const testDetails = await getTestDetails(testId);
    if (!testDetails.success) throw new Error(testDetails.error);

    const test = testDetails.data;

    // Auto-grade the test
    const autoGradedResults = gradeTest(userAnswers, test);

    // Save attempt
    const { data, error } = await supabase
      .from('test_attempts')
      .insert([{
        test_id: testId,
        student_id: user.id,
        submitted_at: new Date().toISOString(),
        time_taken_seconds: timeTaken,
        user_answers: userAnswers,
        auto_graded_results: autoGradedResults,
        is_approved: false,
      }])
      .select()
      .single();

    if (error) throw error;

    // Save individual question grades
    const questionGrades = Object.entries(autoGradedResults.details).map(([qNum, detail]) => ({
      attempt_id: data.id,
      question_number: parseInt(qNum),
      auto_grade: detail.marks || 0,
    }));

    if (questionGrades.length > 0) {
      await supabase
        .from('test_question_grades')
        .insert(questionGrades);
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error submitting test attempt:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message };
  }
};

/**
 * Auto-grade a test
 */
const gradeTest = (userAnswers, test) => {
  const results = {
    totalMarks: 0,
    obtainedMarks: 0,
    correct: 0,
    incorrect: 0,
    unanswered: 0,
    details: {},
  };

  test.questions.forEach((question) => {
    const qNum = question.number;
    const userAnswer = userAnswers[qNum];
    results.totalMarks += question.marks;

    if (question.type === 'mcq') {
      // MCQ grading
      if (!userAnswer) {
        results.unanswered++;
        results.details[qNum] = {
          status: 'unanswered',
          marks: 0,
          userAnswer: '',
          correctAnswer: question.correctAnswer,
        };
      } else if (userAnswer.toUpperCase() === question.correctAnswer?.toUpperCase()) {
        results.correct++;
        results.obtainedMarks += question.marks;
        results.details[qNum] = {
          status: 'correct',
          marks: question.marks,
          userAnswer,
          correctAnswer: question.correctAnswer,
        };
      } else {
        results.incorrect++;
        results.details[qNum] = {
          status: 'incorrect',
          marks: 0,
          userAnswer,
          correctAnswer: question.correctAnswer,
        };
      }
    } else if (question.type === 'theory') {
      // Theory questions - basic auto-grading based on length and keywords
      // Teacher can override later
      let autoMarks = 0;
      if (userAnswer && userAnswer.trim().length > 0) {
        // Simple heuristic: give partial marks based on answer length
        // This is a placeholder - teacher will review and adjust
        const answerLength = userAnswer.trim().length;
        const expectedLength = question.modelAnswer?.length || 200;
        const lengthRatio = Math.min(answerLength / expectedLength, 1);
        autoMarks = Math.round(question.marks * lengthRatio * 0.5); // Max 50% from auto-grade
      }

      results.obtainedMarks += autoMarks;
      if (!userAnswer || userAnswer.trim().length === 0) {
        results.unanswered++;
      }
      results.details[qNum] = {
        status: 'theory',
        marks: autoMarks,
        userAnswer: userAnswer || '',
        modelAnswer: question.modelAnswer,
        markingPoints: question.markingPoints,
        maxMarks: question.marks,
      };
    }
  });

  results.percentage = results.totalMarks > 0
    ? Math.round((results.obtainedMarks / results.totalMarks) * 100)
    : 0;

  return results;
};

/**
 * Get test attempts for teacher review
 */
export const getTestAttemptsForReview = async (testId) => {
  try {
    // First get attempts
    const { data: attempts, error: attemptsError } = await supabase
      .from('test_attempts')
      .select('*')
      .eq('test_id', testId)
      .order('submitted_at', { ascending: false });

    if (attemptsError) throw attemptsError;

    // Then get student profiles for each attempt
    if (attempts && attempts.length > 0) {
      const studentIds = [...new Set(attempts.map(a => a.student_id))];
      const { data: profiles } = await supabase
        .from('user_profiles')
        .select('id, full_name, email')
        .in('id', studentIds);

      // Map profiles to attempts
      const attemptsWithStudents = attempts.map(attempt => ({
        ...attempt,
        student: profiles?.find(p => p.id === attempt.student_id) || {
          id: attempt.student_id,
          email: 'Unknown',
          full_name: 'Unknown Student'
        }
      }));

      return { success: true, data: attemptsWithStudents };
    }

    return { success: true, data: [] };
  } catch (error) {
    console.error('Error fetching test attempts:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message, data: [] };
  }
};

/**
 * Update question grade (teacher modification)
 */
export const updateQuestionGrade = async (attemptId, questionNumber, marks, feedback) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('test_question_grades')
      .upsert({
        attempt_id: attemptId,
        question_number: questionNumber,
        teacher_grade: marks,
        teacher_feedback: feedback || null,
        graded_by: user.id,
        graded_at: new Date().toISOString(),
      }, {
        onConflict: 'attempt_id,question_number',
      })
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('Error updating question grade:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message };
  }
};

/**
 * Approve test attempt
 */
export const approveTestAttempt = async (attemptId, teacherFeedback) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Get all question grades (including teacher modifications)
    const { data: questionGrades } = await supabase
      .from('test_question_grades')
      .select('*')
      .eq('attempt_id', attemptId);

    // Calculate final marks
    const finalMarks = questionGrades?.reduce((sum, qg) => {
      return sum + (qg.teacher_grade !== null ? qg.teacher_grade : qg.auto_grade);
    }, 0) || 0;

    // Get attempt to calculate percentage
    const { data: attempt } = await supabase
      .from('test_attempts')
      .select('*, test:tests(total_marks)')
      .eq('id', attemptId)
      .single();

    const totalMarks = attempt?.test?.total_marks || 1;
    const percentage = Math.round((finalMarks / totalMarks) * 100);

    // Update attempt with final results
    const { data, error } = await supabase
      .from('test_attempts')
      .update({
        is_approved: true,
        approved_by: user.id,
        approved_at: new Date().toISOString(),
        teacher_feedback: teacherFeedback || null,
        teacher_modified_results: {
          totalMarks,
          obtainedMarks: finalMarks,
          percentage,
          questionGrades: questionGrades?.map(qg => ({
            questionNumber: qg.question_number,
            marks: qg.teacher_grade !== null ? qg.teacher_grade : qg.auto_grade,
            teacherFeedback: qg.teacher_feedback,
          })),
        },
      })
      .eq('id', attemptId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('Error approving test attempt:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message };
  }
};

/**
 * Check if student has already submitted an attempt for a test
 */
export const hasStudentAttemptedTest = async (testId) => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('test_attempts')
      .select('id, submitted_at')
      .eq('test_id', testId)
      .eq('student_id', user.id)
      .not('submitted_at', 'is', null)
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
      throw error;
    }

    return { success: true, hasAttempt: !!data };
  } catch (error) {
    console.error('Error checking test attempt:', error);
    return { success: false, error: error.message, hasAttempt: false };
  }
};

/**
 * Get student's test attempts
 */
export const getStudentTestAttempts = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Get attempts
    const { data: attempts, error: attemptsError } = await supabase
      .from('test_attempts')
      .select('*')
      .eq('student_id', user.id)
      .order('submitted_at', { ascending: false });

    if (attemptsError) throw attemptsError;

    // Get test details for each attempt
    if (attempts && attempts.length > 0) {
      const testIds = [...new Set(attempts.map(a => a.test_id))];
      const { data: tests } = await supabase
        .from('tests')
        .select('id, title, subject_code, subject_name, total_marks')
        .in('id', testIds);

      // Map test details to attempts
      const attemptsWithTests = attempts.map(attempt => ({
        ...attempt,
        test: tests?.find(t => t.id === attempt.test_id) || {
          id: attempt.test_id,
          title: 'Unknown Test',
          subject_code: 'N/A',
          subject_name: 'N/A',
          total_marks: 0
        }
      }));

      return { success: true, data: attemptsWithTests };
    }

    return { success: true, data: [] };
  } catch (error) {
    console.error('Error fetching student test attempts:', error);
    console.error('Supabase Error Details:', { 
      code: error.code, 
      message: error.message, 
      details: error.details,
      hint: error.hint
    });
    return { success: false, error: error.message, data: [] };
  }
};

