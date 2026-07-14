import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCard from '../components/BlogCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal'
import { fetchBlogs, deleteBlog } from '../redux/features/blogs/blogThunk'
import { fetchCategories } from '../redux/features/categories/categoryThunk'

const ITEMS_PER_PAGE = 10

const Blogs = () => {
  const dispatch = useDispatch()
  const { blogs, loading, search, filter, sort, currentPage } = useSelector((state) => state.blogs)

  const [showModal, setShowModal] = useState(false)
  const [blogToDelete, setBlogToDelete] = useState(null)

  useEffect(() => {
    dispatch(fetchBlogs())
    dispatch(fetchCategories())
  }, [dispatch])

  // filter blogs based on search text
  let filteredBlogs = blogs.filter((blog) => {
    const searchLower = search.toLowerCase()
    return (
      blog.title.toLowerCase().includes(searchLower) ||
      blog.author.toLowerCase().includes(searchLower) ||
      blog.description.toLowerCase().includes(searchLower)
    )
  })

  // apply category filter
  if (filter.category) {
    filteredBlogs = filteredBlogs.filter((b) => b.category === filter.category)
  }

  // apply status filter
  if (filter.status) {
    filteredBlogs = filteredBlogs.filter((b) => b.status === filter.status)
  }

  // apply sorting
  if (sort === 'latest') {
    filteredBlogs = [...filteredBlogs].sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
  } else if (sort === 'oldest') {
    filteredBlogs = [...filteredBlogs].sort((a, b) => new Date(a.publishDate) - new Date(b.publishDate))
  } else if (sort === 'az') {
    filteredBlogs = [...filteredBlogs].sort((a, b) => a.title.localeCompare(b.title))
  } else if (sort === 'za') {
    filteredBlogs = [...filteredBlogs].sort((a, b) => b.title.localeCompare(a.title))
  }

  // pagination logic - only show 10 blogs per page
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedBlogs = filteredBlogs.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handleDeleteClick = (id) => {
    setBlogToDelete(id)
    setShowModal(true)
  }

  const confirmDelete = () => {
    dispatch(deleteBlog(blogToDelete))
    setShowModal(false)
    setBlogToDelete(null)
  }

  return (
    <div>
      <h1 className="section-title">All Blogs</h1>

      <div className="filters-bar">
        <SearchBar />
        <CategoryFilter />
      </div>

      {loading ? (
        <Loader />
      ) : paginatedBlogs.length === 0 ? (
        <EmptyState message="No blogs match your search/filter" />
      ) : (
        <div className="blog-grid">
          {paginatedBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} onDeleteClick={handleDeleteClick} />
          ))}
        </div>
      )}

      <Pagination
        totalItems={filteredBlogs.length}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
      />

      <ConfirmDeleteModal
        show={showModal}
        message="Are you sure you want to delete this blog?"
        onConfirm={confirmDelete}
        onCancel={() => setShowModal(false)}
      />
    </div>
  )
}

export default Blogs
