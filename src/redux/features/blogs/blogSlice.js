import { createSlice } from '@reduxjs/toolkit'
import {
  fetchBlogs,
  fetchBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from './blogThunk'

const initialState = {
  blogs: [],
  selectedBlog: null,
  loading: false,
  error: null,
  search: '',
  filter: {
    category: '',
    status: '',
  },
  sort: 'latest',
  currentPage: 1,
}

const blogSlice = createSlice({
  name: 'blogs',
  initialState,
  reducers: {
    // these are normal (non async) reducers used by UI controls
    setSearch: (state, action) => {
      state.search = action.payload
      state.currentPage = 1 // reset page when searching
    },
    setCategoryFilter: (state, action) => {
      state.filter.category = action.payload
      state.currentPage = 1
    },
    setStatusFilter: (state, action) => {
      state.filter.status = action.payload
      state.currentPage = 1
    },
    setSort: (state, action) => {
      state.sort = action.payload
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
    clearSelectedBlog: (state) => {
      state.selectedBlog = null
    },
    // toggle like locally (json-server does not have real like system, so we fake it)
    toggleLike: (state, action) => {
      const blog = state.blogs.find((b) => b.id === action.payload)
      if (blog) {
        blog.liked = !blog.liked
        blog.likes = blog.liked ? blog.likes + 1 : blog.likes - 1
      }
    },
    toggleBookmark: (state, action) => {
      const blog = state.blogs.find((b) => b.id === action.payload)
      if (blog) {
        blog.bookmarked = !blog.bookmarked
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch all blogs
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false
        state.blogs = action.payload
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // fetch single blog
      .addCase(fetchBlogById.pending, (state) => {
        state.loading = true
        state.error = null
        state.selectedBlog = null
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedBlog = action.payload
      })
      .addCase(fetchBlogById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // create blog
      .addCase(createBlog.pending, (state) => {
        state.loading = true
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.loading = false
        state.blogs.push(action.payload)
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // update blog
      .addCase(updateBlog.fulfilled, (state, action) => {
        const index = state.blogs.findIndex((b) => b.id === action.payload.id)
        if (index !== -1) {
          state.blogs[index] = action.payload
        }
      })

      // delete blog
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.filter((b) => b.id !== action.payload)
      })
  },
})

export const {
  setSearch,
  setCategoryFilter,
  setStatusFilter,
  setSort,
  setCurrentPage,
  clearSelectedBlog,
  toggleLike,
  toggleBookmark,
} = blogSlice.actions

export default blogSlice.reducer
