import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type FeedbackType = "success" | "warning" | "error";

interface FeedbackState {
  isOpen: boolean;
  type: FeedbackType;
  title: string;
  message: string;
  duration: number;
}

const initialState: FeedbackState = {
  isOpen: false,
  type: "success",
  title: "",
  message: "",
  duration: 3000,
};

interface ShowFeedbackPayload {
  type: FeedbackType;
  title: string;
  message: string;
  duration?: number;
}

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    showFeedback: (state, action: PayloadAction<ShowFeedbackPayload>) => {
      state.isOpen = true;
      state.type = action.payload.type;
      state.title = action.payload.title;
      state.message = action.payload.message;
      state.duration = action.payload.duration ?? 3000;
    },

    hideFeedback: (state) => {
      state.isOpen = false;
    },
  },
});

export const { showFeedback, hideFeedback } = feedbackSlice.actions;

export default feedbackSlice.reducer;
