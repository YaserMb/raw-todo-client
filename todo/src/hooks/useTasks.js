import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask as updateTaskAPI, deleteTask } from '../api/tasks';
import useAuth from './useAuth';

const getTasksStorageKey = (userId) => {
  return `todo_tasks_backup_${userId}`;
};

const useTasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const userId = user ? user.id : null;
  
  
  const saveTasksToStorage = (tasksData) => {
    try {
      const storageKey = getTasksStorageKey(userId);
      console.log('userId:', userId );
      localStorage.setItem(storageKey, JSON.stringify({
        tasks: tasksData,
        timestamp: Date.now()
      }));
    } catch (err) {
      console.warn('Failed to save tasks to localStorage:', err);
    }
  };

  

  const loadTasksFromStorage = () => {
    try {
      const storageKey = getTasksStorageKey(userId);
      const stored = localStorage.getItem(storageKey);
      
      if (stored) {
        const storedTasks = JSON.parse(stored);
        
        if (storedTasks && Array.isArray(storedTasks.tasks)) {
          return storedTasks;
        }
      }
    } catch (err) {
      console.warn('Failed to load tasks from localStorage:', err);
    }
    return null;
  };


  const mergeTasks = (localTasks, apiTasks) => {
    const apiTasksMap = new Map(apiTasks.map(task => [task.id, task]));
    const mergedTasks = [...apiTasks];
    
    for (const localTask of localTasks) {
      if (!apiTasksMap.has(localTask.id)) {
        mergedTasks.push(localTask);
      }
    }
    
    return mergedTasks;
  };

  const updateTasksState = (tasksData, isFromAPI = false) => {
    if (isFromAPI) {
      const currentTasks = tasksData.length > 0 ? tasksData : loadTasksFromStorage() || [];
      const mergedTasks = mergeTasks(currentTasks, tasksData);
      setTasks(mergedTasks);
      saveTasksToStorage(mergedTasks);
    } else {
      setTasks(tasksData);
      saveTasksToStorage(tasksData);
    }
  };


  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      const tasksData = response.data.data || [];
      if (tasksData.length > 0 && tasksData[0].userId) {
        const apiUserId = tasksData[0].userId;
      }
      const normalizedTasks = tasksData.map(task => ({
        id: task._id,
        title: task.name,
        completed: task.completed,
        userId: task.userId 
      }));
          
      updateTasksState(normalizedTasks, true);
      setError(null);
    } catch (err) {
      const storedTasks = loadTasksFromStorage();
      if (storedTasks && storedTasks.tasks) {
        setError('Failed to fetch tasks from server. Showing cached data.');
        if (storedTasks && tasks.length === 0) {
          setTasks(storedTasks);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedTasks = loadTasksFromStorage();
    if (storedTasks && Array.isArray(storedTasks.tasks)) {
      setTasks(storedTasks.tasks);
      setLoading(false);
    }
    fetchTasks();
  }, []);

  const addTask = async (taskData) => {
    try {
      setError(null);
      const apiTaskData = {
        name: taskData.title
      };
      const response = await createTask(apiTaskData);
    
      
      const newTask = {
        id: response.data.data._id || response.data.id,
        title: response.data.data.name || response.data.title,
        completed: response.data.data.completed || false
      };

          
      const updatedTasks = [...tasks, newTask];
      updateTasksState(updatedTasks, false);
      return newTask;
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      }
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await updateTaskAPI(id, taskData);
      const updatedTask = {
        id: response.data.data._id || response.data.id,
        title: response.data.data.name || response.data.title,
        completed: response.data.completed
      };
      const updatedTasks = tasks.map(task => task.id === id ? updatedTask : task);
      updateTasksState(updatedTasks, false);
      return updatedTask;
    } catch (err) {
      setError('Failed to update task');
      throw err;
    }
  };

  const removeTask = async (id) => {
    try {
      await deleteTask(id);
      const updatedTasks = tasks.filter(task => task.id !== id);
      updateTasksState(updatedTasks, false);
    } catch (err) {
      setError('Failed to delete task');
      throw err;
    }
  };

  const toggleTask = async (id, completed) => {
    try {
      const response = await updateTaskAPI(id, { completed });
      
      const updatedTask = {
        id: response.data.data._id || response.data.id,
        title: response.data.data.name || response.data.title,
        completed: response.data.data.completed
      };
      
      const updatedTasks = tasks.map(task => task.id === id ? updatedTask : task);
      updateTasksState(updatedTasks, false);
    } catch (err) {
      setError('Failed to toggle task');
      throw err;
    }
  };

  return { tasks, loading, error, fetchTasks, addTask, updateTask, removeTask, toggleTask,setError };
};

export default useTasks;
