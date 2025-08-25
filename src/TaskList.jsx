// ----- TaskList.js -----
import React, { useRef } from 'react';
import TaskItem from './TaskItem';
import { useProjectContext } from './ProjectContext';

const TaskList = ({ tasks }) => {
  const { addTask, selectedProjectId } = useProjectContext();
  const taskInputRef = useRef();

  const handleAddTask = () => {
    const taskName = taskInputRef.current.value.trim();
    if (taskName) {
      addTask(selectedProjectId, taskName);
      resetInput();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAddTask();
  };

  const resetInput = () => {
    taskInputRef.current.value = '';
    taskInputRef.current.focus();
  };

  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold mb-2">משימות</h3>
      <div className="mb-4">
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
      <div className="border-t pt-4">
        <input
          ref={taskInputRef}
          type="text"
          placeholder="הוסף משימה חדשה..."
          className="w-full p-2 border rounded mb-2"
          onKeyPress={handleKeyPress}
        />
        <button
          onClick={handleAddTask}
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          הוסף משימה
        </button>
      </div>
    </div>
  );
};

export default TaskList;
