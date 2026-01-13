import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import ClassCard from './ClassCard';
import './ClassManagement.css';

function ClassManagement({ userRole, currentUserId }) {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [allTeachers, setAllTeachers] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    selectedBoard: null,
    selectedTeachers: [],
    selectedStudents: [],
    selectedSubjects: []
  });

  // Available boards (matching BoardSelector)
  const boards = [
    { id: 'cambridge-o-level', name: 'Cambridge O-Level', icon: '📘', description: 'Cambridge Ordinary Level examinations' },
    { id: 'cambridge-igcse', name: 'Cambridge IGCSE', icon: '📗', description: 'Cambridge International General Certificate of Secondary Education' },
    { id: 'cambridge-a-level', name: 'Cambridge A-Level', icon: '📙', description: 'Cambridge Advanced Level examinations' },
    { id: 'sindh-board-ix', name: 'Sindh Board IX', icon: '📕', description: 'Sindh Board Class 9 examinations' },
    { id: 'sindh-board-x', name: 'Sindh Board X', icon: '📕', description: 'Sindh Board Class 10 examinations' },
    { id: 'sindh-board-xi', name: 'Sindh Board XI', icon: '📕', description: 'Sindh Board Class 11 examinations' },
    { id: 'akueb-ix', name: 'AKUEB IX', icon: '📓', description: 'Aga Khan University Examination Board Class 9' },
    { id: 'akueb-x', name: 'AKUEB X', icon: '📓', description: 'Aga Khan University Examination Board Class 10' },
    { id: 'akueb-xi', name: 'AKUEB XI', icon: '📓', description: 'Aga Khan University Examination Board Class 11' },
    { id: 'akueb-xii', name: 'AKUEB XII', icon: '📓', description: 'Aga Khan University Examination Board Class 12' },
  ];

  useEffect(() => {
    loadClasses();
    loadTeachers();
    loadStudents();
    loadSubjects();
  }, []);

  const loadClasses = async () => {
    try {
      setLoading(true);
      
      // For teachers, only show classes they created or are assigned to
      let query = supabase
        .from('classes')
        .select('*')
        .order('created_at', { ascending: false });

      // If teacher, filter to only their classes
      if (userRole === 'teacher') {
        // Get classes where teacher is assigned or created
        const { data: teacherClasses } = await supabase
          .from('class_teachers')
          .select('class_id')
          .eq('teacher_id', currentUserId);

        if (teacherClasses && teacherClasses.length > 0) {
          const classIds = teacherClasses.map(tc => tc.class_id);
          const { data: createdClasses } = await supabase
            .from('classes')
            .select('id')
            .eq('created_by', currentUserId);

          const allClassIds = [
            ...new Set([
              ...classIds,
              ...(createdClasses?.map(c => c.id) || [])
            ])
          ];

          if (allClassIds.length > 0) {
            query = query.in('id', allClassIds);
          } else {
            // No classes for this teacher
            setClasses([]);
            setLoading(false);
            return;
          }
        } else {
          // Check if teacher created any classes
          const { data: createdClasses } = await supabase
            .from('classes')
            .select('*')
            .eq('created_by', currentUserId);

          setClasses(createdClasses || []);
          setLoading(false);
          return;
        }
      }

      const { data, error } = await query;

      if (error) throw error;

      // Load related data for each class
      if (data) {
        const classesWithDetails = await Promise.all(
          data.map(async (cls) => {
            const [teachers, students, subjects] = await Promise.all([
              supabase.from('class_teachers').select('teacher_id').eq('class_id', cls.id),
              supabase.from('class_students').select('student_id').eq('class_id', cls.id),
              supabase.from('class_subjects').select('subject_code, subject_name').eq('class_id', cls.id)
            ]);

            // Get teacher and student details
            const teacherIds = teachers.data?.map(t => t.teacher_id) || [];
            const studentIds = students.data?.map(s => s.student_id) || [];

            const [teacherDetails, studentDetails] = await Promise.all([
              teacherIds.length > 0
                ? supabase.from('user_profiles').select('id, full_name, email').in('id', teacherIds)
                : { data: [] },
              studentIds.length > 0
                ? supabase.from('user_profiles').select('id, full_name, email').in('id', studentIds)
                : { data: [] }
            ]);

            return {
              ...cls,
              teachers: teachers.data || [],
              teachersDetails: teacherDetails.data || [],
              students: students.data || [],
              studentsDetails: studentDetails.data || [],
              subjects: subjects.data || []
            };
          })
        );

        setClasses(classesWithDetails);
      }
    } catch (error) {
      console.error('Error loading classes:', error);
      setMessage({ type: 'error', text: 'Failed to load classes' });
    } finally {
      setLoading(false);
    }
  };

  const loadTeachers = async () => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('id, full_name, email')
        .eq('role', 'teacher')
        .eq('disabled', false)
        .order('full_name');

      if (error) throw error;
      setAllTeachers(data || []);
    } catch (error) {
      console.error('Error loading teachers:', error);
    }
  };

  const loadStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('id, full_name, email')
        .eq('role', 'student')
        .eq('disabled', false)
        .order('full_name');

      if (error) throw error;
      setAllStudents(data || []);
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const getSubjectsByBoard = (boardId) => {
    const allSubjects = [
      // Cambridge O-Level
      { subject_code: '1123', subject_name: 'English', board: 'cambridge-o-level' },
      { subject_code: '5070', subject_name: 'Chemistry', board: 'cambridge-o-level' },
      { subject_code: '5054', subject_name: 'Physics', board: 'cambridge-o-level' },
      { subject_code: '2281', subject_name: 'Economics', board: 'cambridge-o-level' },
      { subject_code: '7707', subject_name: 'Accounting', board: 'cambridge-o-level' },
      { subject_code: '4037', subject_name: 'Add-Maths', board: 'cambridge-o-level' },
      { subject_code: '4024', subject_name: 'Mathematics', board: 'cambridge-o-level' },
      { subject_code: '5090', subject_name: 'Biology', board: 'cambridge-o-level' },
      { subject_code: '2210', subject_name: 'Computer', board: 'cambridge-o-level' },
      { subject_code: '2059', subject_name: 'Pakistan Studies', board: 'cambridge-o-level' },
      
      // Cambridge IGCSE
      { subject_code: '0452', subject_name: 'Accounting', board: 'cambridge-igcse' },
      { subject_code: '0610', subject_name: 'Biology', board: 'cambridge-igcse' },
      { subject_code: '0455', subject_name: 'Economics', board: 'cambridge-igcse' },
      { subject_code: '0625', subject_name: 'Physics', board: 'cambridge-igcse' },
      { subject_code: '0620', subject_name: 'Chemistry', board: 'cambridge-igcse' },
      { subject_code: '0478', subject_name: 'Computer', board: 'cambridge-igcse' },
      
      // Sindh Board Class IX
      { subject_code: 'SBIX-401', subject_name: 'English (Sindh IX)', board: 'sindh-board-ix' },
      { subject_code: 'SBIX-501', subject_name: 'Physics (Sindh IX)', board: 'sindh-board-ix' },
      
      // Sindh Board Class X
      { subject_code: '402', subject_name: 'English Grammar (Sindh X)', board: 'sindh-board-x' },
      { subject_code: 'SBPX-501', subject_name: 'Physics (Sindh X)', board: 'sindh-board-x' },
      
      // Sindh Board Class XI
      { subject_code: 'SBXI-401', subject_name: 'English (Sindh XI)', board: 'sindh-board-xi' },
      { subject_code: 'SBXI-501', subject_name: 'Physics (Sindh XI)', board: 'sindh-board-xi' },
      
      // AKUEB subjects (add more as needed)
      { subject_code: 'AKIX-401', subject_name: 'English (AKUEB IX)', board: 'akueb-ix' },
      { subject_code: 'AKX-401', subject_name: 'English (AKUEB X)', board: 'akueb-x' },
      { subject_code: 'AKXI-401', subject_name: 'English (AKUEB XI)', board: 'akueb-xi' },
      { subject_code: 'AKXII-401', subject_name: 'English (AKUEB XII)', board: 'akueb-xii' },
    ];

    if (!boardId) {
      return allSubjects;
    }

    return allSubjects.filter(subject => subject.board === boardId);
  };

  const loadSubjects = () => {
    // Subjects will be filtered based on selected board
    if (formData.selectedBoard) {
      const filtered = getSubjectsByBoard(formData.selectedBoard);
      setAllSubjects(filtered);
    } else {
      setAllSubjects([]);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, [formData.selectedBoard]);

  const handleCreate = () => {
    setFormData({
      name: '',
      description: '',
      selectedBoard: null,
      selectedTeachers: [],
      selectedStudents: [],
      selectedSubjects: []
    });
    setEditingClass(null);
    setShowCreateForm(true);
    setMessage({ type: '', text: '' });
  };

  const handleEdit = async (cls) => {
    // Determine board from subjects
    let detectedBoard = null;
    if (cls.subjects && cls.subjects.length > 0) {
      const firstSubject = cls.subjects[0];
      // Try to detect board from subject code
      const allSubjects = getSubjectsByBoard(null);
      const subjectInfo = allSubjects.find(s => s.subject_code === firstSubject.subject_code);
      if (subjectInfo) {
        detectedBoard = subjectInfo.board;
      }
    }

    setFormData({
      name: cls.name,
      description: cls.description || '',
      selectedBoard: detectedBoard,
      selectedTeachers: cls.teachers.map(t => t.teacher_id),
      selectedStudents: cls.students.map(s => s.student_id),
      selectedSubjects: cls.subjects.map(s => s.subject_code)
    });
    setEditingClass(cls);
    setShowCreateForm(true);
    setMessage({ type: '', text: '' });
    
    // Load subjects for detected board
    if (detectedBoard) {
      const filtered = getSubjectsByBoard(detectedBoard);
      setAllSubjects(filtered);
    }
  };

  const handleDelete = async (classId) => {
    if (!window.confirm('Are you sure you want to delete this class? This will remove all student and teacher assignments.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('classes')
        .delete()
        .eq('id', classId);

      if (error) throw error;

      setMessage({ type: 'success', text: 'Class deleted successfully!' });
      loadClasses();
    } catch (error) {
      console.error('Error deleting class:', error);
      setMessage({ type: 'error', text: 'Failed to delete class' });
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      setMessage({ type: 'error', text: 'Class name is required' });
      return;
    }

    if (!formData.selectedBoard) {
      setMessage({ type: 'error', text: 'Please select a board' });
      return;
    }

    if (formData.selectedSubjects.length === 0) {
      setMessage({ type: 'error', text: 'Please select at least one subject' });
      return;
    }

    try {
      setLoading(true);
      setMessage({ type: '', text: '' });

      let classId;

      if (editingClass) {
        // Update existing class
        const { data, error } = await supabase
          .from('classes')
          .update({
            name: formData.name,
            description: formData.description,
            updated_at: new Date().toISOString()
          })
          .eq('id', editingClass.id)
          .select()
          .single();

        if (error) throw error;
        classId = editingClass.id;

        // Delete existing relationships
        await Promise.all([
          supabase.from('class_teachers').delete().eq('class_id', classId),
          supabase.from('class_students').delete().eq('class_id', classId),
          supabase.from('class_subjects').delete().eq('class_id', classId)
        ]);
      } else {
        // Create new class
        const { data, error } = await supabase
          .from('classes')
          .insert({
            name: formData.name,
            description: formData.description,
            created_by: currentUserId
          })
          .select()
          .single();

        if (error) throw error;
        classId = data.id;
      }

      // Insert new relationships
      const insertPromises = [];

      // Insert teachers
      if (formData.selectedTeachers.length > 0) {
        insertPromises.push(
          supabase.from('class_teachers').insert(
            formData.selectedTeachers.map(teacherId => ({
              class_id: classId,
              teacher_id: teacherId
            }))
          )
        );
      }

      // Insert students
      if (formData.selectedStudents.length > 0) {
        insertPromises.push(
          supabase.from('class_students').insert(
            formData.selectedStudents.map(studentId => ({
              class_id: classId,
              student_id: studentId
            }))
          )
        );
      }

      // Insert subjects
      if (formData.selectedSubjects.length > 0) {
        const subjectData = formData.selectedSubjects.map(subjectCode => {
          const subject = allSubjects.find(s => s.subject_code === subjectCode);
          return {
            class_id: classId,
            subject_code: subjectCode,
            subject_name: subject?.subject_name || subjectCode
          };
        });
        insertPromises.push(supabase.from('class_subjects').insert(subjectData));
      }

      await Promise.all(insertPromises);

      setMessage({ type: 'success', text: editingClass ? 'Class updated successfully!' : 'Class created successfully!' });
      setShowCreateForm(false);
      setEditingClass(null);
      loadClasses();
    } catch (error) {
      console.error('Error saving class:', error);
      setMessage({ type: 'error', text: error.message || 'Failed to save class' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setShowCreateForm(false);
    setEditingClass(null);
    setFormData({
      name: '',
      description: '',
      selectedBoard: null,
      selectedTeachers: [],
      selectedStudents: [],
      selectedSubjects: []
    });
    setAllSubjects([]);
    setMessage({ type: '', text: '' });
  };

  if (loading && classes.length === 0) {
    return <div className="class-management loading">Loading classes...</div>;
  }

  return (
    <div className="class-management">
      <div className="class-management-header">
        <h2>📚 Class Management</h2>
        {(userRole === 'admin' || userRole === 'teacher') && (
          <button className="btn btn-primary" onClick={handleCreate}>
            + Create New Class
          </button>
        )}
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {showCreateForm && (
        <div className="class-form-overlay">
          <div className="class-form">
            <h3>{editingClass ? 'Edit Class' : 'Create New Class'}</h3>
            
            <div className="form-group">
              <label>Class Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Class A - Physics"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Optional description..."
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Select Board *</label>
              <div className="board-selection">
                {boards.map(board => (
                  <button
                    key={board.id}
                    type="button"
                    className={`board-option ${formData.selectedBoard === board.id ? 'selected' : ''}`}
                    onClick={() => {
                      setFormData({
                        ...formData,
                        selectedBoard: board.id,
                        selectedSubjects: [] // Clear subjects when board changes
                      });
                    }}
                  >
                    <span className="board-icon">{board.icon}</span>
                    <span className="board-name">{board.name}</span>
                  </button>
                ))}
              </div>
              {!formData.selectedBoard && (
                <p className="form-hint">Please select a board to view available subjects</p>
              )}
            </div>

            {formData.selectedBoard && (
              <div className="form-group">
                <label>Select Subjects *</label>
                {allSubjects.length === 0 ? (
                  <p className="form-hint">No subjects available for this board</p>
                ) : (
                  <div className="checkbox-group">
                    {allSubjects.map(subject => (
                      <label key={subject.subject_code} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={formData.selectedSubjects.includes(subject.subject_code)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({
                                ...formData,
                                selectedSubjects: [...formData.selectedSubjects, subject.subject_code]
                              });
                            } else {
                              setFormData({
                                ...formData,
                                selectedSubjects: formData.selectedSubjects.filter(s => s !== subject.subject_code)
                              });
                            }
                          }}
                        />
                        <span className="subject-code">{subject.subject_code}</span>
                        <span className="subject-name">{subject.subject_name}</span>
                      </label>
                    ))}
                  </div>
                )}
                {formData.selectedSubjects.length > 0 && (
                  <p className="selected-count">
                    {formData.selectedSubjects.length} subject{formData.selectedSubjects.length !== 1 ? 's' : ''} selected
                  </p>
                )}
              </div>
            )}

            <div className="form-group">
              <label>Assign Teachers</label>
              <div className="checkbox-group">
                {allTeachers.map(teacher => (
                  <label key={teacher.id} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.selectedTeachers.includes(teacher.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            selectedTeachers: [...formData.selectedTeachers, teacher.id]
                          });
                        } else {
                          setFormData({
                            ...formData,
                            selectedTeachers: formData.selectedTeachers.filter(t => t !== teacher.id)
                          });
                        }
                      }}
                    />
                    {teacher.full_name || teacher.email}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Enroll Students</label>
              <div className="checkbox-group">
                {allStudents.map(student => (
                  <label key={student.id} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.selectedStudents.includes(student.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            selectedStudents: [...formData.selectedStudents, student.id]
                          });
                        } else {
                          setFormData({
                            ...formData,
                            selectedStudents: formData.selectedStudents.filter(s => s !== student.id)
                          });
                        }
                      }}
                    />
                    {student.full_name || student.email}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleSave}>
                {editingClass ? 'Update' : 'Create'} Class
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="classes-list">
        {classes.length === 0 ? (
          <p className="no-classes">No classes found. Create your first class!</p>
        ) : (
          classes.map(cls => (
            <ClassCard
              key={cls.id}
              cls={cls}
              userRole={userRole}
              currentUserId={currentUserId}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onReload={loadClasses}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ClassManagement;





