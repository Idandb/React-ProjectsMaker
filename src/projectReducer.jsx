// ----- projectReducer.js -----
import { ACTIONS } from './actions';
import { v4 as uuidv4 } from 'uuid';

export const projectReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_PROJECT: {
      const newProject = {
        id: uuidv4(),
        ...action.payload,
        tasks: []
      };
      return {
        ...state,
        projects: [...state.projects, newProject],
        selectedProjectId: newProject.id,
        isAddingProject: false
      };
    }

    case ACTIONS.DELETE_PROJECT:
      return {
        ...state,
        projects: state.projects.filter(p => p.id !== action.payload),
        selectedProjectId: state.selectedProjectId === action.payload ? null : state.selectedProjectId
      };

    case ACTIONS.SELECT_PROJECT:
      return {
        ...state,
        selectedProjectId: action.payload,
        isAddingProject: false
      };

    case ACTIONS.SET_ADDING_PROJECT:
      return {
        ...state,
        isAddingProject: action.payload
      };

    case ACTIONS.ADD_TASK: {
      const newTask = {
        id: uuidv4(),
        name: action.payload.taskName
      };
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.projectId
            ? { ...project, tasks: [...project.tasks, newTask] }
            : project
        )
      };
    }

    case ACTIONS.DELETE_TASK:
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.filter(task => task.id !== action.payload.taskId)
              }
            : project
        )
      };

    default:
      return state;
  }
};
