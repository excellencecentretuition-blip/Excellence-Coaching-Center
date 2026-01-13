# ⚡ Quick Reference Guide - Excellence Tuition Centre LMS

## 🚀 Quick Start

1. **Start Server:**
   ```bash
   npm run dev
   ```

2. **Access App:**
   - Open `http://localhost:3001` (or port shown)

3. **First Time Setup:**
   - Run `DATABASE_SETUP.sql` in Supabase
   - Sign up with email/password
   - Select role: Student/Teacher/Admin

---

## 📋 Feature Checklist

### ✅ Authentication
- [x] Signup with role selection
- [x] Login with email/password
- [x] Password reset via email
- [x] Auto-logout (3 min inactivity)
- [x] Session persistence

### ✅ Student Features
- [x] 13 subjects available
- [x] MCQ paper taking (40 questions)
- [x] English reading comprehension
- [x] Personal results viewing
- [x] Statistics dashboard
- [x] Study time tracking
- [x] System usage tracking

### ✅ Teacher Features
- [x] View all student attempts
- [x] Class statistics
- [x] Student list
- [x] Recent attempts monitoring

### ✅ Admin Features
- [x] System-wide statistics
- [x] User management view
- [x] Platform analytics
- [x] Activity monitoring

---

## 🎯 User Roles Quick Guide

| Role | Dashboard | Can Access |
|------|-----------|------------|
| **Student** | Subject Selector + Stats | Own papers, own results |
| **Teacher** | Teacher Dashboard | All students' data, analytics |
| **Admin** | Admin Dashboard | All users, system stats |

---

## 📁 Key Files Location

```
Important Files:
├── src/App.jsx                    ← Main routing logic
├── src/components/SubjectSelector.jsx  ← Student dashboard
├── src/components/TeacherDashboard.jsx ← Teacher view
├── src/components/AdminDashboard.jsx   ← Admin view
├── src/utils/saveAttempt.js       ← Result saving
├── src/utils/sessionTracker.js    ← Time tracking
├── src/utils/inactivityTracker.js ← Auto-logout
└── src/contexts/AuthContext.jsx   ← Authentication
```

---

## 🔧 Common Tasks

### **Add New Subject:**
1. Create processor file: `src/utils/[Subject]Processor.js`
2. Extend `SubjectPDFProcessor`
3. Add papers to `this.papers`
4. Add marking schemes to `this.realMarkingSchemes`
5. Import in `App.jsx`
6. Add to `getProcessorForSubject()`
7. Add to `needsPaperTypeSelector()` if needed
8. Add to `SubjectSelector.jsx` defaultSubjects

### **Modify Dashboard Stats:**
- Edit: `src/components/SubjectSelector.jsx` → `loadStats()`

### **Change Auto-Logout Time:**
- Edit: `src/utils/inactivityTracker.js` → `inactivityDuration`

### **Add New Role:**
1. Add option in `Signup.jsx`
2. Create dashboard component
3. Add routing in `App.jsx`
4. Update database schema

---

## 🐛 Troubleshooting

### **Results Not Saving:**
1. Check browser console for errors
2. Run `testDatabase()` in console
3. Verify `student_attempts` table exists
4. Check RLS policies in Supabase

### **Dashboard Shows Zeros:**
- Normal if no attempts yet
- Complete a paper and refresh
- Check database for saved attempts

### **Auto-Logout Not Working:**
- Check browser console
- Verify `inactivityTracker.js` is imported
- Check if user is logged in

### **PDF Not Loading:**
- Verify PDF file exists in `public/` folder
- Check path in processor file
- Check browser console for 404 errors

---

## 📊 Database Queries Reference

### **Get Student Attempts:**
```sql
SELECT * FROM student_attempts
WHERE user_id = 'user-uuid'
ORDER BY submitted_at DESC;
```

### **Get All Attempts (Teacher/Admin):**
```sql
SELECT * FROM student_attempts
ORDER BY submitted_at DESC
LIMIT 50;
```

