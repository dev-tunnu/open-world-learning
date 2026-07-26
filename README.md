# 🎓 Open-World Learning: 3D Interactive Platform

Welcome to **Open-World Learning**—a stunning, open-world 3D game and tutoring platform designed to revolutionize how engineering students master their syllabus and prepare for exams using Previous Year Questions (PYQs). 

Instead of reading boring PDFs, you can explore a live 3D cybernetic campus, approach interactive Unit Pedestals, and engage with the **Stark AI Master Tutor**!

## ✨ Features

- **Cyber-Campus Exploration**: 3rd-person controls in a rich sci-fi environment with neon highways and 5 custom architectural zones (CN, ML, CD, M3, PM).
- **Interactive Unit Pedestals**: Approach any glowing pedestal in a zone and press `E` to enter the Exam Mastery Station.
- **Exhaustive PYQ Database**: Highly detailed topic breakdowns for 25 units including definition, depth level, PYQ necessity weightage (⭐⭐⭐ Must-Do), and real mathematical performance graphs.
- **AI Master Tutor**: A simulated AI assistant built directly into the pedestal UI that breaks down complex topics, offers complete lectures, and generates PYQ mock quizzes on demand.
- **Progress Tracking**: Keep track of what you've mastered. Mastery is visually represented in the 3D world!

## 🚀 Quick Start (Local Setup)

To run this platform on your local machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dev-tunnu/open-world-learning.git
   cd open-world-learning
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Explore:** Open your browser to `http://localhost:5173` (or whichever port Vite provides) and start exploring the campus!

## 🎮 Controls & Instructions for Use

- **Movement**: Use `W`, `A`, `S`, `D` or the `Arrow Keys` to move your character.
- **Camera/Looking**: Drag with your mouse (Left Click + Drag) to rotate the camera around the player. Your character will steer in the direction the camera is facing when you move forward.
- **Fast Travel**: Use the **Map** button in the Top Navigation bar to instantly teleport to any of the 5 campus zones.
- **Interact**: Walk up to any glowing Unit Pedestal. When prompted, press `E` on your keyboard to open the **Unit Topics Explorer & AI Tutor**.
- **Mastery**: Inside a unit overlay, click the "Mark as Mastered" button to save your progress.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **3D Graphics**: Three.js, React Three Fiber (@react-three/fiber), and React Three Drei (@react-three/drei)
- **Styling**: Tailwind CSS v4
- **Charts & Data Visualization**: Chart.js + React-Chartjs-2
- **Icons**: Lucide React
