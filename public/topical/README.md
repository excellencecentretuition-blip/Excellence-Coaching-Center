# Topical Papers Directory

Place your topical paper JSON files here.

## Folder Structure

```
topical/
  chemistry-5070-p1/     (or chemistry-0620-p1)
    bonding.json
    states-of-matter.json
    acids-bases.json
    ...
  chemistry-5070-p2/
    ...
  chemistry-5070-p4/
    ...
```

## JSON File Format

Each JSON file should follow this structure:

```json
{
  "paperId": "chemistry-5070-topical-p1-bonding",
  "paperType": "topical-p1",
  "subjectCode": "5070",
  "subjectName": "Chemistry",
  "title": "Topical P1 - Chemical Bonding",
  "topic": "Chemical Bonding",
  "totalQuestions": 40,
  "totalMarks": 40,
  "questions": [
    {
      "questionNumber": 1,
      "questionText": "What type of bonding occurs in sodium chloride?",
      "questionImage": "/topical/chemistry-5070-p1/images/q1-bonding.png",
      "options": {
        "A": "Ionic bonding",
        "B": "Covalent bonding",
        "C": "Metallic bonding",
        "D": "Hydrogen bonding"
      },
      "correctAnswer": "A",
      "explanation": "Sodium chloride (NaCl) is an ionic compound formed by the transfer of electrons from sodium to chlorine.",
      "topic": "Chemical Bonding",
      "subtopic": "Ionic Bonding",
      "difficulty": "easy",
      "marks": 1
    }
    // ... more questions
  ]
}
```

## Notes

- Images should be placed in `/public/topical/[subject]-[paper]/images/`
- Question images are optional
- All questions must have: questionText, options (A-D), correctAnswer
- Explanation and topic/subtopic are recommended








