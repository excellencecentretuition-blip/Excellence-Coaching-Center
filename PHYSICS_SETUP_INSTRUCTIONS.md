# Physics 5054 Setup Instructions

## Overview
Physics 5054 has been integrated into the LMS with the same structure as Chemistry. The system supports Paper 1 (MCQ) and Paper 2 (Theory).

## File Structure

### 1. PDF Files Location
Place your Physics question papers and marking schemes in:
```
public/Physics MCQ PP/
```

### 2. File Naming Convention
Follow the same pattern as Chemistry:
- Question Papers: `5054_[session][year]_qp_[variant].pdf`
  - Example: `5054_s25_qp_11.pdf` (Summer 2025, Paper 11)
  - Example: `5054_w24_qp_12.pdf` (Winter 2024, Paper 12)

- Marking Schemes: `5054_[session][year]_ms_[variant].pdf`
  - Example: `5054_s25_ms_11.pdf` (Summer 2025, Paper 11)
  - Example: `5054_w24_ms_12.pdf` (Winter 2024, Paper 12)

Where:
- `s` = Summer session
- `w` = Winter session
- `[year]` = Last 2 digits of year (e.g., `25` for 2025)
- `[variant]` = Paper variant (usually `11` or `12`)

## Adding Papers to the System

### Step 1: Add PDF Files
1. Copy your Physics PDF files to `public/Physics MCQ PP/` folder
2. Follow the naming convention above

### Step 2: Update PhysicsPDFProcessor.js

Open `src/utils/PhysicsPDFProcessor.js` and add your papers in the `papers` object:

```javascript
this.papers = {
    // Example Paper 1 entries
    'physics-p1-s25-11': {
        questionPaper: '/Physics MCQ PP/5054_s25_qp_11.pdf',
        markingScheme: '/Physics MCQ PP/5054_s25_ms_11.pdf',
        year: 2025,
        session: 'Summer',
        title: '2025 O Level Summer Paper 11',
        code: '5054',
        paperNumber: 1  // Important: Paper 1 = MCQ
    },
    'physics-p1-s25-12': {
        questionPaper: '/Physics MCQ PP/5054_s25_qp_12.pdf',
        markingScheme: '/Physics MCQ PP/5054_s25_ms_12.pdf',
        year: 2025,
        session: 'Summer',
        title: '2025 O Level Summer Paper 12',
        code: '5054',
        paperNumber: 1
    },
    // Add more papers following this pattern...
};
```

**Paper ID Format**: `physics-p[paperNumber]-[session][year]-[variant]`
- `p1` = Paper 1 (MCQ)
- `p2` = Paper 2 (Theory)
- Example: `physics-p1-s25-11` = Physics Paper 1, Summer 2025, variant 11

### Step 3: Add Marking Schemes

Add the correct answers in the `realMarkingSchemes` object:

```javascript
this.realMarkingSchemes = {
    'physics-p1-s25-11': {
        1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'A', 6: 'B', 7: 'C', 8: 'D', 9: 'A', 10: 'B',
        11: 'C', 12: 'D', 13: 'A', 14: 'B', 15: 'C', 16: 'D', 17: 'A', 18: 'B', 19: 'C', 20: 'D',
        21: 'A', 22: 'B', 23: 'C', 24: 'D', 25: 'A', 26: 'B', 27: 'C', 28: 'D', 29: 'A', 30: 'B',
        31: 'C', 32: 'D', 33: 'A', 34: 'B', 35: 'C', 36: 'D', 37: 'A', 38: 'B', 39: 'C', 40: 'D'
    },
    // Add more marking schemes...
};
```

**Important**: 
- For Paper 1 (MCQ), provide answers as 'A', 'B', 'C', or 'D'
- For Paper 2 (Theory), you'll need a different marking structure (to be implemented)

## Paper 2 Support

Currently, the system is set up for Paper 1 (MCQ format with 40 questions). When you're ready to add Paper 2:

1. Update `PhysicsPDFProcessor.js` to handle Paper 2 structure
2. Paper 2 typically has structured questions (not MCQ)
3. Modify the `createPaperData` method to handle different question types
4. Paper 2 may need a different answer format (text responses, not just A/B/C/D)

## Testing

1. Start the development server: `npm run dev`
2. Log in to the system
3. Select "Physics" from the subject selector
4. Choose Paper 1 or Paper 2
5. Select a paper and verify it loads correctly
6. Answer questions and verify marking works

## Notes

- The system uses the same PaperReview and Results components as Chemistry
- Physics Paper 1 has the same MCQ format (40 questions) as Chemistry
- The topic mapping in `getQuestionTopic()` can be customized based on your Physics syllabus
- Ensure all PDF files are properly accessible in the `public` folder

## Quick Reference

**Paper Types**:
- Paper 1: MCQ (40 questions) - 1 hour 30 minutes
- Paper 2: Theory (structured questions) - 1 hour 45 minutes

**Session Codes**:
- `s` = Summer (May/June)
- `w` = Winter (October/November)

**Year Format**: Last 2 digits (e.g., `25` = 2025)








