import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { createTest } from '../utils/testSystem';
import QuestionSelector from './QuestionSelector';
import './TestCreation.css';

function TestCreation({ onBack }) {
  const [testData, setTestData] = useState({
    title: '',
    description: '',
    subjectCode: '',
    subjectName: '',
    timeLimitMinutes: null,
    startDate: null,
    endDate: null,
    isPublished: false,
  });

  const [questions, setQuestions] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [availableStudents, setAvailableStudents] = useState([]);
  const [availableClasses, setAvailableClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showQuestionSelector, setShowQuestionSelector] = useState(false);

  useEffect(() => {
    loadStudentsAndClasses();
  }, []);

  const loadStudentsAndClasses = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Get students assigned to this teacher
      const { data: students } = await supabase
        .from('user_profiles')
        .select('id, full_name, email')
        .eq('role', 'student')
        .order('full_name');

      // Get classes this teacher teaches
      const { data: teacherClasses } = await supabase
        .from('class_teachers')
        .select(`
          class_id,
          classes (
            id,
            name
          )
        `)
        .eq('teacher_id', user.id);

      setAvailableStudents(students || []);
      setAvailableClasses(teacherClasses?.map(tc => tc.classes).filter(Boolean) || []);
    } catch (err) {
      console.error('Error loading students and classes:', err);
    }
  };

  const addQuestion = (type) => {
    const newQuestion = {
      id: Date.now(),
      type, // 'mcq' or 'theory'
      text: '',
      marks: 1,
      ...(type === 'mcq' ? {
        options: { a: '', b: '', c: '', d: '' },
        correctAnswer: 'A',
        explanation: '',
      } : {
        modelAnswer: '',
        markingPoints: [],
        answerRows: 6,
      }),
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(questions.map(q =>
      q.id === id ? { ...q, [field]: value } : q
    ));
  };

  const removeQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const addMarkingPoint = (questionId) => {
    const question = questions.find(q => q.id === questionId);
    if (question && question.type === 'theory') {
      const newPoints = [...(question.markingPoints || []), ''];
      updateQuestion(questionId, 'markingPoints', newPoints);
    }
  };

  const updateMarkingPoint = (questionId, index, value) => {
    const question = questions.find(q => q.id === questionId);
    if (question && question.type === 'theory') {
      const newPoints = [...question.markingPoints];
      newPoints[index] = value;
      updateQuestion(questionId, 'markingPoints', newPoints);
    }
  };

  const removeMarkingPoint = (questionId, index) => {
    const question = questions.find(q => q.id === questionId);
    if (question && question.type === 'theory') {
      const newPoints = question.markingPoints.filter((_, i) => i !== index);
      updateQuestion(questionId, 'markingPoints', newPoints);
    }
  };

  const toggleAssignment = (type, id) => {
    const assignment = { type, id };
    const exists = assignments.some(a => a.type === type && a.id === id);
    if (exists) {
      setAssignments(assignments.filter(a => !(a.type === type && a.id === id)));
    } else {
      setAssignments([...assignments, assignment]);
    }
  };

  const calculateTotalMarks = () => {
    return questions.reduce((sum, q) => sum + (parseInt(q.marks) || 0), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!testData.title.trim()) {
      setError('Please enter a test title');
      return;
    }

    if (!testData.subjectCode) {
      setError('Please select a subject');
      return;
    }

    if (questions.length === 0) {
      setError('Please add at least one question');
      return;
    }

    if (assignments.length === 0) {
      setError('Please assign the test to at least one student or class');
      return;
    }

    // Validate questions
    for (const q of questions) {
      if (!q.text.trim()) {
        setError(`Question ${questions.indexOf(q) + 1}: Please enter question text`);
        return;
      }
      if (q.type === 'mcq') {
        if (!q.options.a || !q.options.b || !q.options.c || !q.options.d) {
          setError(`Question ${questions.indexOf(q) + 1}: Please fill all MCQ options`);
          return;
        }
        if (!q.correctAnswer) {
          setError(`Question ${questions.indexOf(q) + 1}: Please select correct answer`);
          return;
        }
      } else if (q.type === 'theory') {
        if (!q.modelAnswer) {
          setError(`Question ${questions.indexOf(q) + 1}: Please provide model answer`);
          return;
        }
      }
    }

    setLoading(true);

    const result = await createTest({
      ...testData,
      totalMarks: calculateTotalMarks(),
      questions: questions.map((q, index) => ({
        ...q,
        number: index + 1,
      })),
      assignments,
    });

    setLoading(false);

    if (result.success) {
      setSuccess('Test created successfully!');
      setTimeout(() => {
        if (onBack) onBack();
      }, 2000);
    } else {
      setError(result.error || 'Failed to create test');
    }
  };

  return (
    <div className="test-creation">
      <div className="test-creation-header">
        <h2>Create New Test</h2>
        {onBack && (
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit} className="test-creation-form">
        {/* Test Basic Info */}
        <div className="form-section">
          <h3>Test Information</h3>
          <div className="form-group">
            <label>Test Title *</label>
            <input
              type="text"
              value={testData.title}
              onChange={(e) => setTestData({ ...testData, title: e.target.value })}
              required
              placeholder="e.g., Chemistry Midterm Test"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={testData.description}
              onChange={(e) => setTestData({ ...testData, description: e.target.value })}
              rows={3}
              placeholder="Test description or instructions..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Subject Code *</label>
              <input
                type="text"
                value={testData.subjectCode}
                onChange={(e) => setTestData({ ...testData, subjectCode: e.target.value })}
                required
                placeholder="e.g., 2059, 5070"
              />
            </div>
            <div className="form-group">
              <label>Subject Name *</label>
              <input
                type="text"
                value={testData.subjectName}
                onChange={(e) => setTestData({ ...testData, subjectName: e.target.value })}
                required
                placeholder="e.g., Pakistan Studies, Chemistry"
              />
            </div>
          </div>

          {testData.subjectCode && (
            <div className="info-box">
              💡 <strong>Tip:</strong> After entering subject code, you can select questions from existing topical papers using the "Select from Existing Questions" button below.
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Time Limit (minutes) - Optional</label>
              <input
                type="number"
                value={testData.timeLimitMinutes || ''}
                onChange={(e) => setTestData({
                  ...testData,
                  timeLimitMinutes: e.target.value ? parseInt(e.target.value) : null,
                })}
                min="1"
                placeholder="Leave empty for no limit"
              />
            </div>
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={testData.isPublished}
                  onChange={(e) => setTestData({ ...testData, isPublished: e.target.checked })}
                />
                Publish immediately
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date (Optional)</label>
              <input
                type="datetime-local"
                value={testData.startDate || ''}
                onChange={(e) => setTestData({ ...testData, startDate: e.target.value || null })}
              />
            </div>
            <div className="form-group">
              <label>End Date (Optional)</label>
              <input
                type="datetime-local"
                value={testData.endDate || ''}
                onChange={(e) => setTestData({ ...testData, endDate: e.target.value || null })}
              />
            </div>
          </div>
        </div>

        {/* Questions Section */}
        <div className="form-section">
          <div className="section-header">
            <h3>Questions ({questions.length})</h3>
            <div className="question-buttons">
              {testData.subjectCode && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowQuestionSelector(true)}
                >
                  📚 Select from Existing Questions
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => addQuestion('mcq')}
              >
                + Add MCQ Manually
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => addQuestion('theory')}
              >
                + Add Theory Manually
              </button>
            </div>
          </div>

          <div className="total-marks">
            Total Marks: <strong>{calculateTotalMarks()}</strong>
          </div>

          {questions.map((question, index) => (
            <div key={question.id} className="question-card">
              <div className="question-header">
                <h4>Question {index + 1} ({question.type.toUpperCase()})</h4>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removeQuestion(question.id)}
                >
                  Remove
                </button>
              </div>

              <div className="form-group">
                <label>Question Text *</label>
                <textarea
                  value={question.text}
                  onChange={(e) => updateQuestion(question.id, 'text', e.target.value)}
                  rows={3}
                  required
                  placeholder="Enter your question here..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Marks *</label>
                  <input
                    type="number"
                    value={question.marks}
                    onChange={(e) => updateQuestion(question.id, 'marks', parseInt(e.target.value) || 1)}
                    min="1"
                    required
                  />
                </div>
              </div>

              {question.type === 'mcq' && (
                <>
                  <div className="form-group">
                    <label>Options *</label>
                    {['a', 'b', 'c', 'd'].map(option => (
                      <div key={option} className="option-input">
                        <label>
                          <input
                            type="radio"
                            name={`correct-${question.id}`}
                            checked={question.correctAnswer === option.toUpperCase()}
                            onChange={() => updateQuestion(question.id, 'correctAnswer', option.toUpperCase())}
                          />
                          <strong>{option.toUpperCase()}:</strong>
                        </label>
                        <input
                          type="text"
                          value={question.options[option]}
                          onChange={(e) => {
                            const newOptions = { ...question.options, [option]: e.target.value };
                            updateQuestion(question.id, 'options', newOptions);
                          }}
                          placeholder={`Option ${option.toUpperCase()}`}
                          required
                        />
                      </div>
                    ))}
                  </div>

                  <div className="form-group">
                    <label>Explanation (Optional)</label>
                    <textarea
                      value={question.explanation || ''}
                      onChange={(e) => updateQuestion(question.id, 'explanation', e.target.value)}
                      rows={2}
                      placeholder="Explanation for the correct answer..."
                    />
                  </div>
                </>
              )}

              {question.type === 'theory' && (
                <>
                  <div className="form-group">
                    <label>Model Answer *</label>
                    <textarea
                      value={question.modelAnswer}
                      onChange={(e) => updateQuestion(question.id, 'modelAnswer', e.target.value)}
                      rows={6}
                      required
                      placeholder="Enter the model/ideal answer..."
                    />
                  </div>

                  <div className="form-group">
                    <label>Marking Points</label>
                    {question.markingPoints?.map((point, idx) => (
                      <div key={idx} className="marking-point-input">
                        <input
                          type="text"
                          value={point}
                          onChange={(e) => updateMarkingPoint(question.id, idx, e.target.value)}
                          placeholder={`Marking point ${idx + 1}`}
                        />
                        <button
                          type="button"
                          className="btn-remove-small"
                          onClick={() => removeMarkingPoint(question.id, idx)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={() => addMarkingPoint(question.id)}
                    >
                      + Add Marking Point
                    </button>
                  </div>

                  <div className="form-group">
                    <label>Answer Box Rows</label>
                    <input
                      type="number"
                      value={question.answerRows}
                      onChange={(e) => updateQuestion(question.id, 'answerRows', parseInt(e.target.value) || 6)}
                      min="3"
                      max="20"
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Assignments Section */}
        <div className="form-section">
          <h3>Assign To</h3>
          
          {availableClasses.length > 0 && (
            <div className="assignment-group">
              <h4>Classes</h4>
              {availableClasses.map(cls => (
                <label key={cls.id} className="assignment-checkbox">
                  <input
                    type="checkbox"
                    checked={assignments.some(a => a.type === 'class' && a.id === cls.id)}
                    onChange={() => toggleAssignment('class', cls.id)}
                  />
                  {cls.name}
                </label>
              ))}
            </div>
          )}

          {availableStudents.length > 0 && (
            <div className="assignment-group">
              <h4>Individual Students</h4>
              {availableStudents.map(student => (
                <label key={student.id} className="assignment-checkbox">
                  <input
                    type="checkbox"
                    checked={assignments.some(a => a.type === 'student' && a.id === student.id)}
                    onChange={() => toggleAssignment('student', student.id)}
                  />
                  {student.full_name || student.email}
                </label>
              ))}
            </div>
          )}

          {assignments.length === 0 && (
            <p className="warning-text">Please assign the test to at least one student or class</p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Test'}
          </button>
          {onBack && (
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {showQuestionSelector && testData.subjectCode && (
        <QuestionSelector
          subjectCode={testData.subjectCode}
          subjectName={testData.subjectName}
          onQuestionsSelected={(selectedQuestions) => {
            // Add selected questions to the test
            const newQuestions = selectedQuestions.map(q => ({
              id: Date.now() + Math.random(),
              type: q.type,
              text: q.text,
              marks: q.marks,
              options: q.options || {},
              correctAnswer: q.correctAnswer,
              explanation: q.explanation,
              modelAnswer: q.modelAnswer,
              markingPoints: q.markingPoints || [],
              answerRows: q.answerRows || 6,
            }));
            setQuestions([...questions, ...newQuestions]);
            setShowQuestionSelector(false);
          }}
          onClose={() => setShowQuestionSelector(false)}
        />
      )}
    </div>
  );
}

export default TestCreation;

