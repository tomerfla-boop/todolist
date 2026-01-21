# Task Manager Application

A modern, responsive Task Manager built with React 19 + Vite.

## Features

- **Component Architecture**: Modular and reusable components.
- **Task Management**: Add, Edit, Delete, Toggle Completion.
- **Filtering**: View All, Active, or Completed tasks.
- **Persistence**: Tasks are saved to LocalStorage.
- **Bonus**: Batch actions (Clear Completed, Mark All Completed).

## Component Structure

- **App**: Main container, state holder, and controller.
- **TaskForm**: Input for adding new tasks.
- **FilterBar**: Controls for filtering tasks.
- **TaskList**: Renders the list of tasks.
- **TaskItem**: Individual task display with edit/delete actions.
- **Stats**: Displays active task count.

## How to Run

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Open http://localhost:5173

## Technologies

- React 19
- Vite
- Vanilla CSS (Custom Properties)
