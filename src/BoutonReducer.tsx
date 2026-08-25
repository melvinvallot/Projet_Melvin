import { useReducer } from "react";

export type BoutonStatus = "loading" | "success" | "error";

interface State {
  count: number;
  isClicked: boolean;
  isLoading: boolean;
  errorMessage: string | null;
}

const ReducerActions = {
  CLICK_START: "CLICK_START",
  RESET_CLICK_EFFECT: "RESET_CLICK_EFFECT",
  RESET_COUNT: "RESET_COUNT",
  API_START: "API_START",
  API_SUCCESS: "API_SUCCESS",
  API_ERROR: "API_ERROR",
};

type ActionType = typeof ReducerActions;

type Action = {
  type: ActionType[keyof ActionType];
};

export function buttonReducer(state: State, action: Action): State {
  switch (action.type) {
    case ReducerActions.CLICK_START:
      return {
        ...state,
        count: state.count + 1,
        isClicked: true,
      };
    case ReducerActions.RESET_CLICK_EFFECT:
      return {
        ...state,
        isClicked: false,
      };
    case ReducerActions.RESET_COUNT:
      return {
        ...state,
        count: 0,
      };
    case ReducerActions.API_START:
      return {
        ...state,
        isLoading: true,
        errorMessage: null,
      };
    case ReducerActions.API_SUCCESS:
      return {
        ...state,
        isLoading: false,
        errorMessage: null,
      };
    case ReducerActions.API_ERROR:
      return {
        ...state,
        isLoading: false,
        errorMessage: "An error occurred",
      };
    default:
      return state;
  }
}

export function useButtonReducer() {
  const [state, dispatch] = useReducer(buttonReducer, {
    count: 0,
    isClicked: false,
    isLoading: false,
    errorMessage: null,
  });

  const handleClick = () => {
    dispatch({ type: ReducerActions.CLICK_START });
    setTimeout(() => {
      dispatch({ type: ReducerActions.RESET_CLICK_EFFECT });
    }, 250);
  };

  const handleResetCount = () => {
    dispatch({ type: ReducerActions.RESET_COUNT });
  };

  const startApi = () => dispatch({ type: ReducerActions.API_START });
  const apiSuccess = () => dispatch({ type: ReducerActions.API_SUCCESS });
  const apiError = () => dispatch({ type: ReducerActions.API_ERROR });
  return {
    state,
    handleClick,
    handleResetCount,
    startApi,
    apiSuccess,
    apiError,
  };
}

//https://redux-toolkit.js.org/
//redux-persist
// extension Redux DevTools
