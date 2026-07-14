import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../redux/features/categories/categoryThunk'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal'
import { FaEdit, FaTrash } from 'react-icons/fa'

const Categories = () => {
  const dispatch = useDispatch()
  const { categories, loading } = useSelector((state) => state.categories)

  const [formData, setFormData] = useState({ name: '', description: '' })
  const [editingId, setEditingId] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState(null)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.name.trim() === '') {
      alert('Category name is required')
      return
    }

    if (editingId) {
      dispatch(updateCategory({ id: editingId, categoryData: formData }))
      setEditingId(null)
    } else {
      dispatch(createCategory(formData))
    }

    setFormData({ name: '', description: '' })
  }

  const handleEditClick = (category) => {
    setFormData({ name: category.name, description: category.description })
    setEditingId(category.id)
  }

  const handleDeleteClick = (id) => {
    setCategoryToDelete(id)
    setShowModal(true)
  }

  const confirmDelete = () => {
    dispatch(deleteCategory(categoryToDelete))
    setShowModal(false)
  }

  return (
    <div>
      <h1 className="section-title">Categories</h1>

      {/* form for add/edit category */}
      <form className="blog-form" onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <div className="form-group">
          <label>Category Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" rows="2" value={formData.description} onChange={handleChange}></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          {editingId ? 'Update Category' : 'Add Category'}
        </button>
      </form>

      {loading ? (
        <Loader />
      ) : categories.length === 0 ? (
        <EmptyState message="No categories found" />
      ) : (
        <div className="category-list">
          {categories.map((cat) => (
            <div className="category-item" key={cat.id}>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
              <div className="card-actions">
                <button className="icon-btn" onClick={() => handleEditClick(cat)}><FaEdit /></button>
                <button className="icon-btn" onClick={() => handleDeleteClick(cat.id)}><FaTrash /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDeleteModal
        show={showModal}
        message="Are you sure you want to delete this category?"
        onConfirm={confirmDelete}
        onCancel={() => setShowModal(false)}
      />
    </div>
  )
}

export default Categories
