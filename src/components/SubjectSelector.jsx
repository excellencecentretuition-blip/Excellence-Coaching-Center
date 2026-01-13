import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { initSessionTracking, updateSessionTime, getTotalSessionTime, formatTime } from '../utils/sessionTracker';
import './SubjectSelector.css';

function SubjectSelector({ onSelectSubject, selectedBoard, onBackToBoard, onViewTests }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubjectCode, setSelectedSubjectCode] = useState('');
  const [stats, setStats] = useState({
    totalAttempts: 0,
    avgScore: 0,
    completedPapers: 0,
    studyTime: '0min',
    systemUsage: '0min'
  });
  const [attemptHistory, setAttemptHistory] = useState([]);
  const [myClasses, setMyClasses] = useState([]);

  useEffect(() => {
    // Initialize session tracking
    initSessionTracking(supabase);
    
    // Update session time every 30 seconds
    const sessionInterval = setInterval(() => {
      updateSessionTime();
    }, 30000); // Update every 30 seconds
    
    // Update stats every 5 seconds
    const statsInterval = setInterval(() => {
      loadStats();
    }, 5000);

    return () => {
      clearInterval(sessionInterval);
      clearInterval(statsInterval);
    };
  }, []);

  useEffect(() => {
    loadSubjects();
    loadStats();
    loadMyClasses();
    // Reset selected subject when board changes
    setSelectedSubjectCode('');
  }, [selectedBoard]);

  const loadMyClasses = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Get classes where student is enrolled
      const { data: classStudents, error } = await supabase
        .from('class_students')
        .select('class_id')
        .eq('student_id', user.id);

      if (error) throw error;

      if (classStudents && classStudents.length > 0) {
        const classIds = classStudents.map(cs => cs.class_id);

        // Get class details
        const { data: classes, error: classesError } = await supabase
          .from('classes')
          .select('*')
          .in('id', classIds)
          .order('name');

        if (classesError) throw classesError;

        // Get subjects for each class
        if (classes && classes.length > 0) {
          const classesWithSubjects = await Promise.all(
            classes.map(async (cls) => {
              const { data: subjects } = await supabase
                .from('class_subjects')
                .select('subject_code, subject_name')
                .eq('class_id', cls.id);

              // Get teachers for this class
              const { data: teachers } = await supabase
                .from('class_teachers')
                .select('teacher_id')
                .eq('class_id', cls.id);

              // Get teacher names
              let teacherNames = [];
              if (teachers && teachers.length > 0) {
                const teacherIds = teachers.map(t => t.teacher_id);
                const { data: teacherProfiles } = await supabase
                  .from('user_profiles')
                  .select('full_name, email')
                  .in('id', teacherIds);

                teacherNames = teacherProfiles?.map(t => t.full_name || t.email) || [];
              }

              return {
                ...cls,
                subjects: subjects || [],
                teachers: teacherNames
              };
            })
          );

          setMyClasses(classesWithSubjects);
        } else {
          setMyClasses([]);
        }
      } else {
        setMyClasses([]);
      }
    } catch (error) {
      console.error('Error loading my classes:', error);
      setMyClasses([]);
    }
  };

  // Map subjects to boards
  const getSubjectsByBoard = (boardId) => {
    const allSubjects = [
      // Cambridge O-Level
      { id: 1, subject_code: '1123', subject_name: 'English', board: 'cambridge-o-level', description: 'Cambridge O-Level English' },
      { id: 2, subject_code: '5070', subject_name: 'Chemistry', board: 'cambridge-o-level', description: 'Cambridge O-Level Chemistry' },
      { id: 3, subject_code: '5054', subject_name: 'Physics', board: 'cambridge-o-level', description: 'Cambridge O-Level Physics' },
      { id: 4, subject_code: '2281', subject_name: 'Economics', board: 'cambridge-o-level', description: 'Cambridge O-Level Economics' },
      { id: 5, subject_code: '7707', subject_name: 'Accounting', board: 'cambridge-o-level', description: 'Cambridge O-Level Accounting' },
      { id: 6, subject_code: '4037', subject_name: 'Add-Maths', board: 'cambridge-o-level', description: 'Cambridge O-Level Additional Mathematics' },
      { id: 14, subject_code: '4024', subject_name: 'Mathematics', board: 'cambridge-o-level', description: 'Cambridge O-Level Mathematics' },
      { id: 7, subject_code: '5090', subject_name: 'Biology', board: 'cambridge-o-level', description: 'Cambridge O-Level Biology' },
      { id: 12, subject_code: '2210', subject_name: 'Computer', board: 'cambridge-o-level', description: 'Cambridge O-Level Computer Science' },
      { id: 15, subject_code: '2059', subject_name: 'Pakistan Studies', board: 'cambridge-o-level', description: 'Cambridge O-Level Pakistan Studies' },
      
      // Cambridge IGCSE
      { id: 8, subject_code: '0452', subject_name: 'Accounting', board: 'cambridge-igcse', description: 'Cambridge IGCSE Accounting' },
      { id: 9, subject_code: '0610', subject_name: 'Biology', board: 'cambridge-igcse', description: 'Cambridge IGCSE Biology' },
      { id: 10, subject_code: '0455', subject_name: 'Economics', board: 'cambridge-igcse', description: 'Cambridge IGCSE Economics' },
      { id: 11, subject_code: '0625', subject_name: 'Physics', board: 'cambridge-igcse', description: 'Cambridge IGCSE Physics' },
      { id: 13, subject_code: '0478', subject_name: 'Computer', board: 'cambridge-igcse', description: 'Cambridge IGCSE Computer Science' },
      
      // Sindh Board Class X
      { id: 30, subject_code: '402', subject_name: 'English Grammar (Sindh X)', board: 'sindh-board-x', description: 'Sindh Board Class X English Grammar & MCQs' },
      { id: 31, subject_code: 'SBPX-501', subject_name: 'Physics (Sindh X)', board: 'sindh-board-x', description: 'Sindh Board Class X Physics MCQs' },
      
      // Add more subjects for other boards as needed
      // Cambridge A-Level, Sindh Board, AKUEB subjects can be added here
    ];
    
    if (!boardId) {
      return allSubjects; // Return all if no board selected
    }
    
    return allSubjects.filter(subject => subject.board === boardId);
  };

  const loadSubjects = async () => {
    // Get subjects for the selected board
    const defaultSubjects = getSubjectsByBoard(selectedBoard?.id);

    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .eq('active', true)
        .order('subject_code');

      // Merge database subjects with defaults, but filter by board
      const subjectsMap = new Map();
      
      // Add default subjects for the selected board (these have correct board assignments)
      defaultSubjects.forEach(subject => {
        subjectsMap.set(subject.subject_code, subject);
      });
      
      // Add any additional subjects from database that match the board
      // Use default subjects as source of truth for board assignments
      if (data && data.length > 0) {
        data.forEach(subject => {
          // Check if this subject exists in default subjects list
          const defaultSubject = defaultSubjects.find(s => s.subject_code === subject.subject_code);
          
          if (selectedBoard) {
            // If subject exists in defaults, use the default's board assignment
            if (defaultSubject) {
              // Only include if the default subject's board matches selected board
              if (defaultSubject.board === selectedBoard.id) {
                subjectsMap.set(subject.subject_code, {
                  ...defaultSubject, // Use default's board assignment
                  ...subject, // Merge any additional data from database
                  board: defaultSubject.board // Ensure board from defaults is used
                });
              }
            } else {
              // Subject not in defaults - only include if it has matching board in database
              if (subject.board && subject.board === selectedBoard.id) {
                subjectsMap.set(subject.subject_code, {
                  ...subject,
                  board: subject.board
                });
              }
            }
          } else {
            // No board selected - only include subjects that are in defaults and don't have board restrictions
            // This prevents board-specific subjects like 1123 from appearing
            if (defaultSubject && !defaultSubject.board) {
              subjectsMap.set(subject.subject_code, {
                ...defaultSubject,
                ...subject
              });
            } else if (!defaultSubject && !subject.board) {
              subjectsMap.set(subject.subject_code, subject);
            }
          }
        });
      }
      
      const finalSubjects = Array.from(subjectsMap.values()).sort((a, b) => a.subject_code.localeCompare(b.subject_code));
      
      // If no subjects found for this board, show message
      if (finalSubjects.length === 0 && selectedBoard) {
        console.warn(`No subjects available for board: ${selectedBoard.name}`);
      }
      
      setSubjects(finalSubjects);
    } catch (error) {
      console.error('Error loading subjects:', error);
      // If database fails, show default subjects
      setSubjects(defaultSubjects);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Try to load attempts from database
      const { data: attempts, error } = await supabase
        .from('student_attempts')
        .select('*')
        .eq('user_id', user.id)
        .order('submitted_at', { ascending: false })
        .limit(50); // Load more for history display

      // Set attempt history for display
      if (!error && attempts) {
        setAttemptHistory(attempts);
      } else {
        setAttemptHistory([]);
      }

      if (!error && attempts && attempts.length > 0) {
        const totalAttempts = attempts.length;
        const avgScore = attempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalAttempts;
        // Use paper_id instead of passage_id (paper_id works for both MCQ and English)
        const uniquePapers = new Set(attempts.map(a => a.paper_id || a.passage_id).filter(Boolean));
        const totalTime = attempts.reduce((sum, a) => sum + (a.time_taken || 0), 0);

        // Format study time as hours and minutes
        const hours = Math.floor(totalTime / 3600);
        const minutes = Math.floor((totalTime % 3600) / 60);
        let studyTimeFormatted = '';
        if (hours > 0 && minutes > 0) {
          studyTimeFormatted = `${hours}h ${minutes}min`;
        } else if (hours > 0) {
          studyTimeFormatted = `${hours}h`;
        } else if (minutes > 0) {
          studyTimeFormatted = `${minutes}min`;
        } else {
          studyTimeFormatted = '0min';
        }

        // Get system usage time (total time in app)
        const systemUsageSeconds = getTotalSessionTime();
        const systemUsageFormatted = formatTime(systemUsageSeconds);

        setStats({
          totalAttempts,
          avgScore: avgScore.toFixed(1),
          completedPapers: uniquePapers.size,
          studyTime: studyTimeFormatted,
          systemUsage: systemUsageFormatted
        });
      } else {
        // Get system usage time even if no attempts
        const systemUsageSeconds = getTotalSessionTime();
        const systemUsageFormatted = formatTime(systemUsageSeconds);
        
        // Set defaults if no attempts found
        setStats({
          totalAttempts: 0,
          avgScore: 0,
          completedPapers: 0,
          studyTime: '0min',
          systemUsage: systemUsageFormatted
        });
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleSubjectChange = (event) => {
    const selectedCode = event.target.value;
    if (selectedCode && selectedCode !== '') {
      const subject = subjects.find(s => s.subject_code === selectedCode);
      if (subject && onSelectSubject) {
        setSelectedSubjectCode(selectedCode);
        onSelectSubject(subject);
      }
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading subjects...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Attempts</h3>
          <p className="stat-value">{stats.totalAttempts}</p>
        </div>
        <div className="stat-card">
          <h3>Average Score</h3>
          <p className="stat-value">{stats.avgScore}%</p>
        </div>
        <div className="stat-card">
          <h3>Completed Papers</h3>
          <p className="stat-value">{stats.completedPapers}</p>
        </div>
        <div className="stat-card">
          <h3>Study Time</h3>
          <p className="stat-value">{stats.studyTime}</p>
        </div>
        <div className="stat-card">
          <h3>System Usage</h3>
          <p className="stat-value">{stats.systemUsage}</p>
        </div>
      </div>

      <div className="subjects-section">
        {selectedBoard && (
          <div style={{ marginBottom: '15px', padding: '12px', background: '#f7fafc', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#2d3748', fontWeight: 500 }}>
              Selected Board: <strong>{selectedBoard.name}</strong>
            </span>
            {onBackToBoard && (
              <button
                onClick={() => onBackToBoard(true)}
                style={{
                  padding: '8px 16px',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: 500
                }}
              >
                ← Change Board
              </button>
            )}
          </div>
        )}
        <h2 className="section-title">Choose Your Subject</h2>
        {subjects.length > 0 ? (
          <div className="subjects-grid">
            {subjects.map(subject => {
              // Get icon for each subject
              const getSubjectIcon = (code) => {
                const iconMap = {
                  '1123': '📚',
                  '5070': '🧪',
                  '0620': '🧪',
                  '5054': '⚛️',
                  '0625': '⚛️',
                  '2281': '📈',
                  '0455': '📈',
                  '7707': '💰',
                  '0452': '💰',
                  '4037': '📐',
                  '4024': '🔢',
                  '5090': '🌱',
                  '0610': '🌱',
                  '2210': '💻',
                  '0478': '💻',
                  '2059': '🇵🇰'
                };
                return iconMap[code] || '📖';
              };

              const isSelected = selectedSubjectCode === subject.subject_code;
              
              return (
                <div
                  key={subject.id}
                  className={`subject-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedSubjectCode(subject.subject_code);
                    if (onSelectSubject) {
                      onSelectSubject(subject);
                    }
                  }}
                >
                  <div className="subject-card-icon">{getSubjectIcon(subject.subject_code)}</div>
                  <div className="subject-card-content">
                    <h3>{subject.subject_name}</h3>
                    <span className="subject-code">{subject.subject_code}</span>
                    {subject.description && (
                      <p className="subject-description">{subject.description}</p>
                    )}
                  </div>
                  {isSelected && (
                    <div className="subject-card-check">✓</div>
                  )}
                </div>
              );
            })}
          </div>
        ) : selectedBoard ? (
          <div style={{ textAlign: 'center', padding: '30px', color: '#718096' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '10px' }}>
              No subjects available for {selectedBoard.name} yet.
            </p>
            <p style={{ fontSize: '0.9rem' }}>
              Please contact your administrator or try a different board.
            </p>
          </div>
        ) : (
          <p style={{ color: '#718096', textAlign: 'center' }}>
            No subjects available yet.
          </p>
        )}
      </div>

      {/* View Tests Button for Students */}
      {onViewTests && (
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <button
            onClick={onViewTests}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
            }}
          >
            📝 View My Tests
          </button>
        </div>
      )}

      {/* My Classes Section */}
      {myClasses.length > 0 && (
        <div className="my-classes-section">
          <h2 className="section-title">🎓 My Classes</h2>
          <div className="classes-list">
            {myClasses.map((cls) => (
              <div key={cls.id} className="class-card">
                <div className="class-card-header">
                  <h3>{cls.name}</h3>
                </div>
                {cls.description && (
                  <p className="class-description">{cls.description}</p>
                )}
                <div className="class-details">
                  {cls.subjects.length > 0 && (
                    <div className="class-detail-item">
                      <strong>Subjects:</strong>
                      <span>
                        {cls.subjects.map(s => `${s.subject_code} - ${s.subject_name}`).join(', ')}
                      </span>
                    </div>
                  )}
                  {cls.teachers.length > 0 && (
                    <div className="class-detail-item">
                      <strong>Teachers:</strong>
                      <span>{cls.teachers.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="attempt-history-section">
        <h2 className="section-title">Your Attempt History</h2>
        <div className="attempt-history-list">
          {attemptHistory.length > 0 ? (
            attemptHistory.map((attempt, idx) => (
              <div key={idx} className="attempt-history-item">
                <div className="attempt-history-info">
                  <strong>{attempt.paper_title || attempt.paper_id || 'Unknown Paper'}</strong>
                  <span className="attempt-history-subject">
                    {attempt.subject_code || 'N/A'} - {attempt.subject_name || 'Unknown Subject'}
                  </span>
                  <span className="attempt-history-details">
                    {attempt.total_questions ? `${attempt.correct_answers || 0}/${attempt.total_questions} correct` : ''}
                    {attempt.time_taken ? ` • ${Math.floor(attempt.time_taken / 60)} min` : ''}
                  </span>
                </div>
                <div className="attempt-history-score">
                  <span className={`score-badge ${attempt.percentage >= 80 ? 'excellent' : attempt.percentage >= 60 ? 'good' : 'poor'}`}>
                    {attempt.percentage || 0}%
                  </span>
                  <span className="attempt-history-date">
                    {attempt.submitted_at ? new Date(attempt.submitted_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    }) : 'N/A'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>
              No attempts yet. Complete a paper to see your history here!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SubjectSelector;
