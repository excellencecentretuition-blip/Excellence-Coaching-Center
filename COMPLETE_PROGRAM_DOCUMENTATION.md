# 📚 Excellence Tuition Centre LMS - Complete Program Documentation

## 🎯 Project Overview

**Excellence Tuition Centre LMS** is a comprehensive Learning Management System designed for Cambridge O-Level and IGCSE exam preparation. The system supports multiple subjects, tracks student progress, and provides role-based dashboards for students, teachers, and administrators.

**Version:** 1.0.0  
**Technology Stack:** React.js, Vite, Supabase  
**Author:** Adeel Kapasi

---

## 📁 Project Structure

```
Excellence Tuition Centre LMS/
├── public/
│   ├── Chemistry MCQ PP/          # Chemistry PDF papers
│   ├── Physics MCQ PP/            # Physics PDF papers
│   ├── Computer 2210 MCQ PP/      # Computer Science papers
│   └── [Other Subject Folders]/
│
├── src/
│   ├── components/
│   │   ├── AdminDashboard.jsx     # Admin dashboard
│   │   ├── AdminDashboard.css
│   │   ├── DateTimeDisplay.jsx    # Date/time component
│   │   ├── EnglishReading.jsx     # English reading interface
│   │   ├── EnglishResults.jsx     # English results display
│   │   ├── EnglishWelcome.jsx     # English welcome screen
│   │   ├── Login.jsx              # Login component
│   │   ├── Login.css
│   │   ├── PaperReview.jsx        # Paper review interface
│   │   ├── PaperReview.css
│   │   ├── PaperSelector.jsx      # Paper selection
│   │   ├── PaperSelector.css
│   │   ├── PhysicsPaperTypeSelector.jsx  # Paper 1/2 selector
│   │   ├── PhysicsPaperTypeSelector.css
│   │   ├── ResetPassword.jsx      # Password reset
│   │   ├── Results.jsx            # Results display
│   │   ├── Results.css
│   │   ├── Signup.jsx             # Registration
│   │   ├── SubjectSelector.jsx    # Subject selection
│   │   ├── SubjectSelector.css
│   │   ├── TeacherDashboard.jsx   # Teacher dashboard
│   │   └── TeacherDashboard.css
│   │
│   ├── contexts/
│   │   └── AuthContext.jsx        # Authentication context
│   │
│   ├── utils/
│   │   ├── Accounting0452Processor.js    # Subject processors
│   │   ├── Account7707Processor.js
│   │   ├── AddMaths4037Processor.js
│   │   ├── Biology0610Processor.js
│   │   ├── Biology5090Processor.js
│   │   ├── Computer0478Processor.js
│   │   ├── Computer2210Processor.js
│   │   ├── Economics0455Processor.js
│   │   ├── Economics2281Processor.js
│   │   ├── EnglishMarking.js      # English marking logic
│   │   ├── inactivityTracker.js   # Auto-logout tracker
│   │   ├── Physics0625Processor.js
│   │   ├── PhysicsPDFProcessor.js  # Physics processor
│   │   ├── PDFProcessor.js        # Chemistry processor (base)
│   │   ├── saveAttempt.js         # Database save utility
│   │   ├── sessionTracker.js      # Session time tracking
│   │   ├── SubjectPDFProcessor.js # Base processor class
│   │   ├── supabase.js            # Supabase client
│   │   └── testDatabase.js        # Database testing utility
│   │
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Main app styles
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Entry point
│
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
└── index.html                     # HTML template
```

---

## 🏗️ System Architecture

### **Frontend Framework**
- **React.js** (v18.2.0) - Component-based UI
- **Vite** (v5.4.21) - Build tool and dev server

### **Backend Services**
- **Supabase** - Authentication & Database
  - URL: `https://lhfcnhlkxaaroszfwojk.supabase.co`
  - Authentication: Email/Password
  - Database: PostgreSQL (via Supabase)

### **State Management**
- React Context API (`AuthContext`)
- React Hooks (`useState`, `useEffect`)

---

## 👥 User Roles & Access

### **1. Student 👨‍🎓**
**Default Role** - Default if no role specified

