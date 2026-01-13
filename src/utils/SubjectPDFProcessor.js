/**
 * Generic PDF Processor for Subject Papers
 * Template that can be used for any subject (Economics, Biology, etc.)
 */

class SubjectPDFProcessor {
    constructor(subjectCode, subjectName) {
        this.subjectCode = subjectCode;
        this.subjectName = subjectName;
        
        // Papers collection - to be populated
        this.papers = {};
        
        // Marking schemes - to be populated
        this.realMarkingSchemes = {};
    }

    // Initialize papers from provided data
    initializePapers(papersData, markingSchemesData) {
        if (papersData) {
            this.papers = { ...this.papers, ...papersData };
        }
        if (markingSchemesData) {
            this.realMarkingSchemes = { ...this.realMarkingSchemes, ...markingSchemesData };
        }
    }

    getAvailablePapers(paperNumber = 1) {
        // Filter papers by paper number (1 or 2)
        const filteredPapers = Object.keys(this.papers)
            .filter(paperId => {
                const paper = this.papers[paperId];
                return paper.paperNumber === paperNumber;
            })
            .map(paperId => {
                const paper = this.papers[paperId];
                return {
                    id: paperId,
                    ...paper,
                    description: `Complete ${this.subjectName} ${paper.code} Paper ${paper.paperNumber} ${paper.title} with Marking Scheme`,
                    exists: true
                };
            })
            .sort((a, b) => {
                if (a.year !== b.year) return b.year - a.year;
                if (a.session !== b.session) return a.session === 'Summer' ? -1 : 1;
                return a.id.localeCompare(b.id);
            });
        
        return filteredPapers;
    }

    async loadPaperData(paperId) {
        const paper = this.papers[paperId];
        if (!paper) throw new Error(`Paper ${paperId} not found`);

        const realAnswers = this.realMarkingSchemes[paperId];
        if (!realAnswers) {
            throw new Error(`Marking scheme for ${paperId} not found`);
        }
        return this.createPaperData(paperId, paper, realAnswers);
    }

    createPaperData(paperId, paper, answers) {
        const markingScheme = {};
        
        // Default to 40 questions for MCQ papers (Paper 1)
        const totalQuestions = paper.totalQuestions || 40;
        
        for (let i = 1; i <= totalQuestions; i++) {
            const topicInfo = this.getQuestionTopic(i);
            const correctAnswer = answers[i];
            
            if (!correctAnswer) {
                console.warn(`No answer found for question ${i} in paper ${paperId}`);
                continue;
            }
            
            markingScheme[i] = {
                correct: correctAnswer,
                explanation: this.generateExplanation(i, correctAnswer, topicInfo),
                topic: topicInfo.topic,
                subtopic: topicInfo.subtopic
            };
        }

        return {
            paperId,
            ...paper,
            markingScheme,
            totalQuestions
        };
    }

    getQuestionTopic(questionNumber) {
        // Generic topic mapping - can be overridden by specific subjects
        return { 
            topic: "General", 
            subtopic: "Mixed Topics" 
        };
    }

    generateExplanation(questionNumber, correctAnswer, topicInfo) {
        return {
            explanation: '',
            details: '',
            keyConcepts: [],
            studyTip: '',
            solutionMethod: '',
            topic: topicInfo.topic,
            subtopic: topicInfo.subtopic
        };
    }

    processAnswers(userAnswers, markingScheme) {
        const totalQuestions = Object.keys(markingScheme).length;
        const results = {
            correct: 0,
            incorrect: 0,
            unanswered: 0,
            total: totalQuestions,
            details: {}
        };

        for (let i = 1; i <= totalQuestions; i++) {
            const userAnswer = userAnswers[i];
            const correctAnswer = markingScheme[i]?.correct;
            
            if (!correctAnswer) {
                console.warn(`No correct answer found for question ${i}`);
                continue;
            }
            
            if (!userAnswer || userAnswer.trim() === '') {
                results.unanswered++;
                results.details[i] = {
                    status: 'unanswered',
                    userAnswer: '',
                    correctAnswer,
                    explanation: markingScheme[i]?.explanation || {}
                };
            } else if (userAnswer.toUpperCase() === correctAnswer.toUpperCase()) {
                results.correct++;
                results.details[i] = {
                    status: 'correct',
                    userAnswer: userAnswer.toUpperCase(),
                    correctAnswer,
                    explanation: markingScheme[i]?.explanation || {}
                };
            } else {
                results.incorrect++;
                results.details[i] = {
                    status: 'incorrect',
                    userAnswer: userAnswer.toUpperCase(),
                    correctAnswer,
                    explanation: markingScheme[i]?.explanation || {}
                };
            }
        }

        results.percentage = Math.round((results.correct / results.total) * 100);
        return results;
    }
}

export default SubjectPDFProcessor;

