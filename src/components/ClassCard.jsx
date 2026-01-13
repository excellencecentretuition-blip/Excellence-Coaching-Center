import React, { useState } from 'react';
import { supabase } from '../utils/supabase';
import './ClassManagement.css';

function ClassCard({ cls, userRole, currentUserId, onEdit, onDelete, onReload }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [removing, setRemoving] = useState(false);

  const handleRemoveTeacher = async (teacherId, teacherName) => {
    if (!window.confirm(`Remove ${teacherName} from this class?`)) return;
    
    setRemoving(true);
    try {
      const { error } = await supabase
        .from('class_teachers')
        .delete()
        .eq('class_id', cls.id)
        .eq('teacher_id', teacherId);
      
      if (error) throw error;
      onReload();
    } catch (err) {
      console.error('Error removing teacher:', err);
      alert('Failed to remove teacher');
    } finally {
      setRemoving(false);
    }
  };

  const handleRemoveStudent = async (studentId, studentName) => {
    if (!window.confirm(`Remove ${studentName} from this class?`)) return;
    
    setRemoving(true);
    try {
      const { error } = await supabase
        .from('class_students')
        .delete()
        .eq('class_id', cls.id)
        .eq('student_id', studentId);
      
      if (error) throw error;
      onReload();
    } catch (err) {
      console.error('Error removing student:', err);
      alert('Failed to remove student');
    } finally {
      setRemoving(false);
    }
  };

  const canManage = userRole === 'admin' || cls.created_by === currentUserId;

  return (
    <div className="class-card">
      <div className="class-card-header">
        <h3>{cls.name}</h3>
        {canManage && (
          <div className="class-actions">
            <button className="btn-icon" onClick={() => onEdit(cls)} title="Edit">
              ✏️
            </button>
            <button className="btn-icon" onClick={() => onDelete(cls.id)} title="Delete">
              🗑️
            </button>
          </div>
        )}
      </div>
      
      {cls.description && <p className="class-description">{cls.description}</p>}
      
      <div className="class-details">
        <div className="class-detail-item">
          <strong>Subjects:</strong>
          <span>
            {cls.subjects && cls.subjects.length > 0
              ? cls.subjects.map(s => `${s.subject_code} - ${s.subject_name}`).join(', ')
              : 'No subjects assigned'}
          </span>
        </div>
        <div className="class-detail-item">
          <strong>Teachers:</strong>
          <span>
            {cls.teachersDetails?.length || cls.teachers?.length || 0} teacher(s)
          </span>
        </div>
        <div className="class-detail-item">
          <strong>Students:</strong>
          <span>
            {cls.studentsDetails?.length || cls.students?.length || 0} student(s)
          </span>
        </div>
        {cls.created_at && (
          <div className="class-detail-item">
            <strong>Created:</strong>
            <span>{new Date(cls.created_at).toLocaleDateString()}</span>
          </div>
        )}
      </div>
      
      <div className="class-expandable-section">
        <button 
          className="btn-expand"
          onClick={() => setIsExpanded(!isExpanded)}
          disabled={removing}
        >
          {isExpanded ? 'Hide Details ▲' : 'View Details ▼'}
        </button>
        
        {isExpanded && (
          <div className="class-expanded-details">
            {cls.teachersDetails && cls.teachersDetails.length > 0 && (
              <div className="expanded-list">
                <strong>Teachers ({cls.teachersDetails.length}):</strong>
                <ul>
                  {cls.teachersDetails.map((teacher) => (
                    <li key={teacher.id}>
                      <span>{teacher.full_name || teacher.email}</span>
                      {canManage && (
                        <button
                          className="btn-remove-small"
                          onClick={() => handleRemoveTeacher(teacher.id, teacher.full_name || teacher.email)}
                          disabled={removing}
                          title="Remove teacher"
                        >
                          ×
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {cls.studentsDetails && cls.studentsDetails.length > 0 && (
              <div className="expanded-list">
                <strong>Students ({cls.studentsDetails.length}):</strong>
                <ul>
                  {cls.studentsDetails.map((student) => (
                    <li key={student.id}>
                      <span>{student.full_name || student.email}</span>
                      {canManage && (
                        <button
                          className="btn-remove-small"
                          onClick={() => handleRemoveStudent(student.id, student.full_name || student.email)}
                          disabled={removing}
                          title="Remove student"
                        >
                          ×
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {(!cls.teachersDetails || cls.teachersDetails.length === 0) && 
             (!cls.studentsDetails || cls.studentsDetails.length === 0) && (
              <p className="no-details">No details available</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ClassCard;

