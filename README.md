# Interactive Intellectual History Map

An interactive web application for exploring the connections between thinkers, movements, and ideas throughout Western intellectual history.

## Features

- **Interactive Network Graph**: Visualize the relationships between different thinkers and movements
- **Detailed Information**: Click on any node to see:
  - Summary of their thought and contributions
  - Who influenced them (and how)
  - Who they influenced (and how)
  - Important works with summaries
  - Inspiration chains for each work
- **Saveable Notes**: Add personal notes to any figure or movement (saved locally in your browser)
- **Search Functionality**: Quickly find specific thinkers, movements, or works
- **Visual Indicators**: Nodes with notes are marked with a yellow indicator

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

To create a production web build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Basic Features

- **Click nodes** in the graph to view detailed information
- **Search** for specific figures or movements using the search bar
- **Add notes** in the detail modal - they're automatically saved to your browser's local storage
- **Explore works** by expanding the "Important Works" section in each node's detail view

### Reading Progress System

The app includes a sophisticated reading progress tracking system with prerequisites:

- **Check off works you've read**: Click the checkbox next to any work to mark it as read
- **Prerequisites**: Some works require reading other works first. For example:
  - You need to read Plato's Republic before reading Aristotle's Nicomachean Ethics
  - You need to read Hume before reading Kant
  - You need to read Hegel before reading Marx
- **Locked works**: Works that require prerequisites you haven't read yet will be:
  - Shown with a red border and lock icon 🔒
  - Grayed out and disabled
  - Display a list of missing prerequisites when expanded
- **Unlocked works**: Once you've read the prerequisites, works become:
  - Available with a normal border
  - Checkable with the checkbox
- **Read works**: Works you've marked as read will be:
  - Highlighted in green
  - Show a checkmark ✓
  - Display a "Read" badge

### Examples

- **Plato → Aristotle**: Read "Republic (Plato)" to unlock "Nicomachean Ethics (Aristotle)"
- **Hume → Kant**: Read Enlightenment works to unlock Kant's Critiques
- **Hegel → Marx**: Read Hegel's "Phenomenology of Spirit" to unlock Marx's works
- **Multiple prerequisites**: Some works like "Capital" require multiple prerequisites

Your reading progress is automatically saved to local storage and persists between sessions.

## Technology Stack

- React 18
- Vite
- react-force-graph-2d for network visualization
- Tailwind CSS for styling
- Lucide React for icons

## Data Structure

The intellectual history data includes:
- Ancient Near East and Hebrew Bible
- Classical Greek philosophy and literature
- Roman and Late Antiquity
- Medieval period
- Renaissance and Early Modern
- Enlightenment and Romanticism
- 19th-20th Century Modernity
- Contemporary Theory

Each node contains information about influences, works, and their place in the intellectual tradition.
