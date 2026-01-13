/**
 * Topical Paper Processor
 * Loads and processes topical papers from JSON, TXT, or MD files
 */

class TopicalPaperProcessor {
  constructor() {
    this.cache = new Map();
    this.paperIndex = new Map();
  }

  /**
   * Get available topical papers for a subject
   * @param {string} subjectCode - Subject code (e.g., '5070', '0620')
   * @param {string} paperType - Paper type ('p1', 'p2', 'p4')
   * @returns {Array} List of available topical papers
   */
  getAvailableTopicalPapers(subjectCode, paperType) {
    // This will be populated from JSON files in public/topical/
    // For now, return empty array - papers will be loaded dynamically
    return [];
  }

  /**
   * Load a topical paper from JSON
   * @param {string} paperId - Paper ID (e.g., 'chemistry-5070-topical-p1-bonding' or just 'bonding')
   * @returns {Promise<Object>} Paper data
   */
  async loadTopicalPaper(paperId) {
    const cacheKey = paperId;

    // Check cache first
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      // Determine file path
      const paperMeta = this.paperIndex.get(paperId);
      let filePath;

      if (paperMeta?.filePath) {
        filePath = paperMeta.filePath;
      } else if (paperMeta?.basePath) {
        const candidateName = paperMeta.id || paperMeta.paperId || paperId;
        filePath = `${paperMeta.basePath}${candidateName}.json`;
      } else if (paperId.includes('/')) {
        // Already a full path
        filePath = `/topical/${paperId}.json`;
      } else if (paperId.includes('-')) {
        // Full ID like 'chemistry-5070-topical-p1-bonding'
        // Extract: subject-paperType-topic
        const parts = paperId.split('-');
        if (parts.length >= 4) {
          // Format: chemistry-5070-topical-p1-bonding
          const subject = parts[0]; // chemistry
          const subjectCode = parts[1]; // 5070
          const paperType = parts[3]; // p1
          const topic = parts.slice(4).join('-'); // bonding
          filePath = `/topical/${subject}-${subjectCode}-${paperType}/${topic}.json`;
        } else {
          // Try as direct path
          filePath = `/topical/${paperId}.json`;
        }
      } else {
        // Just topic name (e.g., "bonding") - try common Chemistry paths
        // The system will try alternative paths if this fails
        filePath = `/topical/chemistry-5070-p1/${paperId}.json`;
      }
      
      const response = await fetch(filePath);

      if (!response.ok) {
        // Try alternative path formats
        const altPaths = [
          paperMeta?.filePath,
          paperMeta?.basePath ? `${paperMeta.basePath}${paperMeta.id || paperMeta.paperId || paperId}.json` : null,
          `/topical/${paperId}.json`,
          `/topical/chemistry-5070-p1/${paperId}.json`,
          `/topical/chemistry-0620-p1/${paperId}.json`
        ];
        
        for (const altPath of altPaths) {
          if (!altPath || altPath === filePath) continue;
          const altResponse = await fetch(altPath);
          if (altResponse.ok) {
            const paperData = await altResponse.json();
            if (paperData.questions && Array.isArray(paperData.questions)) {
              this.cache.set(cacheKey, paperData);
              return paperData;
            }
          }
        }
        
        throw new Error(`Failed to load topical paper from ${filePath}: ${response.statusText}`);
      }

      const paperData = await response.json();
      
      // Validate paper structure
      if (!paperData.questions || !Array.isArray(paperData.questions)) {
        throw new Error('Invalid topical paper format: missing questions array');
      }

      // Cache the paper
      this.cache.set(cacheKey, paperData);

      return paperData;
    } catch (error) {
      console.error('Error loading topical paper:', error);
      throw error;
    }
  }

  /**
   * Get all available topical papers for a subject and paper type
   * Scans the public/topical/ directory structure
   * @param {string} subjectCode - Subject code
   * @param {string} paperType - Paper type ('p1', 'p2', 'p4')
   * @returns {Promise<Array>} List of available papers
   */
  async getAvailablePapers(subjectCode, paperType) {
    try {
      // Try to load an index file that lists all available papers
      const subjectCodesToTry = [
        subjectCode,
        ...(subjectCode === '0620' ? ['5070'] : [])
      ];

      const slugMap = {
        '0620': ['chemistry'],
        '5070': ['chemistry'],
        '402': ['english'],
        'SBPX-501': ['physics'],
        '2059': ['pakistan-studies']
      };

      const slugCandidates = new Set([
        ...(slugMap[subjectCode] || []),
        'chemistry'
      ].filter(Boolean));

      const basePathsSet = new Set();
      slugCandidates.forEach((slug) => {
        subjectCodesToTry.forEach((code) => {
          basePathsSet.add(`/topical/${slug}-${code}-${paperType}/`);
        });
      });
      subjectCodesToTry.forEach((code) => {
        basePathsSet.add(`/topical/${code}-${paperType}/`);
        basePathsSet.add(`/topical/${code}/${paperType}/`);
      });
      // Support nested board structure e.g., /topical/sindh-x/english-402-p1/
      const boardSlugs = ['sindh-x'];
      boardSlugs.forEach((board) => {
        // /topical/sindh-x/<slug>-<code>-<paperType>/
        slugCandidates.forEach((slug) => {
          subjectCodesToTry.forEach((code) => {
            basePathsSet.add(`/topical/${board}/${slug}-${code}-${paperType}/`);
            basePathsSet.add(`/topical/${board}/${slug}-${code}/${paperType}/`);
          });
        });
        // /topical/sindh-x/<slug>/<paperType>/ and /topical/sindh-x/<code>/<paperType>/
        slugCandidates.forEach((slug) => {
          basePathsSet.add(`/topical/${board}/${slug}/${paperType}/`);
        });
        subjectCodesToTry.forEach((code) => {
          basePathsSet.add(`/topical/${board}/${code}/${paperType}/`);
        });
      });
      const basePaths = Array.from(basePathsSet);
      const indexFiles = ['topics-overview.json', 'index.json'];

      for (const basePath of basePaths) {
        for (const fileName of indexFiles) {
          const response = await fetch(`${basePath}${fileName}`);
          const contentType = response.headers.get('content-type') || '';
          if (response.ok && contentType.includes('application/json')) {
            try {
              const index = await response.json();
              const papers = index.papers || [];

              papers.forEach((paper) => {
                const key = paper.paperId || paper.id;
                if (key) {
                  this.paperIndex.set(key, {
                    ...paper,
                    basePath
                  });
                }
              });

              return papers;
            } catch (parseError) {
              console.warn(`Failed to parse topical manifest ${basePath}${fileName}:`, parseError);
            }
          }
        }
      }

      // If no index-style file exists, return empty array
      return [];
    } catch (error) {
      console.warn('Could not load topical paper index:', error);
      return [];
    }
  }

  /**
   * Convert topical paper JSON to format compatible with PaperReview component
   * @param {Object} topicalData - Topical paper JSON data
   * @returns {Object} Formatted paper data
   */
  formatTopicalPaperForReview(topicalData) {
    return {
      paperId: topicalData.paperId,
      title: topicalData.title || topicalData.paperId,
      subjectCode: topicalData.subjectCode,
      subjectName: topicalData.subjectName,
      paperType: topicalData.paperType,
      topic: topicalData.topic,
      questionType: topicalData.questionType || 'mcq', // 'mcq' or 'theory'
      totalQuestions: topicalData.totalQuestions || topicalData.questions.length,
      questions: topicalData.questions.map((q, index) => ({
        number: q.questionNumber || index + 1,
        text: q.questionText || q.text || q.question || q.prompt || '',
        rawText: q.questionText || q.text || q.question || '',
        image: q.questionImage || q.image || '',
        options: q.options || q.answers || q.choices || {},
        correctAnswer: q.correctAnswer,
        modelAnswer: q.modelAnswer || '',
        markingPoints: q.markingPoints || [],
        explanation: q.explanation || q.solution || '',
        topic: q.topic || topicalData.topic,
        subtopic: q.subtopic || '',
        difficulty: q.difficulty || 'medium',
        marks: q.marks || q.totalMarks || 1,
        answerRows: q.answerRows || 6
      })),
      markingScheme: this.generateMarkingScheme(topicalData.questions)
    };
  }

  /**
   * Generate marking scheme from topical paper questions
   * @param {Array} questions - Questions array
   * @returns {Object} Marking scheme
   */
  generateMarkingScheme(questions) {
    const markingScheme = {};
    questions.forEach((q) => {
      const questionNum = q.questionNumber || questions.indexOf(q) + 1;
      markingScheme[questionNum] = {
        correctAnswer: q.correctAnswer,
        modelAnswer: q.modelAnswer || '',
        markingPoints: q.markingPoints || [],
        explanation: q.explanation || '',
        marks: q.marks || q.totalMarks || 1
      };
    });
    return markingScheme;
  }

  /**
   * Grade user answers for a topical paper
   * @param {Object} userAnswers - User answers keyed by question number
   * @param {Object} paperData - Formatted paper data including markingScheme
   * @returns {Object} results summary
   */
  gradeTopicalPaper(userAnswers, paperData) {
    const markingScheme = paperData?.markingScheme || {};
    const totalQuestions = paperData?.totalQuestions || Object.keys(markingScheme).length || 0;
    const isTheoryPaper = paperData?.questionType === 'theory' || 
                         (paperData?.questions && paperData.questions.some(q => !q.options || Object.keys(q.options || {}).length === 0));

    const results = {
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      total: totalQuestions,
      details: {},
      isTheoryPaper: isTheoryPaper
    };

    for (let i = 1; i <= totalQuestions; i++) {
      const schemeEntry = markingScheme[i];
      const question = paperData?.questions?.find(q => (q.number || q.questionNumber) === i);

      if (isTheoryPaper) {
        // For theory questions, we don't auto-grade - just show user answer and model answer
        const userAnswerRaw = userAnswers[i] || '';
        
        results.details[i] = {
          status: 'theory',
          userAnswer: userAnswerRaw,
          modelAnswer: question?.modelAnswer || schemeEntry?.modelAnswer || '',
          markingPoints: question?.markingPoints || schemeEntry?.markingPoints || [],
          marks: question?.marks || schemeEntry?.marks || 0,
          explanation: question?.explanation || schemeEntry?.explanation || ''
        };

        if (!userAnswerRaw || userAnswerRaw.trim() === '') {
          results.unanswered++;
        }
      } else {
        // MCQ grading
        if (!schemeEntry || !schemeEntry.correctAnswer) {
          console.warn(`Topical paper missing marking scheme entry for question ${i}`);
          continue;
        }

        const userAnswerRaw = userAnswers[i];
        const correctAnswer = schemeEntry.correctAnswer.toString().trim().toUpperCase();
        const userAnswer = userAnswerRaw ? userAnswerRaw.toString().trim().toUpperCase() : '';

        if (!userAnswer) {
          results.unanswered++;
          results.details[i] = {
            status: 'unanswered',
            userAnswer: '',
            correctAnswer,
            explanation: schemeEntry.explanation || ''
          };
        } else if (userAnswer === correctAnswer) {
          results.correct++;
          results.details[i] = {
            status: 'correct',
            userAnswer,
            correctAnswer,
            explanation: schemeEntry.explanation || ''
          };
        } else {
          results.incorrect++;
          results.details[i] = {
            status: 'incorrect',
            userAnswer,
            correctAnswer,
            explanation: schemeEntry.explanation || ''
          };
        }
      }
    }

    if (!isTheoryPaper) {
      results.percentage = results.total > 0 ? Math.round((results.correct / results.total) * 100) : 0;
    } else {
      // For theory papers, percentage is not applicable
      results.percentage = null;
    }
    return results;
  }
}

export default TopicalPaperProcessor;

