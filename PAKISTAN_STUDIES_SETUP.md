# Pakistan Studies Theory Questions Setup Guide

## Overview
The system now supports theory questions for Pakistan Studies Paper 1. Theory questions allow students to write text-based answers instead of selecting from multiple choice options.

## File Structure

### 1. Index File
**Location:** `public/topical/pakistan-studies-2059-p1/topics-overview.json`

This file lists all available topical papers for Pakistan Studies.

### 2. Question Files
**Location:** `public/topical/pakistan-studies-2059-p1/[topic-name].json`

Each topic has its own JSON file containing theory questions.

## JSON Format for Theory Questions

```json
{
  "paperId": "pakistan-studies-2059-p1-history-of-pakistan",
  "title": "History of Pakistan - Theory Questions",
  "subjectCode": "2059",
  "subjectName": "Pakistan Studies",
  "paperType": "p1",
  "topic": "History of Pakistan",
  "questionType": "theory",
  "totalQuestions": 5,
  "questions": [
    {
      "questionNumber": 1,
      "questionText": "Explain the role of the All India Muslim League... (10 marks)",
      "marks": 10,
      "totalMarks": 10,
      "answerRows": 8,
      "modelAnswer": "The All India Muslim League played a crucial role...",
      "markingPoints": [
        "Mention the founding of the Muslim League in 1906",
        "Explain its role as the representative of Muslim interests",
        "Describe the leadership of Muhammad Ali Jinnah"
      ],
      "topic": "History of Pakistan",
      "subtopic": "Muslim League and Independence Movement"
    }
  ]
}
```

## Required Fields

### Paper Level:
- `paperId`: Unique identifier
- `title`: Display title
- `subjectCode`: "2059" for Pakistan Studies
- `subjectName`: "Pakistan Studies"
- `paperType`: "p1" for Paper 1
- `topic`: Main topic name
- `questionType`: **"theory"** (important!)
- `totalQuestions`: Number of questions

### Question Level:
- `questionNumber`: Question number (1, 2, 3...)
- `questionText`: The question text
- `marks` or `totalMarks`: Total marks for the question
- `answerRows`: Number of rows for the textarea (optional, default: 6)
- `modelAnswer`: **Required** - The model/ideal answer
- `markingPoints`: Array of key points students should include
- `topic`: Topic name
- `subtopic`: Subtopic (optional)

## How to Add New Topics

1. Create a new JSON file in `public/topical/pakistan-studies-2059-p1/`
2. Name it descriptively (e.g., `geography-of-pakistan.json`)
3. Follow the format shown above
4. Add an entry to `topics-overview.json`:

```json
{
  "id": "pakistan-studies-2059-p1-geography-of-pakistan",
  "paperId": "pakistan-studies-2059-p1-geography-of-pakistan",
  "title": "Geography of Pakistan",
  "topic": "Geography of Pakistan",
  "description": "Theory questions on the geography of Pakistan",
  "totalQuestions": 5,
  "filePath": "/topical/pakistan-studies-2059-p1/geography-of-pakistan.json"
}
```

## Features

- **Text-based answers**: Students write answers in textareas
- **Model answers**: After submission, students see model answers for comparison
- **Marking points**: Key points are shown to help students understand what to include
- **Self-assessment**: Students can compare their answers with model answers

## Notes

- Theory questions are **not auto-graded** - they're for practice and self-assessment
- The system detects theory questions by checking if `questionType: "theory"` or if questions have no options
- Results show user answers and model answers side by side

