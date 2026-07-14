import { createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../../services/axiosInstance'
import { toast } from 'react-toastify'

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get('/categories')
      return res.data
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch categories')
    }
  }
)

export const createCategory = createAsyncThunk(
  'categories/createCategory',
  async (categoryData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post('/categories', categoryData)
      toast.success('Category added')
      return res.data
    } catch (err) {
      toast.error('Failed to add category')
      return rejectWithValue(err.message)
    }
  }
)

export const updateCategory = createAsyncThunk(
  'categories/updateCategory',
  async ({ id, categoryData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/categories/${id}`, categoryData)
      toast.success('Category updated')
      return res.data
    } catch (err) {
      toast.error('Failed to update category')
      return rejectWithValue(err.message)
    }
  }
)

export const deleteCategory = createAsyncThunk(
  'categories/deleteCategory',
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/categories/${id}`)
      toast.success('Category deleted')
      return id
    } catch (err) {
      toast.error('Failed to delete category')
      return rejectWithValue(err.message)
    }
  }
)
