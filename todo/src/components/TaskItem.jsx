import React from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <div className={`group flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 ${task.completed ? 'opacity-75' : ''}`}>
      <div className="flex items-center space-x-4 flex-1">
        <div className="relative">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={onToggle}
            className="h-5 w-5 rounded border-2 border-gray-300 bg-white text-black focus:ring-2 focus:ring-black focus:ring-offset-0 transition-all duration-200"
          />
          {task.completed && (
            <svg className="absolute inset-0 h-5 w-5 text-black pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        <span className={`font-medium flex-1 transition-all duration-200 ${
          task.completed
            ? 'line-through text-gray-500'
            : 'text-black group-hover:text-black'
        }`}>
          {task.title}
        </span>
      </div>
      
      <button
        onClick={onDelete}
        className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
        title="Delete task"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default TaskItem;