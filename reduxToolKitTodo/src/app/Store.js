import {configureStore} from '@reduxjs/toolkit';
import todoReduser from '../feature/TodoSlice'
export const Store=configureStore({
    reducer:todoReduser
})