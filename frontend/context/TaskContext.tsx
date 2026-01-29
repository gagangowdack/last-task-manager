import React, { createContext, useState, ReactNode } from 'react';

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Completed';
};

export type TaskContextType = {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTaskStatus: (id: string) => void;
};

export const TaskContext = createContext<TaskContextType>(
  {} as TaskContextType
);

type Props = {
  children: ReactNode;
};

export default function TaskProvider({ children }: Props): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTaskStatus = (id: string) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;

        const nextStatus =
          task.status === 'Pending'
            ? 'In Progress'
            : task.status === 'In Progress'
            ? 'Completed'
            : 'Pending';

        return { ...task, status: nextStatus };
      })
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTaskStatus }}>
      {children}
    </TaskContext.Provider>
  );
}
