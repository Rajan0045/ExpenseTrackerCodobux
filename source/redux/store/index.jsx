import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import expenseReducer from "../slices/expenseSlice";

const rootReducer = combineReducers({
    expense: expenseReducer,
});

const persistConfig = {
    key: "root",
    storage: AsyncStorage,
    whitelist: ["expense"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);

export default store;