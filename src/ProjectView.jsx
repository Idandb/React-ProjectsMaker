// ----- ProjectView.js -----
import React, { useState } from 'react';
import TaskList from './TaskList';

const ProjectView = ({
  project,
  isAddingProject,
  onDeleteProject,
  onAddProject,
  onCancelAdd
}) => {
  const [projectName, setProjectName] = useState('');
  const [projectContent, setProjectContent] = useState('');
  const [projectDate, setProjectDate] = useState('');

  const resetForm = () => {
    setProjectName('');
    setProjectContent('');
    setProjectDate('');
  };

  const handleSave = () => {
    if (projectName.trim() && projectContent.trim() && projectDate) {
      onAddProject({
        name: projectName.trim(),
        content: projectContent.trim(),
        date: projectDate
      });
      resetForm();
    }
  };

  const handleCancel = () => {
    resetForm();
    onCancelAdd();
  };

  if (isAddingProject) {
    return (
      <div className="w-2/3 p-6 bg-white border-r">
        <h2 className="text-2xl font-bold mb-4">הוסף פרויקט חדש</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              שם הפרויקט
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="שם הפרויקט..."
              className="w-full p-3 border rounded text-lg"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              תוכן הפרויקט
            </label>
            <textarea
              value={projectContent}
              onChange={(e) => setProjectContent(e.target.value)}
              placeholder="תאר את הפרויקט..."
              className="w-full p-3 border rounded h-32 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              תאריך
            </label>
            <input
              type="date"
              value={projectDate}
              onChange={(e) => setProjectDate(e.target.value)}
              className="w-full p-3 border rounded text-lg"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              שמור
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              ביטול
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="w-2/3 p-6 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-xl">
          בחר פרויקט מהרשימה או הוסף פרויקט חדש
        </p>
      </div>
    );
  }

  return (
    <div className="w-2/3 p-6 bg-white">
      <div className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-2">{project.name}</h2>
          <div className="bg-gray-50 p-4 rounded mb-4">
            <h3 className="font-semibold text-gray-700 mb-2">תוכן הפרויקט:</h3>
            <p className="text-gray-600 whitespace-pre-wrap">{project.content}</p>
          </div>
          <div className="text-sm text-gray-500">
            <strong>תאריך:</strong>{' '}
            {new Date(project.date).toLocaleDateString('he-IL')}
          </div>
        </div>
        <button
          onClick={() => onDeleteProject(project.id)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 ml-4"
        >
          מחק פרויקט
        </button>
      </div>
      <TaskList tasks={project.tasks || []} />
    </div>
  );
};

export default ProjectView;
