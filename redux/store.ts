import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import authReducer from "./slices/AuthSlice";
import nationalitiesReducer from "./slices/NationalitiesSlice";
import questionsReducer from "./slices/AvatarQuestionsSlice";
import excursionsReducer from "./slices/ExcursionsSlice";
import vibesReducer from "./slices/VibesSlice";
import packagesReducer from "./slices/PackagesSlice";
import myProgramReducer from "./slices/MyProgramSlice";
import featuredExcursionsReducer from "./slices/FeaturedExcursionsSlice";
import excursionByIdReducer from "./slices/ExcursionByIdSlice";
import cartHistoryReducer from "./slices/MyTripsSlice";
import userProfileReducer from "./slices/UserProfileSlice";
import faqReducer from "./slices/FaqSlice";
import reviewsReducer from "./slices/ReviewsSlice";
import wishlistsReducer from "./slices/WishlistSlice";
import familyReducer from "./slices/FamiliesSlice";

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  // whitelist: ['auth'], // Only persist auth state
  // blacklist: ['post', 'comments'] // Don't persist these
};

const rootReducer = combineReducers({
  auth: authReducer,
  nationalities: nationalitiesReducer,
  questions: questionsReducer,
  excursions: excursionsReducer,
  featuredExcursions: featuredExcursionsReducer,
  vibes: vibesReducer,
  packages: packagesReducer,
  myProgram: myProgramReducer,
  excursionById: excursionByIdReducer,
  cartHistory: cartHistoryReducer,
  userProfile: userProfileReducer,
  faq: faqReducer,
  reviews: reviewsReducer,
  wishlists: wishlistsReducer,
  family: familyReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
