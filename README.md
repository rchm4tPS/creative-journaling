# Creative Journaling App 📔✨

An immersive, interactive digital journaling and planning application built with React and Vite. This app brings the tactile experience of a physical journal into the digital world with realistic page turns, dynamic themes, and comprehensive planning spreads.

## 🌟 Features

- **Realistic Book Experience**: Enjoy smooth page-turning animations and accompanying sound effects that mimic a real physical journal.
- **Dynamic Time-Based Backgrounds**: The app's background automatically shifts its color palette based on the time of day, transitioning from bright wood tones at noon to dark blues at midnight.
- **Comprehensive Spreads**:
  - **Yearly & Monthly Covers**: Organize your journal chronologically.
  - **Glance Calendar**: A quick overview of your month.
  - **Mood & Habits Tracker**: Stay on top of your daily goals and emotions.
  - **Weekly Spreads**: Detailed planning layouts for each week.
- **Persistent Data**: Your journal's structure and added months are automatically saved to your browser's local storage.
- **Responsive Design**: The journal scales dynamically to fit perfectly on any screen size while maintaining its intended aspect ratio.
- **Interactive Navigation**: Easily jump between different spreads using the built-in context menu.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Vanilla CSS with custom CSS variables and an engaging design system.
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Hooks (`useState`, `useEffect`, `useRef`) with `localStorage` integration.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository and navigate to the project folder (if you haven't already):
   ```bash
   cd creative-journaling
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server, run:
```bash
npm run dev
```
Then open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

## 📂 Project Structure

- `src/components/` - Reusable UI components including the `JournalBook` and `ContextMenu`.
- `src/components/pages/` - Individual journal spread templates (Cover, Calendar, Weekly, Mood, etc.).
- `src/App.jsx` - Main application logic, state management, and time-based background calculations.
- `src/index.css` & `src/App.css` - Global styles, CSS variables, and layout utilities.
- `public/assets/` - Static assets including audio files for page turns.

## 💡 Usage Tips

- Use the **Time Slider** (located at the bottom left) to test out the dynamic background colors by overriding the real-time clock.
- Navigate to the **Add Next Month** spread at the end of your journal to generate new pages dynamically as time progresses.
