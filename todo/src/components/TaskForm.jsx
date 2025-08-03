import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';

const TaskForm = ({ onSubmit, initialTitle = '' }) => {
  const [title, setTitle] = useState(initialTitle);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitForm = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsSubmitting(true);
    try {
      await onSubmit({ title });
      setTitle('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="minimal-card rounded-xl p-6">
      <h3 className="text-lg font-semibold text-black mb-4">Add New Task</h3>
      <form onSubmit={submitForm} className="space-y-4">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full bg-gray-50 border border-gray-300 text-black placeholder-gray-400 rounded-lg px-4 py-3 focus:ring-2 focus:ring-black focus:border-black transition-all duration-200"
          disabled={isSubmitting}
        />
        <div className="flex gap-3">
          <Button 
            type="submit" 
            disabled={!title.trim() || isSubmitting}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Adding...
              </div>
            ) : (
              'Add Task'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;