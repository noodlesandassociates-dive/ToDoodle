ToDoodle - A Personal Lifestyle Management System

A simple To-Do List that helps homeowners organize their everyday responsibilities by priority and keep track of unfinished tasks.

  The problem

Managing everyday responsibilities can become overwhelming when there are several things that need to be done. I wanted to create a program that organizes these responsibilities by importance and helps people keep track of what they still need to complete.

  How to run it

You need nothing installed.

1. Open the live page - https://github.com/noodlesandassociates-dive/ToDoodle
2. Press F12 to open the browser's developer tools and select the Console tab to see the unfinished tasks organized by priority, followed by the total number of tasks remaining.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser. Press F12 and select the Console tab to view the results.

  What it looks like when it works

```
Personal Lifestyle Management System
Pay electric bill - Priority 1
Schedule annual checkup - Priority 1
Wash dishes - Priority 2
Wash laundry - Priority 2
Replace furnace filter - Priority 2
Create grocery list - Priority 2
Practice mindfulness - Priority 3
7 tasks remaining
```

  How I built it

- Written in JavaScript, HTML and CSS, first as a pen on CodePen, then kept here on GitHub.
- The data is invented.
- I decided to use three priority levels because it gives me a simple way to organize tasks by importance without making the program too complicated.
- AI use: I used AI to help plan my program, develop the code, review it, and prepare the project documentation. I kept the suggestions for filtering, sorting, and counting unfinished tasks, but rejected shortening the completed-task comparison because the original code was easier for me to understand.

  What I would change next

- Create an interactive dashboard that allows users to add, edit, complete, and organize tasks using color-coded categories.
- Eventually expand the program into a complete lifestyle management system with personalized household schedules, reminders, financial tools, health resources, and grocery shopping lists.

  Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: controls the basic font styling of the webpage
- `script.js`: holds the sample tasks, filters out completed tasks, sorts the remaining tasks by priority, displays them, and counts how many are left
- `plan.md`: my capstone plan from the course
