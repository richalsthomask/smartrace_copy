import { createSlice, nanoid } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface ToastNotificationState {
  notifications: any[];
}

const initialState: ToastNotificationState = {
  notifications: [],
};

const toastNotificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    createNotification: (state, action) => {
      state.notifications.push({
        id: nanoid(),
        type:
          typeof action?.payload.type != "undefined" &&
          action?.payload.type != ""
            ? action?.payload.type
            : "error",
        message: action?.payload?.message,
        description: action?.payload.description || "",
        displayed: false,
      });
    },
    updateNotification: (state, action) => {
      let item = state.notifications.find(
        (noti) => noti.id === action?.payload
      );
      if (item) {
        state.notifications.find(
          (noti) => noti.id === action?.payload
        ).displayed = true;
      }
    },
  },
});

export default toastNotificationSlice.reducer;

// Actions
export const { createNotification, updateNotification } =
  toastNotificationSlice.actions;

export const selectNotificationById = (state: any, notifyId: any) =>
  state.notifications.find((noti: any) => noti.id === notifyId);
