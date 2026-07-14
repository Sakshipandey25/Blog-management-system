import { createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../../services/axiosInstance'
import { toast } from 'react-toastify'

// fetch all blogs
export const fetchBlogs = createAsyncThunk(
  'blogs/fetchBlogs',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get('/blogs')
      return res.data
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch blogs')
    }
  }
)

// fetch single blog by id
export const fetchBlogById = createAsyncThunk(
  'blogs/fetchBlogById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/blogs/${id}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.message || 'Blog not found')
    }
  }
)

// create new blog
export const createBlog = createAsyncThunk(
  'blogs/createBlog',
  async (blogData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post('/blogs', blogData)
      toast.success('Blog created successfully')
      return res.data
    } catch (err) {
      toast.error('Failed to create blog')
      return rejectWithValue(err.message)
    }
  }
)

// update existing blog
export const updateBlog = createAsyncThunk(
  'blogs/updateBlog',
  async ({ id, blogData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/blogs/${id}`, blogData)
      toast.success('Blog updated successfully')
      return res.data
    } catch (err) {
      toast.error('Failed to update blog')
      return rejectWithValue(err.message)
    }
  }
)

// delete blog
export const deleteBlog = createAsyncThunk(
  'blogs/deleteBlog',
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/blogs/${id}`)
      toast.success('Blog deleted')
      return id
    } catch (err) {
      toast.error('Failed to delete blog')
      return rejectWithValue(err.message)
    }
  }
)
