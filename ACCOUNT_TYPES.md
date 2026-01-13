# 👥 Account Types in Excellence Tuition LMS

## Currently Implemented Account Types

### 1. **Student** 👨‍🎓
- **Default role** if none specified
- **What they can do:**
  - Take MCQ papers
  - Complete English reading exercises
  - View their own results
  - See their personal dashboard stats:
    - Total Attempts
    - Average Score
    - Completed Papers
    - Study Time
    - System Usage

### 2. **Teacher** 👨‍🏫
- **Can be selected during signup**
- **Currently has same access as Student**
- **Planned features (not yet implemented):**
  - View all students' results
  - Class-wide analytics
  - Export reports
  - Student performance analysis

### 3. **Admin** 👨‍💼
- **Mentioned in documentation but not in signup form**
- **Would need to be manually assigned in database**
- **Planned features (not yet implemented):**
  - System-wide analytics
  - User management
  - Platform administration
  - All teacher features

---

## Current Implementation Status

### ✅ **What's Working:**
- Users can select "Student" or "Teacher" during signup
- Role is saved to `user_profiles` table in database
- Role can be retrieved from user profile
- Default role is "student" if not specified

### ❌ **What's Not Implemented:**
- Role-based access control (all users see same interface)
- Teacher dashboard (to view all students)
- Admin dashboard (system management)
- Different UI/features based on role

---

## Database Structure

### `user_profiles` Table:
```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  full_name VARCHAR(255),
  email VARCHAR(255),
  role VARCHAR(20), -- 'student', 'teacher', 'admin'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## Signup Form Options

Currently, users can choose:
- ✅ Student
- ✅ Teacher
- ❌ Admin (not available in signup - must be assigned manually)

---

## Future Implementation Needed

### For Teacher Role:
1. Create Teacher Dashboard component
2. Query all student attempts (not just own)
3. Show class statistics
4. Export functionality
5. Student list with performance metrics

### For Admin Role:
1. Create Admin Dashboard component
2. User management interface
3. System-wide analytics
4. Platform settings
5. All teacher features + more

### Role-Based Access Control:
1. Check user role on login
2. Route to appropriate dashboard
3. Hide/show features based on role
4. API permissions based on role

---

## Summary

**Account Types Defined:** 3 (Student, Teacher, Admin)  
**Available in Signup:** 2 (Student, Teacher)  
**Fully Functional:** 1 (Student - all features work, but same as Teacher currently)  
**Role-Based Features:** 0 (all users see same interface)