**Features:**
- ✅ Take MCQ papers (all subjects)
- ✅ Complete English reading exercises
- ✅ View personal results and scores
- ✅ See personal dashboard statistics:
  - Total Attempts
  - Average Score
  - Completed Papers
  - Study Time (hrs & min)
  - System Usage Time (hrs & min)
- ✅ Real-time date and time display
- ✅ Subject selection dropdown

**Dashboard:** Subject Selector with stats cards

---

### **2. Teacher 👨‍🏫**
**Can be selected during signup**

**Features:**
- ✅ View all students' attempts
- ✅ See class-wide statistics:
  - Total Students
  - Total Attempts
  - Average Score
  - Active Students (last 7 days)
- ✅ Recent Attempts list (with student names)
- ✅ All Students list
- ✅ Auto-refreshing dashboard (every 10 seconds)

**Dashboard:** Teacher Dashboard (different from student view)

---

### **3. Admin 👨‍💼**
**Can be selected during signup**

**Features:**
- ✅ System-wide analytics:
  - Total Users
  - Total Students/Teachers/Admins
  - Total Attempts
  - Average Score
- ✅ User Management:
  - View all users with roles
  - See user details (name, email, role)
- ✅ Recent Activity monitoring
- ✅ Platform statistics

**Dashboard:** Admin Dashboard (different from student/teacher view)

---

## 📊 Supported Subjects

### **Currently Implemented:**

1. **English 1123** - Cambridge O-Level English
   - Special interface with reading comprehension
   - Semantic matching for answers

2. **Chemistry 5070** - Cambridge O-Level Chemistry
   - MCQ Papers (40 questions)
   - Papers: 2018-2025 (Summer & Winter)

3. **Physics 5054** - Cambridge O-Level Physics
   - Paper 1 (MCQ) - 40 questions
   - Paper 2 (Theory) - Placeholder
   - Papers: 2018-2025 (Summer & Winter)

4. **Economics 2281** - Cambridge O-Level Economics
   - Paper 1/Paper 2 structure

5. **Accounting 7707** - Cambridge O-Level Accounting
   - Paper 1/Paper 2 structure

6. **Add-Maths 4037** - Cambridge O-Level Additional Mathematics
   - Paper 1/Paper 2 structure

7. **Biology 5090** - Cambridge O-Level Biology
   - Paper 1/Paper 2 structure

8. **Accounting 0452** - Cambridge IGCSE Accounting
   - Paper 1/Paper 2 structure

9. **Biology 0610** - Cambridge IGCSE Biology
   - Paper 1/Paper 2 structure

10. **Economics 0455** - Cambridge IGCSE Economics
    - Paper 1/Paper 2 structure

11. **Physics 0625** - Cambridge IGCSE Physics
    - Paper 1/Paper 2 structure

12. **Computer 2210** - Cambridge O-Level Computer Science
    - Paper 1/Paper 2 structure
    - Papers available: Summer 2025

13. **Computer 0478** - Cambridge IGCSE Computer Science
    - Paper 1/Paper 2 structure

---

## 🔐 Authentication System

### **Signup Flow:**
1. User enters: Full Name, Email, Password, Confirm Password
2. User selects role: Student, Teacher, or Admin
3. Account created in Supabase Auth
4. User profile saved to `user_profiles` table
5. Email verification sent (Supabase)

### **Login Flow:**
1. User enters email and password
2. Supabase authenticates
3. User profile loaded (including role)
4. Redirected to role-specific dashboard:
   - Student → Subject Selector
   - Teacher → Teacher Dashboard
   - Admin → Admin Dashboard

### **Password Reset Flow:**
1. User clicks "Forgot Password"
2. Email sent with reset link
3. User redirected to `/reset-password`
4. New password entered
5. Password updated in database

### **Auto-Logout:**
- **Inactivity Timer:** 3 minutes
- **Warning:** Shows 30 seconds before logout
- **Activity Detection:** Mouse, keyboard, scroll, touch
- **On Activity:** Timer resets automatically

---

## 📝 Result Tracking System

### **Data Saved Per Attempt:**

