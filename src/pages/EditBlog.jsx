import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBlogById, updateBlog } from '../redux/features/blogs/blogThunk'
import { fetchCategories } from '../redux/features/categories/categoryThunk'
import { generateSlug } from '../utils/generateSlug'
import { validateBlogForm } from '../utils/validation'
import Loader from '../components/Loader'

const EditBlog = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { selectedBlog, loading } = useSelector((state) => state.blogs)
  const { categories } = useSelector((state) => state.categories)

  const [formData, setFormData] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    dispatch(fetchBlogById(id))
    dispatch(fetchCategories())
  }, [dispatch, id])

  // once blog data comes from redux, fill the form
  useEffect(() => {
    if (selectedBlog) {
      setFormData({
        ...selectedBlog,
        tags: Array.isArray(selectedBlog.tags) ? selectedBlog.tags.join(', ') : selectedBlog.tags,
      })
    }
  }, [selectedBlog])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validateBlogForm(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const updatedBlog = {
      ...formData,
      slug: generateSlug(formData.title),
      tags: typeof formData.tags === 'string'
        ? formData.tags.split(',').map((t) => t.trim()).filter((t) => t !== '')
        : formData.tags,
    }

    dispatch(updateBlog({ id, blogData: updatedBlog })).then(() => {
      navigate('/blogs')
    })
  }

  if (loading || !formData) return <Loader />

  return (
    <div>
      <h1 className="section-title">Edit Blog</h1>

      <form className="blog-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} />
          {errors.title && <p className="error-text">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label>Author</label>
          <input type="text" name="author" value={formData.author} onChange={handleChange} />
          {errors.author && <p className="error-text">{errors.author}</p>}
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
          {errors.category && <p className="error-text">{errors.category}</p>}
        </div>

        <div className="form-group">
          <label>Short Description</label>
          <textarea name="description" rows="3" value={formData.description} onChange={handleChange}></textarea>
          {errors.description && <p className="error-text">{errors.description}</p>}
        </div>

        <div className="form-group">
          <label>Full Content</label>
          <textarea name="content" rows="6" value={formData.content} onChange={handleChange}></textarea>
          {errors.content && <p className="error-text">{errors.content}</p>}
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input type="text" name="image" value={formData.image} onChange={handleChange} />
          {errors.image && <p className="error-text">{errors.image}</p>}
        </div>

        <div className="form-group">
          <label>Publish Date</label>
          <input type="date" name="publishDate" value={formData.publishDate} onChange={handleChange} />
          {errors.publishDate && <p className="error-text">{errors.publishDate}</p>}
        </div>

        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input type="text" name="tags" value={formData.tags} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            <input type="checkbox" name="featured" checked={formData.featured || false} onChange={handleChange} style={{ width: 'auto', marginRight: '8px' }} />
            Mark as Featured
          </label>
        </div>

        <button type="submit" className="btn btn-primary">Update Blog</button>
      </form>
    </div>
  )
}

export default EditBlog
