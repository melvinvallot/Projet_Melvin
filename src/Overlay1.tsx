import { useSelector, useDispatch } from "react-redux";
import { closeOverlay } from "./store/overlaySlice";
import { RootState } from "./store/store";

export default function Overlay1() {
  const dispatch = useDispatch();
  const overlayState = useSelector((state: RootState) => state.overlay);
  const { isOpen, title, content } = overlayState;

  console.log("etat de l'overlay", overlayState);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overlay-backdrop"
      onClick={() => dispatch(closeOverlay())}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl transition-all overlay-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <button
            onClick={() => dispatch(closeOverlay())}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            ×
          </button>
        </div>
        <div>{content}</div>
      </div>
    </div>
  );
}
