import { supabase } from './supabase';

/**
 * Save student attempt to Supabase database
 * @param {Object} attemptData - The attempt data to save
 * @returns {Promise} - Result of the save operation
 */
export const saveAttempt = async (attemptData) => {
  try {
    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error('Error getting user:', userError);
      return { success: false, error: 'User not authenticated' };
    }

    // Prepare the data for insertion
    const dataToInsert = {
      user_id: user.id,
      subject_code: attemptData.subjectCode,
      subject_name: attemptData.subjectName,
      paper_id: attemptData.paperId,
      paper_title: attemptData.paperTitle,
      paper_type: attemptData.paperType || 'MCQ',
      paper_number: attemptData.paperNumber || 1,
      
      // Results Data
      total_questions: attemptData.totalQuestions,
      correct_answers: attemptData.correctAnswers,
      incorrect_answers: attemptData.incorrectAnswers,
      unanswered: attemptData.unanswered,
      percentage: attemptData.percentage,
      score_details: attemptData.scoreDetails,
      
      // Timing
      time_taken: attemptData.timeTaken || 0,
      started_at: attemptData.startedAt || new Date().toISOString(),
      submitted_at: new Date().toISOString(),
      
      // User Answers
      user_answers: attemptData.userAnswers,
      
      // Metadata
      mode: attemptData.mode || 'practice'
    };

    // Insert into database
    console.log('📤 Attempting to save to database:', {
      table: 'student_attempts',
      user_id: user.id,
      paper_id: dataToInsert.paper_id,
      subject_code: dataToInsert.subject_code
    });

    const { data, error } = await supabase
      .from('student_attempts')
      .insert([dataToInsert])
      .select();

    if (error) {
      console.error('❌ Database Error saving attempt:', error);
      console.error('Error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return { success: false, error: error.message, errorDetails: error };
    }

    console.log('✅ Attempt saved successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Exception saving attempt:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Save MCQ paper attempt
 * @param {Object} params - Attempt parameters
 * @returns {Promise} - Result of the save operation
 */
export const saveMCQAttempt = async ({
  subjectCode,
  subjectName,
  paperId,
  paperTitle,
  paperNumber,
  results,
  userAnswers,
  timeTaken,
  startedAt
}) => {
  return await saveAttempt({
    subjectCode,
    subjectName,
    paperId,
    paperTitle,
    paperType: 'MCQ',
    paperNumber: paperNumber || 1,
    totalQuestions: results.total,
    correctAnswers: results.correct,
    incorrectAnswers: results.incorrect,
    unanswered: results.unanswered,
    percentage: results.percentage,
    scoreDetails: results.details,
    userAnswers,
    timeTaken,
    startedAt,
    mode: 'practice'
  });
};

/**
 * Save English reading attempt
 * @param {Object} params - Attempt parameters
 * @returns {Promise} - Result of the save operation
 */
export const saveEnglishAttempt = async ({
  subjectCode,
  subjectName,
  paperId,
  paperTitle,
  results,
  userAnswers,
  timeTaken,
  startedAt
}) => {
  // For English, results.details contains the scoreDetails from markAnswers
  // Structure: { questionResults: [...], totalMarks: X, awardedMarks: Y, percentage: Z }
  const scoreDetails = results.details || {};
  
  // Extract statistics from the English marking structure
  const questionResults = scoreDetails.questionResults || [];
  const totalQuestions = questionResults.length;
  
  // Count correct/incorrect based on isCorrect flag and score
  let correctAnswers = 0;
  let incorrectAnswers = 0;
  let unanswered = 0;
  
  questionResults.forEach(qResult => {
    if (qResult.isCorrect && qResult.score > 0) {
      correctAnswers++;
    } else if (qResult.score === 0 && (!qResult.userAnswer || qResult.userAnswer.trim().length === 0)) {
      unanswered++;
    } else {
      incorrectAnswers++;
    }
  });
  
  // Use percentage from scoreDetails if available, otherwise calculate
  const percentage = scoreDetails.percentage || (scoreDetails.totalMarks > 0 
    ? Math.round((scoreDetails.awardedMarks / scoreDetails.totalMarks) * 100) 
    : (totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0));

  console.log('📊 Saving English attempt:', {
    totalQuestions,
    correctAnswers,
    incorrectAnswers,
    unanswered,
    percentage,
    totalMarks: scoreDetails.totalMarks,
    awardedMarks: scoreDetails.awardedMarks
  });

  return await saveAttempt({
    subjectCode,
    subjectName,
    paperId,
    paperTitle,
    paperType: 'English Reading',
    paperNumber: 1,
    totalQuestions,
    correctAnswers,
    incorrectAnswers,
    unanswered,
    percentage,
    scoreDetails: scoreDetails, // Save the full scoreDetails structure
    userAnswers,
    timeTaken,
    startedAt,
    mode: 'practice'
  });
};

