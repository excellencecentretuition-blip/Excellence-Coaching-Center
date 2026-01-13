import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import Analytics from './Analytics';
import './ClassAnalytics.css';

function ClassAnalytics({ userRole, currentUserId }) {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [classAttempts, setClassAttempts] = useState([]);
  const [classStudents, setClassStudents] = useState([]);
  const [classStats, setClassStats] = useState({
    totalStudents: 0,
    totalAttempts: 0,
    avgScore: 0,
    activeStudents: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      loadClassAnalytics(selectedClass);
    }
  }, [selectedClass]);

  const loadClasses = async () => {
    try {
      setLoading(true);
      
      // For teachers, only show classes they created or are assigned to
      let query = supabase
        .from('classes')
        .select('*')
        .order('name');

      if (userRole === 'teacher') {
        // Get classes where teacher is assigned or created
        const { data: teacherClasses } = await supabase
          .from('class_teachers')
          .select('class_id')
          .eq('teacher_id', currentUserId);

        const { data: createdClasses } = await supabase
          .from('classes')
          .select('id')
          .eq('created_by', currentUserId);

        const allClassIds = [
          ...new Set([
            ...(teacherClasses?.map(tc => tc.class_id) || []),
            ...(createdClasses?.map(c => c.id) || [])
          ])
        ];

        if (allClassIds.length > 0) {
          query = query.in('id', allClassIds);
        } else {
          setClasses([]);
          setLoading(false);
          return;
        }
      }

      const { data, error } = await query;

      if (error) throw error;

      // Load subjects for each class
      if (data && data.length > 0) {
        const classesWithSubjects = await Promise.all(
          data.map(async (cls) => {
            const { data: subjects } = await supabase
              .from('class_subjects')
              .select('subject_code, subject_name')
              .eq('class_id', cls.id);

            return {
              ...cls,
              subjects: subjects || []
            };
          })
        );

        setClasses(classesWithSubjects);
        
        // Auto-select first class if available
        if (classesWithSubjects.length > 0 && !selectedClass) {
          setSelectedClass(classesWithSubjects[0].id);
        }
      }
    } catch (error) {
      console.error('Error loading classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadClassAnalytics = async (classId) => {
    try {
      setLoading(true);

      // Get all students in this class
      const { data: classStudentsData, error: studentsError } = await supabase
        .from('class_students')
        .select('student_id')
        .eq('class_id', classId);

      if (studentsError) throw studentsError;

      const studentIds = classStudentsData?.map(cs => cs.student_id) || [];

      if (studentIds.length === 0) {
        setClassStudents([]);
        setClassAttempts([]);
        setClassStats({
          totalStudents: 0,
          totalAttempts: 0,
          avgScore: 0,
          activeStudents: 0
        });
        setLoading(false);
        return;
      }

      // Get student profiles
      const { data: students, error: studentsProfileError } = await supabase
        .from('user_profiles')
        .select('id, full_name, email')
        .in('id', studentIds);

      if (studentsProfileError) throw studentsProfileError;
      setClassStudents(students || []);

      // Get class subjects to filter attempts
      const { data: classSubjects } = await supabase
        .from('class_subjects')
        .select('subject_code')
        .eq('class_id', classId);

      const subjectCodes = classSubjects?.map(cs => cs.subject_code) || [];

      // Get attempts for these students and subjects
      let attemptsQuery = supabase
        .from('student_attempts')
        .select('*')
        .in('user_id', studentIds)
        .order('submitted_at', { ascending: false })
        .limit(1000);

      // Filter by class subjects if available
      if (subjectCodes.length > 0) {
        attemptsQuery = attemptsQuery.in('subject_code', subjectCodes);
      }

      const { data: attempts, error: attemptsError } = await attemptsQuery;

      if (attemptsError) throw attemptsError;

      setClassAttempts(attempts || []);

      // Calculate statistics
      if (attempts && attempts.length > 0) {
        const uniqueStudents = new Set(attempts.map(a => a.user_id));
        const totalAttempts = attempts.length;
        const sumPercentage = attempts.reduce((sum, a) => {
          const pct = parseFloat(a.percentage) || 0;
          return sum + pct;
        }, 0);
        const avgScore = sumPercentage / totalAttempts;

        // Get active students (submitted in last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const activeStudentIds = new Set(
          attempts
            .filter(a => {
              if (!a.submitted_at) return false;
              const submitDate = new Date(a.submitted_at);
              return submitDate >= sevenDaysAgo;
            })
            .map(a => a.user_id)
        );

        setClassStats({
          totalStudents: students?.length || uniqueStudents.size,
          totalAttempts: totalAttempts,
          avgScore: avgScore.toFixed(1),
          activeStudents: activeStudentIds.size
        });
      } else {
        setClassStats({
          totalStudents: students?.length || 0,
          totalAttempts: 0,
          avgScore: 0,
          activeStudents: 0
        });
      }
    } catch (error) {
      console.error('Error loading class analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectedClassData = classes.find(c => c.id === selectedClass);

  if (loading && classes.length === 0) {
    return <div className="class-analytics loading">Loading classes...</div>;
  }

  if (classes.length === 0) {
    return (
      <div className="class-analytics">
        <p className="no-classes">No classes available. Create classes to view analytics.</p>
      </div>
    );
  }

  return (
    <div className="class-analytics">
      <div className="class-analytics-header">
        <h2>📊 Class Analytics</h2>
      </div>

      <div className="class-selector">
        <label>Select Class:</label>
        <select
          value={selectedClass || ''}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="class-select"
        >
          {classes.map(cls => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
              {cls.subjects.length > 0 && ` (${cls.subjects.map(s => s.subject_code).join(', ')})`}
            </option>
          ))}
        </select>
      </div>

      {selectedClassData && (
        <>
          <div className="class-info">
            <h3>{selectedClassData.name}</h3>
            {selectedClassData.description && (
              <p className="class-description">{selectedClassData.description}</p>
            )}
            {selectedClassData.subjects.length > 0 && (
              <div className="class-subjects">
                <strong>Subjects:</strong>
                <span>
                  {selectedClassData.subjects.map(s => `${s.subject_code} - ${s.subject_name}`).join(', ')}
                </span>
              </div>
            )}
          </div>

          <div className="class-stats-grid">
            <div className="stat-card">
              <h3>Total Students</h3>
              <p className="stat-value">{classStats.totalStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Total Attempts</h3>
              <p className="stat-value">{classStats.totalAttempts}</p>
            </div>
            <div className="stat-card">
              <h3>Average Score</h3>
              <p className="stat-value">{classStats.avgScore}%</p>
            </div>
            <div className="stat-card">
              <h3>Active Students</h3>
              <p className="stat-value">{classStats.activeStudents}</p>
              <p className="stat-subtitle">Last 7 days</p>
            </div>
          </div>

          {/* Individual Student Performance */}
          {classStudents.length > 0 && (
            <div className="student-performance-section">
              <h3>Individual Student Performance</h3>
              <div className="student-performance-list">
                {classStudents.map(student => {
                  const studentAttempts = classAttempts.filter(a => a.user_id === student.id);
                  const avgScore = studentAttempts.length > 0
                    ? (studentAttempts.reduce((sum, a) => sum + (parseFloat(a.percentage) || 0), 0) / studentAttempts.length).toFixed(1)
                    : 0;
                  const totalAttempts = studentAttempts.length;
                  
                  return (
                    <div key={student.id} className="student-performance-card">
                      <div className="student-info">
                        <strong>{student.full_name || student.email}</strong>
                        <span className="student-email">{student.email}</span>
                      </div>
                      <div className="student-stats">
                        <div className="student-stat">
                          <span className="stat-label">Attempts:</span>
                          <span className="stat-value">{totalAttempts}</span>
                        </div>
                        <div className="student-stat">
                          <span className="stat-label">Avg Score:</span>
                          <span className={`stat-value ${avgScore >= 70 ? 'good' : avgScore >= 50 ? 'average' : 'poor'}`}>
                            {avgScore}%
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Subject-Wise Performance */}
          {classAttempts.length > 0 && selectedClassData?.subjects && selectedClassData.subjects.length > 0 && (
            <div className="subject-performance-section">
              <h3>Subject-Wise Performance</h3>
              <div className="subject-performance-list">
                {selectedClassData.subjects.map(subject => {
                  const subjectAttempts = classAttempts.filter(a => a.subject_code === subject.subject_code);
                  const avgScore = subjectAttempts.length > 0
                    ? (subjectAttempts.reduce((sum, a) => sum + (parseFloat(a.percentage) || 0), 0) / subjectAttempts.length).toFixed(1)
                    : 0;
                  
                  return (
                    <div key={subject.subject_code} className="subject-performance-card">
                      <div className="subject-info">
                        <strong>{subject.subject_code} - {subject.subject_name}</strong>
                      </div>
                      <div className="subject-stats">
                        <div className="subject-stat">
                          <span className="stat-label">Attempts:</span>
                          <span className="stat-value">{subjectAttempts.length}</span>
                        </div>
                        <div className="subject-stat">
                          <span className="stat-label">Avg Score:</span>
                          <span className={`stat-value ${avgScore >= 70 ? 'good' : avgScore >= 50 ? 'average' : 'poor'}`}>
                            {avgScore}%
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {classAttempts.length > 0 && (
            <Analytics
              attempts={classAttempts}
              students={classStudents}
              role={userRole === 'admin' ? 'admin' : 'teacher'}
              stats={classStats}
            />
          )}

          {classAttempts.length === 0 && (
            <div className="no-attempts">
              <p>No attempts found for this class yet.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ClassAnalytics;





