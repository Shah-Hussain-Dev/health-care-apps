import { configureStore } from '@reduxjs/toolkit'

import registrationReducer from "../reducers/registrationSlice"
import foodLogReducer from "../reducers/foodLogsSlice"
import appointmentReducer from "../reducers/bookappointmentSlice"
import switchUserReducer  from "../reducers/currentUserSlice"
import userLocationReducer  from "../reducers/userLocationSlice"
import vendorReducer from "../reducers/vendorSlice";
import assessmentReducer from "../reducers/healthAssessmentSlice";
import abhaReducer from "../reducers/abhaSlice";
export const store = configureStore({
    reducer: {
     registration: registrationReducer,
     foodLogs: foodLogReducer,
     appointment:appointmentReducer,
     currentUser: switchUserReducer,
     userLocation: userLocationReducer,
     currentVendor:vendorReducer,
     assessment: assessmentReducer,
     abha: abhaReducer,
    }
  })

  // Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch