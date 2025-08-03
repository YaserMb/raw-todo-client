import React, { useState } from 'react';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import useTasks from '../hooks/useTasks';
import useAuth from '../hooks/useAuth';

const TasksPage = () => {
  const { tasks, addTask, toggleTask, removeTask, error, setError } = useTasks();
  const { logout, user } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const createTask = async (taskData) => {
    await addTask(taskData);
    setShowModal(false);
  };

  const handleDeleteTask = async (taskId) => {
    await removeTask(taskId);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header with logout */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-center sm:text-left">
            <h1 className="text-4xl font-bold text-black mb-2">My Tasks</h1>
            <p className="text-gray-600 text-lg">Stay organized and productive</p>
          </div>
          <button
            onClick={() => logout(user.id)}
            className="btn-ghost flex items-center gap-2 px-6 py-3"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Add Task Form */}
          <div className="lg:col-span-1">
            {showModal ? (
              <div className="space-y-4">
                <TaskForm onSubmit={createTask} />
                <button
                  onClick={() => { setShowModal(false); setError(null); }}
                  className="btn-secondary w-full"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowModal(true)}
                className="minimal-card rounded-xl p-8 w-full text-center border-2 border-dashed border-gray-300 hover:border-gray-400 transition-all duration-200 group"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-black font-semibold text-lg">Add New Task</h3>
                    <p className="text-gray-600 text-sm">Click to create a task</p>
                  </div>
                </div>
              </button>
            )}
          </div>

          {/* Tasks List */}
          
          <div className="lg:col-span-2">
            {error && (
    <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg mb-6 flex items-start justify-between">
      <div className="flex-1">{error}</div>
      <button
        onClick={() => setError(null)}
        className="ml-4 text-red-500 hover:text-red-700 focus:outline-none"
        aria-label="Close error message"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )}
            <div className="minimal-card rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-black">Your Tasks</h2>
                <div className="text-gray-600 text-sm">
                  {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
                </div>
              </div>

              {tasks.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-2">No tasks yet!</h3>
                  <p className="text-gray-600">Create your first task to get started with organizing your day.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {tasks.length > 0 && tasks.map(task => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={() => toggleTask(task.id, !task.completed)}
                      onDelete={() => handleDeleteTask(task.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TasksPage;