```javascript
{
  user_id: UUID,
  subject_code: "5054",
  subject_name: "Physics",
  paper_id: "physics-p1-s25-11",
  paper_title: "2025 O Level Summer Paper 11",
  paper_type: "MCQ",
  paper_number: 1,
  
  total_questions: 40,
  correct_answers: 32,
  incorrect_answers: 6,
  unanswered: 2,
  percentage: 80.00,
  
  score_details: {
    // Question-by-question breakdown
    1: { status: 'correct', userAnswer: 'A', correctAnswer: 'A', ... },
    2: { status: 'incorrect', userAnswer: 'B', correctAnswer: 'C', ... },
    // ... all 40 questions
  },
  
  user_answers: { 1: 'A', 2: 'B', ... },
  time_taken: 1800, // seconds
  started_at: "2025-01-15T10:00:00Z",
  submitted_at: "2025-01-15T10:30:00Z",
  mode: "practice"
}
```

### **When Results Are Saved:**
- **MCQ Papers:** After clicking "Submit Answers"
- **English Reading:** After completing reading comprehension

### **Dashboard Statistics:**
- Calculated from `student_attempts` table
- Auto-refreshes every 5 seconds
- Shows cumulative data across all subjects

---

## 🗄️ Database Schema

### **1. `student_attempts` Table**

