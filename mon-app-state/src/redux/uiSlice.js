import { createSlice, nanoid } from '@reduxjs/toolkit';

// Défi 3 : second slice pour les notifications toast
const initialState = {
    message: '',
    visible: false,
    id: null // change à chaque toast pour relancer le minuteur de 3 s
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState,

    reducers: {
        showToast: {
            reducer: (state, action) => {
                state.message = action.payload.message;
                state.id = action.payload.id;
                state.visible = true;
            },
            // prepare : génère l'id hors du reducer (qui doit rester pur)
            prepare: (message) => ({ payload: { message, id: nanoid() } })
        },

        hideToast: (state) => {
            state.visible = false;
            state.message = '';
        }
    }
});

export const { showToast, hideToast } = uiSlice.actions;

export default uiSlice.reducer;
