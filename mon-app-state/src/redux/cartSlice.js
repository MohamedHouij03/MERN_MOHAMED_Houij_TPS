import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'techstore_cart';
const PROMO_CODE = 'POLY2027';
const PROMO_PERCENT = 20;

// Défi 1 : charger les articles sauvegardés (ou [] si absent / corrompu)
const loadItems = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
};

const computeTotals = (items) => ({
    totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
});

const savedItems = loadItems();

const initialState = {
    items: savedItems,
    ...computeTotals(savedItems),
    discountPercent: 0 // Défi 2
};

// Recalcule les totaux et sauvegarde le panier (Défi 1)
const recalculateTotals = (state) => {
    const { totalCount, totalPrice } = computeTotals(state.items);
    state.totalCount = totalCount;
    state.totalPrice = totalPrice;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {
        // Ajoute un article (ou incrémente sa quantité)
        addItem: (state, action) => {
            const existing = state.items.find(
                (item) => item.id === action.payload.id
            );

            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }

            recalculateTotals(state);
        },

        // Retire une unité d'un article (payload = id)
        removeItem: (state, action) => {
            const existing = state.items.find(
                (item) => item.id === action.payload
            );

            if (existing) {
                if (existing.quantity > 1) {
                    existing.quantity -= 1;
                } else {
                    state.items = state.items.filter(
                        (item) => item.id !== action.payload
                    );
                }
            }

            recalculateTotals(state);
        },

        // Vide entièrement le panier
        clearCart: (state) => {
            state.items = [];
            state.totalCount = 0;
            state.totalPrice = 0;
            state.discountPercent = 0;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
        },

        // Défi 2 : 20 % de remise si le code est POLY2027
        applyPromoCode: (state, action) => {
            const code = String(action.payload).trim().toUpperCase();
            state.discountPercent = code === PROMO_CODE ? PROMO_PERCENT : 0;
        }
    }
});

export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;

export default cartSlice.reducer;
