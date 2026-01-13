import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import './UserManagement.css';

function UserManagement({ users, onUpdate }) {
  const [editingUser, setEditingUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [formData, setFormData] = useState({
    role: '',
    disabled: false,
    assignedTeacher: null
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Get current user and check if Super Admin
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          
          if (profile) {
            setCurrentUser(profile);
            setIsSuperAdmin(profile.is_super_admin === true);
          }
        }
      } catch (error) {
        console.error('Error loading current user:', error);
      }
    };
    getCurrentUser();
  }, []);

  // Get all teachers for assignment dropdown
  const teachers = users.filter(u => u.role === 'teacher');

  const handleEdit = (user) => {
    // Super Admin can edit anyone, including other Super Admins
    // Regular Admins cannot edit Super Admins
    if (user.is_super_admin && !isSuperAdmin) {
      setMessage({ 
        type: 'error', 
        text: 'Only Super Admin can edit other Super Admins. You do not have permission.' 
      });
      return;
    }

    setEditingUser(user.id);
    setFormData({
      role: user.role || 'student',
      disabled: user.disabled || false,
      assignedTeacher: user.assigned_teacher_id || null
    });
    setMessage({ type: '', text: '' });
  };

  const handleCancel = () => {
    setEditingUser(null);
    setFormData({ role: '', disabled: false, assignedTeacher: null });
    setMessage({ type: '', text: '' });
  };

  const handleSave = async (userId) => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Check if trying to promote to admin - only Super Admin can do this
      if (formData.role === 'admin' && !isSuperAdmin) {
        setMessage({ 
          type: 'error', 
          text: 'Only Super Admin can promote users to Admin role. You do not have permission.' 
        });
        setLoading(false);
        return;
      }

      // Super Admin can promote users to Super Admin (by setting role to admin and is_super_admin)
      // Regular Admins cannot create Super Admin
      const userBeingEdited = users.find(u => u.id === userId);
      const isEditingSuperAdmin = userBeingEdited && userBeingEdited.is_super_admin;

      if (formData.role === 'admin' && !isSuperAdmin && isEditingSuperAdmin) {
        // Regular admin trying to modify Super Admin - blocked
        setMessage({ 
          type: 'error', 
          text: 'Only Super Admin can modify Super Admin users.' 
        });
        setLoading(false);
        return;
      }

      const updates = {
        role: formData.role,
        disabled: formData.disabled,
        updated_at: new Date().toISOString()
      };

      // Super Admin can create other Super Admins by setting is_super_admin = true
      // Regular Admins can only create regular admins (is_super_admin = false)
      if (formData.role === 'admin') {
        if (isSuperAdmin) {
          // Super Admin is promoting to admin
          // Check if they want to make it a Super Admin (if editing existing Super Admin, keep it as Super Admin)
          if (isEditingSuperAdmin) {
            // Keeping as Super Admin
            updates.is_super_admin = true;
          } else {
            // Creating new admin - ask if Super Admin (for now, default to false unless explicitly set)
            // You can add a checkbox in the UI later if needed
            updates.is_super_admin = false;
          }
        } else {
          // Regular admin creating admin - always false
          updates.is_super_admin = false;
        }
      } else {
        // Removing admin role - also remove Super Admin status
        updates.is_super_admin = false;
      }

      // Only add assigned_teacher_id if user is a student and teacher is selected
      if (formData.role === 'student' && formData.assignedTeacher) {
        updates.assigned_teacher_id = formData.assignedTeacher;
      } else {
        updates.assigned_teacher_id = null;
      }

      const { error } = await supabase
        .from('user_profiles')
        .update(updates)
        .eq('id', userId);

      if (error) throw error;

      setMessage({ type: 'success', text: 'User updated successfully!' });
      setEditingUser(null);
      
      // Refresh the users list
      if (onUpdate) {
        setTimeout(() => {
          onUpdate();
        }, 1000);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setMessage({ type: 'error', text: error.message || 'Failed to update user' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-management">
      <h2>👥 User Management</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="users-table">
        <div className="table-header">
          <div className="col-name">Name / Email</div>
          <div className="col-role">Role</div>
          <div className="col-status">Status</div>
          <div className="col-teacher">Assigned Teacher</div>
          <div className="col-actions">Actions</div>
        </div>

        <div className="table-body">
          {users.map((user) => (
            <div key={user.id} className={`user-row ${user.disabled ? 'disabled' : ''}`}>
              {editingUser === user.id ? (
                // Edit Mode
                <div className="edit-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor={`role-select-${editingUser}`}>Role:</label>
                      <select
                        id={`role-select-${editingUser}`}
                        name={`role-${editingUser}`}
                        autoComplete="off"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        disabled={loading}
                      >
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                        {isSuperAdmin ? (
                          <option value="admin">Admin</option>
                        ) : (
                          // Regular Admin can still see admin option but will be blocked on save
                          users.find(u => u.id === editingUser)?.role === 'admin' && (
                            <option value="admin">Admin</option>
                          )
                        )}
                      </select>
                      {formData.role === 'admin' && !isSuperAdmin && (
                        <small style={{ color: '#f56565', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                          ⚠️ Only Super Admin can create or modify Admin users
                        </small>
                      )}
                      {isSuperAdmin && formData.role === 'admin' && users.find(u => u.id === editingUser)?.is_super_admin && (
                        <small style={{ color: '#48bb78', fontSize: '0.85rem', marginTop: '5px', display: 'block' }}>
                          ✅ You can modify Super Admin users
                        </small>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor={`disabled-checkbox-${editingUser}`}>
                        <input
                          type="checkbox"
                          id={`disabled-checkbox-${editingUser}`}
                          name={`disabled-${editingUser}`}
                          autoComplete="off"
                          checked={formData.disabled}
                          onChange={(e) => setFormData({ ...formData, disabled: e.target.checked })}
                          disabled={loading}
                        />
                        Disable/Ban User
                      </label>
                    </div>
                  </div>

                  {formData.role === 'student' && teachers.length > 0 && (
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor={`teacher-select-${editingUser}`}>Assign Teacher:</label>
                        <select
                          id={`teacher-select-${editingUser}`}
                          name={`teacher-${editingUser}`}
                          autoComplete="off"
                          value={formData.assignedTeacher || ''}
                          onChange={(e) => setFormData({ ...formData, assignedTeacher: e.target.value || null })}
                          disabled={loading}
                        >
                          <option value="">No teacher assigned</option>
                          {teachers.map(teacher => (
                            <option key={teacher.id} value={teacher.id}>
                              {teacher.full_name || teacher.email}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="form-actions">
                    <button
                      className="btn btn-success"
                      onClick={() => handleSave(user.id)}
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={handleCancel}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // View Mode
                <>
                  <div className="col-name">
                    <strong>{user.full_name || 'No name'}</strong>
                    <span className="user-email">{user.email}</span>
                  </div>
                  <div className="col-role">
                    <span className={`role-badge ${user.role} ${user.is_super_admin ? 'super-admin' : ''}`}>
                      {user.is_super_admin 
                        ? '👑 Super Admin' 
                        : user.role?.charAt(0).toUpperCase() + user.role?.slice(1) || 'Student'}
                    </span>
                  </div>
                  <div className="col-status">
                    {user.disabled ? (
                      <span className="status-badge banned">Banned</span>
                    ) : (
                      <span className="status-badge active">Active</span>
                    )}
                  </div>
                  <div className="col-teacher">
                    {user.assigned_teacher_id ? (
                      <span className="teacher-assigned">
                        {teachers.find(t => t.id === user.assigned_teacher_id)?.full_name || 'Teacher'}
                      </span>
                    ) : (
                      <span className="teacher-unassigned">-</span>
                    )}
                  </div>
                  <div className="col-actions">
                    {user.is_super_admin && !isSuperAdmin ? (
                      <span style={{ color: '#718096', fontSize: '0.85rem', fontStyle: 'italic' }}>
                        Protected
                      </span>
                    ) : (
                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserManagement;

