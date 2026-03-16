# 🎯 Hexagone CVthèque (Student - CV Manager)

**School project - React / Vite**

A demonstration platform for the École Hexagone CVthèque, enabling:
- students to present their skills;
- staff to quickly review profiles;
- eventually, easier internship/alternance matching.

---

## 🧩 Project Overview

This project is built as a first functional internal CVthèque version, featuring:
- student profile (name, first name, age, title, location, bio),
- skills summary (total + advanced skills),
- skill level representation (stars),
- skill search and filtering,
- add new skills directly in the interface,
- project list with associated technologies.

---

## ⚙️ Main Features

- ✅ Student profile display (`StudentProfile`)
- ✅ Automatic skills summary (`SkillsSummary`)
- ✅ Filterable skill list (`SkillList` + `SkillItem`)
- ✅ Star-based skill level display (`SkillLevel`)
- ✅ Add skills via live form
- ✅ Decoupled components and simple configuration
- ✅ Responsive UI for desktop and mobile

---

## 📁 Project Structure

```bash
📦 student-cv/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectList.jsx
│   │   ├── SkillItem.jsx
│   │   ├── SkillList.jsx
│   │   ├── SkillLevel.jsx
│   │   ├── SkillsSummary.jsx
│   │   ├── StudentProfile.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
├── package.json
├── vite.config.js
├── README.md
```

---

## 🚀 Install & Run

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

Production mode:

```bash
npm run build
npm run preview
```

---

## 🛠️ Technical Details

- `App.jsx` manages the main state (`student`, `skills`, `projects`)
- `skills` is filtered via `searchSkill` and memoized with `useMemo` for optimization
- `SkillsSummary` calculates total and advanced skills
- `ProjectList` displays projects with a simple model
- empty `skills` shows a message "No skills available"

---

## 📜 License

This project is licensed under MIT.

```
MIT License

Copyright (c) 2026 École Hexagone

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Made with ❤️ by Hexagone School students (2026)