```sql
CREATE TABLE student_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  subject_code VARCHAR(10) NOT NULL,
  subject_name VARCHAR(100) NOT NULL,
  paper_id VARCHAR(100) NOT NULL,
  paper_title VARCHAR(200),
  paper_type VARCHAR(50) DEFAULT 'MCQ',
  paper_number INTEGER DEFAULT 1,
  
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  incorrect_answers INTEGER NOT NULL,
  unanswered INTEGER NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  score_details JSONB,
  
  time_taken INTEGER DEFAULT 0,
  started_at TIMESTAMP WITH TIME ZONE,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  user_answers JSONB,
  mode VARCHAR(20) DEFAULT 'practice',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Indexes:**
- `idx_student_attempts_user_id` on `user_id`
- `idx_student_attempts_subject` on `subject_code`
- `idx_student_attempts_submitted` on `submitted_at DESC`
- `idx_student_attempts_paper_id` on `paper_id`

**RLS Policies:**
- Users can insert their own attempts
- Users can view their own attempts
- Authenticated users can view all (for teachers/admins)

---

### **2. `user_profiles` Table**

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

**Default Role:** `'student'` if not specified

---

### **3. `subjects` Table (Optional)**

```sql
CREATE TABLE subjects (
  id UUID PRIMARY KEY,
  subject_code VARCHAR(10) UNIQUE,
  subject_name VARCHAR(100),
  description TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Note:** System works with hardcoded default subjects if table doesn't exist.

---

## 🔄 Application Flow

### **Student Flow:**
```
Login → Subject Selector → Select Subject → 
  → Chemistry: Direct Paper Selector
  → Physics/Others: Paper Type Selector (1/2) → Paper Selector → 
  → Paper Review (Answer Questions) → Submit → Results → 
  → Back to Papers or Retake
```

### **English Flow:**
```
Login → Subject Selector → Select English 1123 → 
  → English Welcome → Select Passage → 
  → English Reading (Answer Questions) → Submit → 
  → English Results → Try Another or Back
```

### **Teacher Flow:**
```
Login → Teacher Dashboard → 
  → View Student Stats → View Recent Attempts → 
  → View All Students
```

### **Admin Flow:**
```
Login → Admin Dashboard → 
  → View System Stats → View All Users → 
  → View Recent Activity → User Management
```

---

## 🧩 Key Components

### **1. App.jsx (Main Component)**
- **Purpose:** Root component, routing, state management
- **Key Features:**
  - Authentication check
  - Role-based view routing
  - Paper selection logic
  - Result processing
  - Session tracking initialization
  - Inactivity tracking
- **State Management:**
  - Current view
  - Selected subject/paper
  - User answers
  - Results
  - Paper data
  - Time tracking

### **2. SubjectSelector.jsx**
- **Purpose:** Subject selection for students
- **Features:**
  - Dropdown menu for subjects
  - Dashboard statistics display
  - Auto-refreshing stats (every 5 seconds)
- **Shows:**
  - Total Attempts
  - Average Score
  - Completed Papers
  - Study Time (formatted)
  - System Usage Time (formatted)

### **3. PaperReview.jsx**
- **Purpose:** MCQ paper interface
- **Features:**
  - PDF viewer (question paper)
  - Answer sheet (40 questions)
  - Resizable panels
  - Submit button
  - Clear answers button

### **4. Results.jsx**
- **Purpose:** Display results after submission
- **Features:**
  - Score summary (correct/incorrect/unanswered)
  - Percentage display
  - Question-by-question review
  - Expandable explanations
  - Retake option

### **5. TeacherDashboard.jsx**
- **Purpose:** Teacher analytics dashboard
- **Features:**
  - Class statistics
  - Student performance overview
  - Recent attempts list
  - All students list
  - Real-time updates

### **6. AdminDashboard.jsx**
- **Purpose:** System administration
- **Features:**
  - Platform-wide statistics
  - User management view
  - Role-based user list
  - Recent activity monitoring

---

## 🔧 Utility Functions

### **1. saveAttempt.js**
- `saveAttempt()` - Generic save function
- `saveMCQAttempt()` - Save MCQ results
- `saveEnglishAttempt()` - Save English results

### **2. sessionTracker.js**
- `initSessionTracking()` - Start session
- `updateSessionTime()` - Update time spent
- `getTotalSessionTime()` - Get total time
- `formatTime()` - Format seconds to hrs/min
- `saveSessionTimeToDatabase()` - Persist to DB
- `clearSessionTracking()` - Clear on logout

### **3. inactivityTracker.js**
- `initInactivityTracking()` - Start tracking
- `clearInactivityTracking()` - Stop tracking
- `resetInactivity()` - Manual reset
- Shows warning notification
- Auto-logout after 3 minutes

### **4. PDF Processors**
Each subject has its own processor extending `SubjectPDFProcessor`:
- Paper definitions
- Marking schemes
- Answer processing
- Paper loading

---

## 📱 Features Overview

### **✅ Implemented Features:**

1. **Authentication**
   - ✅ Signup with role selection
   - ✅ Login with email/password
   - ✅ Password reset
   - ✅ Email verification
   - ✅ Auto-logout (3 min inactivity)
   - ✅ Session persistence

2. **Paper Taking**
   - ✅ 13 subjects supported
   - ✅ Multiple paper types (1/2)
   - ✅ PDF viewer integration
   - ✅ Answer selection interface
   - ✅ Time tracking per attempt

3. **Results & Tracking**
   - ✅ Automatic result calculation
   - ✅ Database storage
   - ✅ Personal statistics
   - ✅ Score breakdown
   - ✅ Question-by-question review

4. **Dashboards**
   - ✅ Student dashboard (stats + subject selection)
   - ✅ Teacher dashboard (all students view)
   - ✅ Admin dashboard (system management)

5. **English Reading**
   - ✅ Passage selection
   - ✅ Reading comprehension
   - ✅ Semantic answer matching
   - ✅ Examiner-style feedback

6. **System Features**
   - ✅ Real-time date/time display
   - ✅ Study time tracking (hrs/min)
   - ✅ System usage tracking
   - ✅ Role-based access control
   - ✅ Responsive design

---

## 🎨 UI/UX Features

### **Design Elements:**
- **Color Scheme:** Purple gradient (#667eea to #764ba2)
- **Typography:** Inter, system fonts
- **Layout:** Modern card-based design
- **Animations:** Smooth transitions
- **Responsive:** Works on all screen sizes

### **User Experience:**
- Clean, intuitive interface
- Clear navigation
- Real-time feedback
- Auto-saving progress
- Warning notifications
- Loading states

---

## 📊 Statistics & Analytics

### **Student Stats:**
- Total Attempts (count)
- Average Score (%)
- Completed Papers (unique count)
- Study Time (hrs & min from attempts)
- System Usage (hrs & min total app time)

### **Teacher Stats:**
- Total Students (unique user count)
- Total Attempts (all students)
- Average Score (class-wide)
- Active Students (last 7 days)

### **Admin Stats:**
- Total Users
- Total Students/Teachers/Admins
- Total Attempts (platform-wide)
- Average Score (platform-wide)

---

## 🔒 Security Features

1. **Authentication:**
   - Supabase Auth (secure)
   - Password hashing
   - Email verification
   - Session management

2. **Row Level Security (RLS):**
   - Users can only see their own attempts (by default)
   - Teachers/admins can see all (via policies)

3. **Auto-Logout:**
   - 3-minute inactivity timer
   - Session timeout protection

4. **Input Validation:**
   - Password confirmation
   - Email format validation
   - Required fields

---

## 🚀 Setup Instructions

### **Prerequisites:**
- Node.js (v16+)
- npm or yarn
- Supabase account

### **Installation:**

1. **Clone/Navigate to project:**
   ```bash
   cd "Excellence Tuition Centre LMS"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Supabase:**
   - Update `src/utils/supabase.js` with your credentials
   - Run database setup SQL (`DATABASE_SETUP.sql`)

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Access application:**
   - Open `http://localhost:3000` (or port shown)

### **Database Setup:**

Run `DATABASE_SETUP.sql` in Supabase SQL Editor to create:
- `student_attempts` table
- `user_profiles` table
- Indexes and RLS policies

---

## 📝 Configuration Files

### **package.json Dependencies:**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@supabase/supabase-js": "^2.x.x"
  },
  "devDependencies": {
    "vite": "^5.2.0",
    "@vitejs/plugin-react": "^4.2.1"
  }
}
```

### **vite.config.js:**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
```

