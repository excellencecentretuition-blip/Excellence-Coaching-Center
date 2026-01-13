# 🏗️ Technical Architecture - Excellence Tuition Centre LMS

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT SIDE (React)                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │   App.jsx    │───▶│  Components  │───▶│    Utils     │ │
│  │  (Router)    │    │  (UI Views)  │    │  (Functions) │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
│         │                   │                   │          │
│         └───────────────────┼───────────────────┘          │
│                             │                               │
│                    ┌─────────▼─────────┐                    │
│                    │  AuthContext      │                    │
│                    │  (State Mgmt)     │                    │
│                    └─────────┬─────────┘                    │
│                              │                               │
└──────────────────────────────┼───────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    SUPABASE BACKEND                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │   Auth       │    │  PostgreSQL  │    │  Storage     │ │
│  │ (Login/Sign) │    │   Database   │    │   (PDFs)     │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
│                                                             │
│  Tables:                                                    │
│  • auth.users          • user_profiles                     │
│  • student_attempts     • subjects (optional)              │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App.jsx (Root)
│
├── Login.jsx / Signup.jsx (Unauthenticated)
│
└── Authenticated View
    │
    ├── Dashboard Header (DateTimeDisplay + Logout)
    │
    └── Main Content
        │
        ├── Student View
        │   ├── SubjectSelector.jsx
        │   ├── PaperSelector.jsx
        │   ├── PaperReview.jsx
        │   └── Results.jsx
        │
        ├── Teacher View
        │   └── TeacherDashboard.jsx
        │
        └── Admin View
            └── AdminDashboard.jsx
```

---

## Data Flow Diagrams

### **Authentication Flow:**
```
User → Signup/Login → Supabase Auth → 
  → AuthContext → Load Profile → 
  → Set Role → Route to Dashboard
```

### **Paper Taking Flow:**
```
Select Subject → Select Paper Type → Select Paper → 
  → Load PDF → Answer Questions → Submit → 
  → Calculate Results → Save to DB → Show Results
```

### **Statistics Flow:**
```
User Views Dashboard → 
  → Query student_attempts → 
  → Calculate Stats → 
  → Display Cards → 
  → Auto-refresh every 5s
```

---

## State Management

### **Global State (App.jsx):**
- `selectedSubject` - Currently selected subject
- `currentPaper` - Active paper
- `userAnswers` - User's answers
- `results` - Calculated results
- `currentView` - Active view/screen
- `papers` - Available papers list
- `paperStartTime` - Time tracking

### **Auth State (AuthContext):**
- `user` - Current user object
- `profile` - User profile with role
- `loading` - Auth check status
- `error` - Error messages

### **Local State (Components):**
- Each component manages its own UI state
- Uses `useState` and `useEffect` hooks

---

## API Integration

### **Supabase Client Usage:**
```javascript
// Authentication
supabase.auth.signUp()
supabase.auth.signInWithPassword()
supabase.auth.signOut()
supabase.auth.resetPasswordForEmail()

// Database
supabase.from('student_attempts').select()
supabase.from('student_attempts').insert()
supabase.from('user_profiles').select()
supabase.from('user_profiles').insert()
```

---

## File Processing

### **PDF Loading:**
1. Processor defines paper IDs and paths
2. User selects paper
3. `loadPaperData()` fetches PDF
4. PDF displayed in iframe
5. Marking scheme loaded for validation

### **Answer Processing:**
1. User selects answers
2. Answers stored in `userAnswers` object
3. On submit, `processAnswers()` compares with marking scheme
4. Results calculated and saved

---

## Security Implementation

### **Client-Side:**
- Input validation
- XSS protection (React automatic)
- Secure token storage (Supabase handles)

### **Server-Side (Supabase):**
- Row Level Security (RLS)
- Role-based policies
- Encrypted connections
- Password hashing

---

## Performance Considerations

1. **Lazy Loading:** Components load on demand
2. **Caching:** localStorage for session time
3. **Efficient Queries:** Limited to recent data (limit 10-50)
4. **Auto-Refresh:** Optimized intervals (5-30 seconds)
5. **Error Boundaries:** Prevent full app crashes

---

## Browser Compatibility

- **Modern Browsers:** Chrome, Firefox, Safari, Edge (latest)
- **Features Used:**
  - ES6+ JavaScript
  - React Hooks
  - LocalStorage API
  - Fetch API
  - CSS Grid/Flexbox

---

## Build & Deployment

### **Development:**
```bash
npm run dev
# Runs on http://localhost:3000 (or next available port)
```

### **Production Build:**
```bash
npm run build
# Creates optimized bundle in /dist
```

### **Preview Production:**
```bash
npm run preview
# Test production build locally
```

---

## Environment Variables

Currently hardcoded in `src/utils/supabase.js`:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

**For production:** Move to `.env` file:
```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

---

## Error Handling Strategy

1. **Try-Catch Blocks:** All async operations
2. **Error States:** Display user-friendly messages
3. **Fallbacks:** Default data if API fails
4. **Logging:** Console errors for debugging
5. **Graceful Degradation:** App works even with partial failures

---

## Testing Approach

### **Manual Testing:**
- Browser console checks
- `testDatabase()` utility
- Error logging
- User flow testing

### **Future Testing:**
- Unit tests for utilities
- Component tests
- Integration tests
- E2E tests

---

This technical documentation provides a complete overview of the system architecture and implementation details.








