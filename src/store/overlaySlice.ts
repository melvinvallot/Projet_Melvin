import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

interface OverlayState {
    isOpen: boolean;
    title: string;
    content: string;
}

const initialState: OverlayState = {
    isOpen: false,
    title: "",
    content: "",
}

export const overlaySlice = createSlice({
    name: "overlay",
    initialState,
    reducers: {
        openOverlay: (state, action: PayloadAction<{ title: string; content: string }>) => {
            state.isOpen = true;
            state.title = action.payload.title;
            state.content = action.payload.content;
        },
        closeOverlay: (state) => {
            state.isOpen = false;
            state.title = "";
            state.content = "";
        },
    },
})

export const { openOverlay, closeOverlay } = overlaySlice.actions;
export default overlaySlice.reducer;