---

## 🔄 Data Flow

### **Result Submission Flow:**
```
User Answers Questions
    ↓
Click "Submit Answers"
    ↓
processAnswers() calculates results
    ↓
saveMCQAttempt() saves to database
    ↓
Results displayed to user
    ↓
Dashboard stats auto-update
```

### **Session Tracking Flow:**
```
User Logs In
    ↓
initSessionTracking() starts
    ↓
Every 30 seconds: updateSessionTime()
    ↓
Time saved to localStorage
    ↓
On Logout: saveSessionTimeToDatabase()
    ↓
Dashboard shows total system usage
```

---

## 📈 Performance Optimizations

1. **Lazy Loading:** Components load on demand
2. **Auto-refresh:** Stats update periodically
3. **Efficient Queries:** Indexed database queries
4. **Local Storage:** Session time cached locally
5. **Error Handling:** Graceful error recovery

---

## 🐛 Error Handling

1. **Authentication Errors:** Displayed to user
2. **Database Errors:** Logged, user notified
3. **Loading States:** Spinners during data fetch
4. **Fallbacks:** Default data if database unavailable
5. **Try-Catch Blocks:** Wrapped around async operations

---

## 🧪 Testing Utilities

### **testDatabase() Function:**
Available in browser console:
```javascript
testDatabase()
```
Tests:
- User authentication
- Table existence
- Insert capabilities
- Permissions

---

## 📚 File Organization

### **Components:** UI components, one per file
### **Utils:** Reusable functions and processors
### **Contexts:** React context providers
### **Styles:** Component-specific CSS files

---

## 🔄 Update History

### **Latest Features Added:**
- ✅ Role-based dashboards (Teacher/Admin)
- ✅ Admin option in signup
- ✅ Real-time date/time display
- ✅ System usage tracking
- ✅ Study time formatting (hrs & min)
- ✅ Auto-logout (3 min inactivity)
- ✅ Result saving to database
- ✅ Dashboard statistics
- ✅ 13 subjects support

---

## 📞 Support & Documentation

### **Related Documentation Files:**
- `TRACKING_SYSTEM_DOCUMENTATION.md` - Tracking system details
- `TRACKING_SYSTEM_FLOW.md` - Visual flow diagrams
- `ACCOUNT_TYPES.md` - Role descriptions
- `DASHBOARD_CHECK.md` - Dashboard status
- `DATABASE_SETUP.sql` - Database schema
- `FIX_DATABASE_ISSUE.md` - Troubleshooting

---

## 🎯 Future Enhancements (Not Yet Implemented)

- [ ] Export reports (CSV/PDF)
- [ ] Email notifications
- [ ] Assignment creation (teachers)
- [ ] Student progress charts/graphs
- [ ] Topic-wise performance analysis
- [ ] Chat/feedback system
- [ ] Mobile app
- [ ] Offline support
- [ ] Multi-language support

---

## 💡 Key Design Decisions

1. **Modular Processors:** Each subject has own processor for maintainability
2. **Role-Based Routing:** Clean separation of views
3. **LocalStorage Caching:** Session time persists across refreshes
4. **Auto-Refresh:** Stats update without user action
5. **Graceful Degradation:** Works even if database fails

---

This documentation covers the complete program structure, features, and implementation details.








