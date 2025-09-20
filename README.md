# 🦸 Avengers Student & Instructor App

A simple JavaScript project that demonstrates **ES6 Classes**, **Promises**, **Async/Await**, and DOM rendering.  
The theme is inspired by the Avengers — with **students (studyante)** and **instructors (maestro)** represented as objects.

---

## 🚀 Features
- Define `Student` and `Instructor` classes
- Create objects for **3 students** and **2 instructors**
- Display introductions for students and instructors in the console
- Fetch external JSON data using:
  - **Promise (`then`) version**
  - **Async/Await version**
- Render students, courses, and instructors dynamically into the DOM
- Highlight students older than 21 in **red + bold**
- Map **courses → instructors** automatically

---

## 📂 Project Structure
project/
│-- index.html
│-- app.js
│-- style.css
│-- data/
│ └── students.json


---

## 📜 How to Run
1. Clone or download this repository  
2. Make sure your project has the following files:
   - `index.html` with a `<div id="output"></div>`
   - `app.js` (JavaScript logic)
   - `style.css` (optional styling, e.g., Avengers theme)
   - `data/students.json` (sample JSON data)
3. Open **index.html** in your browser  
4. Open the **DevTools Console** to see logs from students and instructors  

---

## 🖼️ Preview

### Student, Course & Instructor List
![Image Preview 1](image1.png)

### Course Assignments
![Image Preview 2](image2.png)

---

## 🛠 Example JSON (`students.json`)
```json
{
  "students": [
    { "id": 1001, "name": "Peter Parker", "age": 20, "course": "Computer Science" },
    { "id": 1002, "name": "Wanda Maximoff", "age": 23, "course": "Data Science" },
    { "id": 1003, "name": "Clint Barton", "age": 22, "course": "Information Technology" }
  ],
  "courses": [
    { "title": "Computer Science", "description": "Programming and systems." },
    { "title": "Data Science", "description": "Data analysis and machine learning." }
  ],
  "instructors": [
    { "id": 2001, "name": "Tony Stark", "subject": "Computer Science" },
    { "id": 2002, "name": "Bruce Banner", "subject": "Data Science" }
  ]
}

## 🎯 Learning Goals

- Practice object-oriented programming in JavaScript

- Learn fetch API with both then and async/await

- DOM manipulation with innerHTML

- JSON data integration
