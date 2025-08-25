// ----- TaskItem.js -----
import React from 'react';
import { useProjectContext } from './ProjectContext';

const TaskItem = ({ task }) => {
  const { deleteTask, selectedProjectId } = useProjectContext();

  const handleDelete = () => {
    deleteTask(selectedProjectId, task.id);
  };

  return (
    <div className="p-2 bg-gray-50 rounded border mb-2 flex justify-between items-center">
      <span>{task.name}</span>
      <button onClick={handleDelete} className="text-red-500 text-sm">
        מחק
      </button>
    </div>
  );
};

export default TaskItem;
