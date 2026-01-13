# Topical Paper File Format Options

You can use **JSON**, **TXT**, or **MD** files for topical papers. Choose the format that's easiest for you to create and maintain.

## Option 1: JSON (Recommended - Already Implemented)
- ✅ Most structured and reliable
- ✅ Already fully implemented
- ✅ Easy for the system to parse
- See `TOPICAL_PAPER_FORMAT.md` for format details

## Option 2: TXT (Text File)
- ✅ Simple text format
- ✅ Easy to create in any text editor
- ✅ No special syntax needed
- Format example below

## Option 3: MD (Markdown)
- ✅ Human-readable
- ✅ Supports formatting (bold, italic, lists)
- ✅ Can include images easily
- Format example below

---

## TXT Format Example

```
TITLE: Chemical Bonding
TOPIC: Chemical Bonding
SUBJECT_CODE: 5070
SUBJECT_NAME: Chemistry
PAPER_TYPE: topical-p1
TOTAL_QUESTIONS: 3
TOTAL_MARKS: 3

=== QUESTION 1 ===
What type of bonding occurs in sodium chloride (NaCl)?
A: Ionic bonding
B: Covalent bonding
C: Metallic bonding
D: Hydrogen bonding
CORRECT: A
EXPLANATION: Sodium chloride (NaCl) is an ionic compound formed by the transfer of electrons from sodium to chlorine.
TOPIC: Chemical Bonding
SUBTOPIC: Ionic Bonding
DIFFICULTY: easy
MARKS: 1

=== QUESTION 2 ===
Which of the following compounds contains covalent bonds?
A: NaCl
B: MgO
C: H2O
D: CaCl2
CORRECT: C
EXPLANATION: Water (H2O) contains covalent bonds where electrons are shared between hydrogen and oxygen atoms.
TOPIC: Chemical Bonding
SUBTOPIC: Covalent Bonding
DIFFICULTY: medium
MARKS: 1

=== QUESTION 3 ===
What is the bond angle in a water molecule?
A: 90°
B: 104.5°
C: 109.5°
D: 120°
CORRECT: B
EXPLANATION: The bond angle in a water molecule is approximately 104.5° due to the bent shape caused by lone pairs on the oxygen atom.
TOPIC: Chemical Bonding
SUBTOPIC: Molecular Geometry
DIFFICULTY: medium
MARKS: 1
```

## MD (Markdown) Format Example

```markdown
# Chemical Bonding

**Topic:** Chemical Bonding  
**Subject Code:** 5070  
**Subject Name:** Chemistry  
**Paper Type:** topical-p1  
**Total Questions:** 3  
**Total Marks:** 3  

---

## Question 1

What type of bonding occurs in sodium chloride (NaCl)?

- **A:** Ionic bonding
- **B:** Covalent bonding
- **C:** Metallic bonding
- **D:** Hydrogen bonding

**Correct Answer:** A  
**Explanation:** Sodium chloride (NaCl) is an ionic compound formed by the transfer of electrons from sodium to chlorine.  
**Topic:** Chemical Bonding  
**Subtopic:** Ionic Bonding  
**Difficulty:** easy  
**Marks:** 1

---

## Question 2

Which of the following compounds contains covalent bonds?

- **A:** NaCl
- **B:** MgO
- **C:** H2O
- **D:** CaCl2

**Correct Answer:** C  
**Explanation:** Water (H2O) contains covalent bonds where electrons are shared between hydrogen and oxygen atoms.  
**Topic:** Chemical Bonding  
**Subtopic:** Covalent Bonding  
**Difficulty:** medium  
**Marks:** 1

---

## Question 3

What is the bond angle in a water molecule?

- **A:** 90°
- **B:** 104.5°
- **C:** 109.5°
- **D:** 120°

**Correct Answer:** B  
**Explanation:** The bond angle in a water molecule is approximately 104.5° due to the bent shape caused by lone pairs on the oxygen atom.  
**Topic:** Chemical Bonding  
**Subtopic:** Molecular Geometry  
**Difficulty:** medium  
**Marks:** 1
```

## Which Format Should You Use?

- **Use JSON** if you want the most reliable, structured format (already working)
- **Use TXT** if you want the simplest format to create manually
- **Use MD** if you want readable formatting and might include images/diagrams

All formats will work the same way in the system once implemented!








