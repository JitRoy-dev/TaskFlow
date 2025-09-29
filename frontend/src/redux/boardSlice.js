import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { boardAPI, listAPI, cardAPI } from '../services/api';

// Board actions
export const fetchBoards = createAsyncThunk('boards/fetchAll', async (_, thunkAPI) => {
    try {
        const response = await boardAPI.getBoards();
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch boards');
    }
});

export const fetchBoard = createAsyncThunk('boards/fetchOne', async (id, thunkAPI) => {
    try {
        const response = await boardAPI.getBoard(id);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch board');
    }
});

export const createBoard = createAsyncThunk('boards/create', async (boardData, thunkAPI) => {
    try {
        const response = await boardAPI.createBoard(boardData);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to create board');
    }
});

// List actions
export const createList = createAsyncThunk('boards/createList', async (listData, thunkAPI) => {
    try {
        const response = await listAPI.createList(listData);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to create list');
    }
});

// Card actions
export const createCard = createAsyncThunk('boards/createCard', async (cardData, thunkAPI) => {
    try {
        const response = await cardAPI.createCard(cardData);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to create card');
    }
});

export const updateCard = createAsyncThunk('boards/updateCard', async ({ id, updates }, thunkAPI) => {
    try {
        const response = await cardAPI.updateCard(id, updates);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to update card');
    }
});

const boardSlice = createSlice({
    name: 'boards',
    initialState: {
        boards: [],
        currentBoard: null,
        isLoading: false,
        isError: false,
        message: '',
    },
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.message = '';
        },
        clearCurrentBoard: (state) => {
            state.currentBoard = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch boards
            .addCase(fetchBoards.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchBoards.fulfilled, (state, action) => {
                state.isLoading = false;
                state.boards = action.payload;
            })
            .addCase(fetchBoards.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Fetch single board
            .addCase(fetchBoard.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchBoard.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentBoard = action.payload;
            })
            .addCase(fetchBoard.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Create board
            .addCase(createBoard.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createBoard.fulfilled, (state, action) => {
                state.isLoading = false;
                state.boards.push(action.payload);
            })
            .addCase(createBoard.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Create list
            .addCase(createList.fulfilled, (state, action) => {
                if (state.currentBoard) {
                    state.currentBoard.lists.push(action.payload);
                }
            })
            // Create card
            .addCase(createCard.fulfilled, (state, action) => {
                if (state.currentBoard) {
                    state.currentBoard.cards.push(action.payload);
                }
            })
            // Update card
            .addCase(updateCard.fulfilled, (state, action) => {
                if (state.currentBoard) {
                    const cardIndex = state.currentBoard.cards.findIndex(
                        card => card._id === action.payload._id
                    );
                    if (cardIndex !== -1) {
                        state.currentBoard.cards[cardIndex] = action.payload;
                    }
                }
            });
    },
});

export const { reset, clearCurrentBoard } = boardSlice.actions;
export default boardSlice.reducer;