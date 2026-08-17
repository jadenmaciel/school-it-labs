# Social E-Book

> A collaborative reading and annotation system built with Python.

**Department of Computer Science and Cyber Security**
**Southern Utah University**

| | |
|---|---|
| **Mentor** | Dr. Prosenjit Chatterjee |
| **Authors** | Jack Lundula, Han Nguyen, Alix Vincent, Lam Nguyen, Jaden Maciel Shapiro |
| **Course** | CS-1410 |
| **Year** | 2026 |

---

## Overview

Students who read complex subjects - philosophy, psychology, literature - often struggle to discuss **specific passages** with others. Full-book reviews dominate, but there is no standard way to share a reaction tied to an exact excerpt.

**Social E-Book** solves this by letting readers:

- Import any plain-text book
- Select a passage by specifying its start and end words (regex-powered extraction)
- Attach a personal annotation / comment to that passage
- Share the result as a structured, attributed annotation object

---

## Class Architecture

```
+---------------------+        +----------------------+        +----------------------------+
|      User           |        |        Book           |        |        Annotation          |
+---------------------+        +----------------------+        +----------------------------+
| id: UUID            |        | id: UUID             |        | id: UUID                   |
| username: str       +------->| title: str           +------->| user: User                 |
| annotations: list   |        | content: str         |        | book: Book                 |
+---------------------+        | import_date: datetime|        | highlighted_text: str      |
                               +----------------------+        | comment: str               |
                                                               +----------------------------+
                                                               | _extract_passage() -> str  |
                                                               +----------------------------+
```

### Passage Extraction

The `Annotation` class uses the `re` module to extract a passage:

```python
pattern = re.compile(
    re.escape(start_word) + r"(.*?)" + re.escape(end_word),
    re.DOTALL | re.IGNORECASE,
)
match = pattern.search(book.content)
highlighted_text = start_word + match.group(1) + end_word
```

This captures everything **between and including** the start and end words, supporting multi-line passages.

---

## Project Structure

```
social-ebook/
├── main.py               # Interactive terminal entry point
├── models/
│   ├── user.py           # User class
│   ├── book.py           # Book class
│   └── annotation.py     # Annotation class (regex extraction)
├── utils/
│   └── display.py        # ANSI colors, banners, result cards
└── tests/
    ├── test_user.py       # 7 tests
    ├── test_book.py       # 7 tests
    └── test_annotation.py # 13 tests
```

---

## Usage

**Requirements:** Python 3.x (standard library only - no external dependencies for the app itself)

```bash
git clone https://github.com/jadenmacielshapiro/social-ebook.git
cd social-ebook
python3 main.py
```

### Interactive Flow

```
Step 1 - Create User
  Enter your username >> alice

Step 2 - Add a Book
  Enter the book title >> A Tale of Two Cities
  (paste book content, type ---EOF--- when done)

Step 3 - Create an Annotation
  Start word >> It
  End word   >> times,
  Your comment >> This opening line sets the entire tone.

+------------------------------------------------------------------+
|                       ANNOTATION RESULT                          |
+------------------------------------------------------------------+
| Book Title:    A Tale of Two Cities                              |
| Import Date:   2026-04-12 14:32                                  |
| Annotated By:  alice                                             |
|                                                                  |
| Highlighted Passage:                                             |
|   It was the best of times,                                      |
|                                                                  |
| Comment:                                                         |
|   This opening line sets the entire tone.                        |
+------------------------------------------------------------------+
```

---

## Running Tests

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install pytest
pytest tests/ -v
```

Expected output: **27 passed**

---

## Methodology

This project applies **object-oriented programming** principles:

- **Encapsulation** - each class owns its data and the logic that operates on it
- **Composition** - `Annotation` holds references to `User` and `Book` rather than duplicating data
- **Single Responsibility** - `User` manages identity, `Book` manages content, `Annotation` manages the annotation logic

---

## Expected Impact

| Benefit | Description |
|---|---|
| Enhanced learning | Active annotation improves comprehension of complex texts |
| Interactive experience | Transforms passive reading into participatory engagement |
| Scalable design | Adaptable from individual use to institutional platforms (schools, libraries, book clubs) |

---

## License

For academic use - CS-1410, Southern Utah University, Spring 2026.
