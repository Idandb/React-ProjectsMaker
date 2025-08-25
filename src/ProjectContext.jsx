// ----- ProjectContext.js -----
import React, { createContext, useContext, useReducer, useMemo } from 'react';
import { projectReducer } from './projectReducer';
import { ACTIONS } from './actions';

const ProjectContext = createContext();

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjectContext must be used within ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const initialState = {
    projects: [],
    selectedProjectId: null,
    isAddingProject: false
  };

  const [state, dispatch] = useReducer(projectReducer, initialState);

  const actions = {
    addProject: (projectData) =>
      dispatch({
        type: ACTIONS.ADD_PROJECT,
        payload: projectData
      }),

    deleteProject: (projectId) =>
      dispatch({
        type: ACTIONS.DELETE_PROJECT,
        payload: projectId
      }),

    selectProject: (projectId) =>
      dispatch({
        type: ACTIONS.SELECT_PROJECT,
        payload: projectId
      }),

    setAddingProject: (isAdding) =>
      dispatch({
        type: ACTIONS.SET_ADDING_PROJECT,
        payload: isAdding
      }),

    addTask: (projectId, taskName) =>
      dispatch({
        type: ACTIONS.ADD_TASK,
        payload: { projectId, taskName }
      }),

    deleteTask: (projectId, taskId) =>
      dispatch({
        type: ACTIONS.DELETE_TASK,
        payload: { projectId, taskId }
      })
  };

  const selectedProject = state.projects.find(p => p.id === state.selectedProjectId);

  // useMemo למניעת רינדורים מיותרים
  const value = useMemo(
    () => ({
      ...state,
      selectedProject,
      ...actions
    }),
    [state, selectedProject]
  );

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
};
