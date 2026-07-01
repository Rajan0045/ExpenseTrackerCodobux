import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    expenses: [],
    categoryFilter: "All",
    dateFilter: null,
};

const expenseSlice = createSlice({
    name: "expense",
    initialState,
    reducers: {
        addExpense: (state, action) => {
            state.expenses.unshift(action.payload);
        },
        updateExpense: (state, action) => {
            const { id, data } = action.payload;
            const index = state.expenses.findIndex(item => item.id === id);
            if (index !== -1) {
                state.expenses[index] = {
                    ...state.expenses[index],
                    ...data,
                };
            }
        },
        deleteExpense: (state, action) => {
            state.expenses = state.expenses.filter(
                item => item.id !== action.payload
            );
        },
        setCategoryFilter: (state, action) => {
            state.categoryFilter = action.payload;
        },
        setDateFilter: (state, action) => {
            state.dateFilter = action.payload;
        },
        clearFilters: (state) => {
            state.categoryFilter = "All";
            state.dateFilter = null;
        },
        clearExpenses: (state) => {
            state.expenses = [];
        },
    },
});

export const {
    addExpense,
    updateExpense,
    deleteExpense,
    setCategoryFilter,
    setDateFilter,
    clearFilters,
    clearExpenses,
} = expenseSlice.actions;

export default expenseSlice.reducer;