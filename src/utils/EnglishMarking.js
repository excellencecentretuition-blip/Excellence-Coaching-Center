// Simplified English 1123 marking system
// In full version, this would use intelligent-semantic-matcher.js and cambridge-examiner-marking.js

class EnglishMarking {
  // Simplified marking function
  markAnswers(questions, userAnswers) {
    const questionResults = [];
    let totalMarks = 0;
    let awardedMarks = 0;

    questions.forEach((question, index) => {
      const userAnswer = (userAnswers[question.partLabel] || '').trim();
      const correctAnswer = question.answer || '';
      const acceptableAnswers = question.acceptableAnswers || [];
      const marks = question.marks || 1;
      
      totalMarks += marks;
      
      let isCorrect = false;
      let score = 0;
      let feedback = '';

      if (userAnswer.length === 0) {
        feedback = 'No answer provided';
      } else {
        // Check against correct answer
        if (this.simpleMatch(userAnswer, correctAnswer)) {
          isCorrect = true;
          score = marks;
          feedback = 'Correct answer! Well done.';
        } else {
          // Check against acceptable answers
          const matchedAcceptable = acceptableAnswers.find(acc => 
            this.simpleMatch(userAnswer, acc)
          );
          
          if (matchedAcceptable) {
            isCorrect = true;
            score = marks;
            feedback = 'Correct answer! Well done.';
          } else {
            // Partial credit for keyword matches
            const keywords = this.extractKeywords(correctAnswer);
            const matchedKeywords = keywords.filter(keyword => 
              userAnswer.toLowerCase().includes(keyword.toLowerCase())
            );
            
            if (matchedKeywords.length > 0 && marks > 1) {
              score = Math.ceil(marks / 2); // Partial credit
              feedback = `Partial credit: You identified some key points.`;
            } else {
              feedback = 'Incorrect. Review the passage and try again.';
            }
          }
        }
      }

      awardedMarks += score;

      questionResults.push({
        question,
        userAnswer,
        correctAnswer,
        isCorrect: score === marks,
        score,
        feedback,
        markingCriteria: question.markingCriteria,
        explanation: question.explanation
      });
    });

    return {
      questionResults,
      totalMarks,
      awardedMarks,
      percentage: totalMarks > 0 ? Math.round((awardedMarks / totalMarks) * 100) : 0
    };
  }

  // Simple string matching (simplified - full version uses semantic matching)
  simpleMatch(userAnswer, correctAnswer) {
    const user = userAnswer.toLowerCase().trim();
    const correct = correctAnswer.toLowerCase().trim();
    
    // Exact match
    if (user === correct) return true;
    
    // Contains match
    if (correct.includes(user) || user.includes(correct)) {
      // Only if both are substantial (more than 3 characters)
      if (user.length > 3 && correct.length > 3) {
        return true;
      }
    }
    
    // Keyword-based match for longer answers
    if (correct.length > 20 || user.length > 20) {
      const correctKeywords = this.extractKeywords(correct);
      const userKeywords = this.extractKeywords(user);
      
      // Match if 70% of keywords are present
      const matched = correctKeywords.filter(cKeyword =>
        userKeywords.some(uKeyword => 
          uKeyword.includes(cKeyword) || cKeyword.includes(uKeyword)
        )
      );
      
      return matched.length >= correctKeywords.length * 0.7;
    }
    
    return false;
  }

  extractKeywords(text) {
    // Remove common words and extract meaningful keywords
    const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'from', 'is', 'was', 'are', 'were', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those'];
    
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !commonWords.includes(word));
  }
}

export default EnglishMarking;







