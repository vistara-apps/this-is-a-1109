import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  subscriptionTier: 'free',
  dataSources: [],
  tasks: [],
  queries: [],
  currentView: 'dashboard',
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_SUBSCRIPTION':
      return { ...state, subscriptionTier: action.payload };
    case 'ADD_DATA_SOURCE':
      return { ...state, dataSources: [...state.dataSources, action.payload] };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'ADD_QUERY':
      return { ...state, queries: [...state.queries, action.payload] };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.taskId === action.payload.taskId ? { ...task, ...action.payload } : task
        ),
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}