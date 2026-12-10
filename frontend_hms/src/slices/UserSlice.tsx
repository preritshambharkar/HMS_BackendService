import { createSlice } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';

const userSlice = createSlice({
    name: 'user',
    initialState: localStorage.getItem('token') ? jwtDecode(localStorage.getItem('token') || '') : {},
    reducers: {
        setUser: (state, action) => {
            state = action.payload;
            localStorage.setItem('userDetails', JSON.stringify(action.payload));
            return state;
        },
        removeUser: (state, action) => {
            localStorage.removeItem('token');
            localStorage.removeItem('userDetails');
            state = {};
        }
    }
})

export const { removeUser, setUser } = userSlice.actions;
export default userSlice.reducer;