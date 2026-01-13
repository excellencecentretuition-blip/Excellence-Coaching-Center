import React from 'react';
import './Analytics.css';

/**
 * Analytics Component - Displays advanced analytics and visualizations
 * @param {Object} props
 * @param {Array} attempts - All attempts data
 * @param {Array} students - Students data (for teacher: assigned students only)
 * @param {String} role - 'teacher', 'admin', or 'super-admin'
 * @param {Object} stats - Basic statistics
 */
function Analytics({ attempts = [], students = [], role = 'teacher', stats = {} }) {
  // Calculate subject-wise performance
  const subjectPerformance = React.useMemo(() => {
    const subjectMap = {};
    attempts.forEach(attempt => {
      const subjectCode = attempt.subject_code || 'Unknown';
      if (!subjectMap[subjectCode]) {
        subjectMap[subjectCode] = {
          subjectCode,
          subjectName: attempt.subject_name || subjectCode,
          totalAttempts: 0,
          totalScore: 0,
          avgScore: 0,
          maxScore: 0,
          minScore: 100,
          students: new Set()
        };
      }
      const subj = subjectMap[subjectCode];
      subj.totalAttempts++;
      subj.totalScore += parseFloat(attempt.percentage) || 0;
      subj.avgScore = subj.totalScore / subj.totalAttempts;
      subj.maxScore = Math.max(subj.maxScore, parseFloat(attempt.percentage) || 0);
      subj.minScore = Math.min(subj.minScore, parseFloat(attempt.percentage) || 0);
      if (attempt.user_id) subj.students.add(attempt.user_id);
    });
    return Object.values(subjectMap).map(subj => ({
      ...subj,
      uniqueStudents: subj.students.size
    }));
  }, [attempts]);

  // Calculate performance trends (last 7, 14, 30 days)
  const performanceTrends = React.useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const getAverageScore = (dateThreshold) => {
      const filtered = attempts.filter(a => {
        if (!a.submitted_at) return false;
        const submitDate = new Date(a.submitted_at);
        return submitDate >= dateThreshold;
      });
      if (filtered.length === 0) return 0;
      const sum = filtered.reduce((acc, a) => acc + (parseFloat(a.percentage) || 0), 0);
      return sum / filtered.length;
    };

    return {
      last7Days: {
        attempts: attempts.filter(a => {
          if (!a.submitted_at) return false;
          return new Date(a.submitted_at) >= sevenDaysAgo;
        }).length,
        avgScore: getAverageScore(sevenDaysAgo)
      },
      last14Days: {
        attempts: attempts.filter(a => {
          if (!a.submitted_at) return false;
          return new Date(a.submitted_at) >= fourteenDaysAgo;
        }).length,
        avgScore: getAverageScore(fourteenDaysAgo)
      },
      last30Days: {
        attempts: attempts.filter(a => {
          if (!a.submitted_at) return false;
          return new Date(a.submitted_at) >= thirtyDaysAgo;
        }).length,
        avgScore: getAverageScore(thirtyDaysAgo)
      }
    };
  }, [attempts]);

  // Calculate score distribution
  const scoreDistribution = React.useMemo(() => {
    const distribution = {
      excellent: 0, // 80-100
      good: 0,       // 60-79
      average: 0,    // 40-59
      poor: 0        // 0-39
    };

    attempts.forEach(attempt => {
      const score = parseFloat(attempt.percentage) || 0;
      if (score >= 80) distribution.excellent++;
      else if (score >= 60) distribution.good++;
      else if (score >= 40) distribution.average++;
      else distribution.poor++;
    });

    const total = attempts.length || 1;
    return {
      excellent: { count: distribution.excellent, percentage: (distribution.excellent / total) * 100 },
      good: { count: distribution.good, percentage: (distribution.good / total) * 100 },
      average: { count: distribution.average, percentage: (distribution.average / total) * 100 },
      poor: { count: distribution.poor, percentage: (distribution.poor / total) * 100 }
    };
  }, [attempts]);

  // Top performing students
  const topStudents = React.useMemo(() => {
    const studentMap = {};
    attempts.forEach(attempt => {
      const userId = attempt.user_id;
      if (!userId) return;
      
      if (!studentMap[userId]) {
        studentMap[userId] = {
          userId,
          totalAttempts: 0,
          totalScore: 0,
          avgScore: 0,
          maxScore: 0
        };
      }
      const student = studentMap[userId];
      student.totalAttempts++;
      const score = parseFloat(attempt.percentage) || 0;
      student.totalScore += score;
      student.avgScore = student.totalScore / student.totalAttempts;
      student.maxScore = Math.max(student.maxScore, score);
    });

    // Match with student names
    const studentsWithNames = Object.values(studentMap).map(studentData => {
      const student = students.find(s => s.id === studentData.userId);
      return {
        ...studentData,
        name: student?.full_name || student?.email || 'Unknown Student'
      };
    });

    return studentsWithNames
      .sort((a, b) => b.avgScore - a.avgScore)
      .slice(0, 10);
  }, [attempts, students]);

  return (
    <div className="analytics-container">
      {/* Performance Trends */}
      <div className="analytics-section">
        <h3 className="analytics-title">📈 Performance Trends</h3>
        <div className="trends-grid">
          <div className="trend-card">
            <div className="trend-label">Last 7 Days</div>
            <div className="trend-value">{performanceTrends.last7Days.attempts}</div>
            <div className="trend-score">Avg: {performanceTrends.last7Days.avgScore.toFixed(1)}%</div>
          </div>
          <div className="trend-card">
            <div className="trend-label">Last 14 Days</div>
            <div className="trend-value">{performanceTrends.last14Days.attempts}</div>
            <div className="trend-score">Avg: {performanceTrends.last14Days.avgScore.toFixed(1)}%</div>
          </div>
          <div className="trend-card">
            <div className="trend-label">Last 30 Days</div>
            <div className="trend-value">{performanceTrends.last30Days.attempts}</div>
            <div className="trend-score">Avg: {performanceTrends.last30Days.avgScore.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      {/* Subject Performance */}
      {subjectPerformance.length > 0 && (
        <div className="analytics-section">
          <h3 className="analytics-title">📚 Subject Performance</h3>
          <div className="subject-performance-list">
            {subjectPerformance.map((subject, idx) => (
              <div key={idx} className="subject-performance-item">
                <div className="subject-performance-header">
                  <span className="subject-name">{subject.subjectCode} - {subject.subjectName}</span>
                  <span className="subject-stats">
                    {subject.totalAttempts} attempts • {subject.uniqueStudents} students
                  </span>
                </div>
                <div className="subject-performance-bars">
                  <div className="performance-bar-container">
                    <div className="performance-bar-label">Average</div>
                    <div className="performance-bar">
                      <div 
                        className="performance-bar-fill" 
                        style={{ 
                          width: `${subject.avgScore}%`,
                          background: subject.avgScore >= 80 ? 'linear-gradient(90deg, #48bb78, #38a169)' :
                                     subject.avgScore >= 60 ? 'linear-gradient(90deg, #ed8936, #dd6b20)' :
                                     'linear-gradient(90deg, #f56565, #e53e3e)'
                        }}
                      >
                        <span className="performance-bar-value">{subject.avgScore.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="subject-score-range">
                    <span>Max: {subject.maxScore.toFixed(1)}%</span>
                    <span>Min: {subject.minScore.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Score Distribution */}
      <div className="analytics-section">
        <h3 className="analytics-title">📊 Score Distribution</h3>
        <div className="distribution-grid">
          <div className="distribution-card excellent">
            <div className="distribution-label">Excellent (80-100%)</div>
            <div className="distribution-value">{scoreDistribution.excellent.count}</div>
            <div className="distribution-bar">
              <div 
                className="distribution-bar-fill" 
                style={{ width: `${scoreDistribution.excellent.percentage}%` }}
              ></div>
            </div>
            <div className="distribution-percentage">{scoreDistribution.excellent.percentage.toFixed(1)}%</div>
          </div>
          <div className="distribution-card good">
            <div className="distribution-label">Good (60-79%)</div>
            <div className="distribution-value">{scoreDistribution.good.count}</div>
            <div className="distribution-bar">
              <div 
                className="distribution-bar-fill" 
                style={{ width: `${scoreDistribution.good.percentage}%` }}
              ></div>
            </div>
            <div className="distribution-percentage">{scoreDistribution.good.percentage.toFixed(1)}%</div>
          </div>
          <div className="distribution-card average">
            <div className="distribution-label">Average (40-59%)</div>
            <div className="distribution-value">{scoreDistribution.average.count}</div>
            <div className="distribution-bar">
              <div 
                className="distribution-bar-fill" 
                style={{ width: `${scoreDistribution.average.percentage}%` }}
              ></div>
            </div>
            <div className="distribution-percentage">{scoreDistribution.average.percentage.toFixed(1)}%</div>
          </div>
          <div className="distribution-card poor">
            <div className="distribution-label">Needs Improvement (0-39%)</div>
            <div className="distribution-value">{scoreDistribution.poor.count}</div>
            <div className="distribution-bar">
              <div 
                className="distribution-bar-fill" 
                style={{ width: `${scoreDistribution.poor.percentage}%` }}
              ></div>
            </div>
            <div className="distribution-percentage">{scoreDistribution.poor.percentage.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      {topStudents.length > 0 && (
        <div className="analytics-section">
          <h3 className="analytics-title">🏆 Top Performers</h3>
          <div className="top-students-list">
            {topStudents.map((student, idx) => (
              <div key={idx} className="top-student-item">
                <div className="student-rank">#{idx + 1}</div>
                <div className="student-info">
                  <div className="student-name">{student.name}</div>
                  <div className="student-details">
                    {student.totalAttempts} attempts • Avg: {student.avgScore.toFixed(1)}% • Best: {student.maxScore.toFixed(1)}%
                  </div>
                </div>
                <div className="student-score-badge">
                  {student.avgScore.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Analytics;








