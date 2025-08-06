import React from 'react';
import { 
  Header, ThemeProvider, TaskForm, TaskFilter, 
  TaskList, TaskStats 
} from './components';
import useTasks from './hooks/useTasks';
import './styles/animations.css';
import './App.css'

function App() {
    const {
    tasks,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    toggleFavorite,
    filteredTasks,
    taskCounts
  } = useTasks();
  const currentYear = new Date().getFullYear();
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300 dark:bg-gray-900 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <Header />

          <div className="space-y-8">
            <TaskStats tasks={tasks} />
            
            <TaskForm onAdd={addTask} />
            
            <TaskFilter 
              filter={filter} 
              onFilterChange={setFilter}
              taskCounts={taskCounts}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
            
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
              onToggleFavorite={toggleFavorite}
            />
          </div>

          {/* Footer */}
          <div className="mt-16 text-center">
            <div className="dark:text-gray-500 text-gray-400 text-sm">
              <p className="mb-2">Built with Love, Boredom, and Curiosity</p>
              <p>A modern task management solution for your portfolio.   © {currentYear} Opeoluwa Akinola. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
