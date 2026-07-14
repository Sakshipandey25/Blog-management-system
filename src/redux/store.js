import { configureStore } from '@reduxjs/toolkit'
import blogReducer from './features/blogs/blogSlice'
import categoryReducer from './features/categories/categorySlice'

// redux toolkit already includes redux-thunk by default in its middleware
export const store = configureStore({
  reducer: {
    blogs: blogReducer,
    categories: categoryReducer,
  },
})
