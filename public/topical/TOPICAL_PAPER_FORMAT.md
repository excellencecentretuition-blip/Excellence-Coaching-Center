# Topical Paper JSON Format Guide

## Folder Structure

Place your topical paper JSON files in the following structure:

```
public/topical/
  chemistry-5070-p1/          (or chemistry-0620-p1)
    index.json                (lists all papers in this folder)
    bonding.json
    states-of-matter.json
    acids-bases.json
    ...
  chemistry-5070-p2/
    index.json
    ...
  chemistry-5070-p4/
    index.json
    ...
```

## index.json Format

Each paper type folder should have an `index.json` file that lists all available papers:

```json
{
  "subjectCode": "5070",
  "subjectName": "Chemistry",
  "paperType": "p1",
  "papers": [
    {
      "id": "bonding",
      "paperId": "chemistry-5070-topical-p1-bonding",
      "title": "Chemical Bonding",
      "topic": "Chemical Bonding",
      "filePath": "/topical/chemistry-5070-p1/bonding.json",
      "totalQuestions": 40,
      "totalMarks": 40
    },
    {
      "id": "states-of-matter",
      "paperId": "chemistry-5070-topical-p1-states-of-matter",
      "title": "States of Matter",
      "topic": "States of Matter",
      "filePath": "/topical/chemistry-5070-p1/states-of-matter.json",
      "totalQuestions": 40,
      "totalMarks": 40
    }
  ]
}
```

## Individual Paper JSON Format

Each topical paper should be a JSON file with the following structure:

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
      "questionText": "What type of bonding occurs in sodium chloride (NaCl)?",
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
  ]
}
```

## Required Fields

### Paper Level:
- `paperId` (string): Unique identifier
- `paperType` (string): "topical-p1", "topical-p2", or "topical-p4"
- `subjectCode` (string): Subject code (e.g., "5070", "0620")
- `subjectName` (string): Full subject name
- `title` (string): Display title
- `topic` (string): Main topic name
- `totalQuestions` (number): Total number of questions
- `totalMarks` (number): Total marks
- `questions` (array): Array of question objects

### Question Level:
- `questionNumber` (number): Question number (1, 2, 3, ...)
- `questionText` (string): The question text
- `questionImage` (string): Path to image (optional, can be empty string "")
- `options` (object): Object with keys "A", "B", "C", "D" and string values
- `correctAnswer` (string): One of "A", "B", "C", or "D"
- `explanation` (string): Explanation of the correct answer
- `topic` (string): Topic name (can be same as paper topic)
- `subtopic` (string): Optional subtopic
- `difficulty` (string): "easy", "medium", or "hard" (optional)
- `marks` (number): Marks for this question (usually 1)

## Notes

- Images should be placed in `/public/topical/[subject]-[code]-[paper]/images/`
- Question images are optional - use empty string "" if no image
- All questions must have exactly 4 options (A, B, C, D)
- `correctAnswer` must be one of "A", "B", "C", or "D"
- `explanation` is recommended but can be empty string
- The system will automatically generate a marking scheme from the questions

## Example Files

See:
- `/public/topical/chemistry-5070-p1/index.json` - Example index file
- `/public/topical/chemistry-5070-p1/bonding-example.json` - Example paper file








