import { useReducer } from "react";

interface State {
  count: number;
  isClicked: boolean;
}

type Action =
  | { type: "CLICK_START" }
  | { type: "RESET_CLICK_EFFECT" }
  | { type: "RESET_COUNT" };

export function buttonReducer(state: State, action: Action): State {
  switch (action.type) {
    case "CLICK_START":
      return {
        ...state,
        count: state.count + 1,
        isClicked: true,
      };
    case "RESET_CLICK_EFFECT":
      return {
        ...state,
        isClicked: false,
      };
    case "RESET_COUNT":
      return {
        ...state,
        count: 0,
      };
    default:
      return state;
  }
}

export function useButtonReducer() {
  const [state, dispatch] = useReducer(buttonReducer, {
    count: 0,
    isClicked: false,
  });
  const handleClick = () => {
    dispatch({ type: "CLICK_START" });
    setTimeout(() => {
      dispatch({ type: "RESET_CLICK_EFFECT" });
    }, 250);
  };
  const handleResetCount = () => {
    dispatch({ type: "RESET_COUNT" });
  };
  return { state, handleClick, handleResetCount, useButtonReducer };
}