### **Get User Profile:**
```sql
SELECT * FROM user_profiles
WHERE id = 'user-uuid';
```

### **Calculate Average Score:**
```sql
SELECT AVG(percentage) as avg_score
FROM student_attempts
WHERE user_id = 'user-uuid';
```

---

## 🎨 Styling Guide

### **Color Scheme:**
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Purple gradient end)
- Success: `#48bb78` (Green)
- Warning: `#ed8936` (Orange)
- Error: `#f56565` (Red)
- Text: `#2d3748` (Dark gray)
- Background: `#f7fafc` (Light gray)

### **Component Styles:**
- Cards: White background, shadow, rounded corners
- Buttons: Gradient or solid with hover effects
- Headers: Gradient backgrounds
- Forms: Clean inputs with focus states

---

## 📝 Code Patterns

### **Creating New Component:**
```jsx
import React from 'react';
import './ComponentName.css';

function ComponentName({ prop1, prop2 }) {
  const [state, setState] = React.useState(null);
  
  return (
    <div className="component-name">
      {/* Component content */}
    </div>
  );
}

export default ComponentName;
```

### **Creating New Processor:**
```javascript
import SubjectPDFProcessor from './SubjectPDFProcessor';

class NewSubjectProcessor extends SubjectPDFProcessor {
  constructor() {
    super('SUBJECT_CODE', 'Subject Name');
    this.addPapers();
  }
  
  addPapers() {
    this.papers = {
      'paper-id': {
        questionPaper: '/path/to/qp.pdf',
        markingScheme: '/path/to/ms.pdf',
        year: 2025,
        session: 'Summer',
        title: 'Paper Title',
        code: 'SUBJECT_CODE',
        paperNumber: 1
      }
    };
    
    this.realMarkingSchemes = {
      'paper-id': {
        1: 'A', 2: 'B', ... // 40 answers
      }
    };
  }
}

export default NewSubjectProcessor;
```

---

## 🔐 Security Checklist

- [x] Password hashing (Supabase)
- [x] Email verification
- [x] Session management
- [x] Row Level Security (RLS)
- [x] Auto-logout on inactivity
- [x] Input validation
- [x] Error handling

---

## 📱 Responsive Design

### **Breakpoints:**
- Desktop: > 768px
- Tablet: 480px - 768px
- Mobile: < 480px

### **Features:**
- Flexible grid layouts
- Responsive font sizes
- Mobile-friendly dropdowns
- Touch-optimized buttons

---

## 🚨 Important Notes

1. **PDF Files:** Must be in `public/` folder
2. **Database:** Must run setup SQL first
3. **Roles:** Teacher/Admin see different dashboards
4. **Stats:** Auto-refresh every 5 seconds
5. **Session:** Tracks time in localStorage
6. **Logout:** Saves session time before logging out

---

## 📞 Support Information

- **Documentation:** See `COMPLETE_PROGRAM_DOCUMENTATION.md`
- **Technical Details:** See `TECHNICAL_ARCHITECTURE.md`
- **Tracking System:** See `TRACKING_SYSTEM_DOCUMENTATION.md`
- **Database Setup:** See `DATABASE_SETUP.sql`

---

## 🎓 Subject Codes Reference

| Code | Subject | Type |
|------|---------|------|
| 1123 | English | O-Level |
| 5070 | Chemistry | O-Level |
| 5054 | Physics | O-Level |
| 2281 | Economics | O-Level |
| 7707 | Accounting | O-Level |
| 4037 | Add-Maths | O-Level |
| 5090 | Biology | O-Level |
| 0452 | Accounting | IGCSE |
| 0610 | Biology | IGCSE |
| 0455 | Economics | IGCSE |
| 0625 | Physics | IGCSE |
| 2210 | Computer | O-Level |
| 0478 | Computer | IGCSE |

---

This quick reference guide provides essential information for developers and users.








