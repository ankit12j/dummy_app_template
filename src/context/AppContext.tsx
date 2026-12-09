import React, { createContext, useContext, useReducer } from "react";

export interface AppState {
  activeTab: number;
  projectName: string;
  count: number;
}

export type Action =
  | { type: "SET_TAB"; payload: number }
  | { type: "SET_PROJECT_NAME"; payload: string }
  | { type: "SET_COUNT"; payload: number };

export const initialState: AppState = {
  activeTab: 0,
  projectName: "",
  count: 0,
};

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_TAB":
      return { ...state, activeTab: action.payload };
    case "SET_PROJECT_NAME":
      return { ...state, projectName: action.payload };
    case "SET_COUNT":
      return { ...state, count: action.payload };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
