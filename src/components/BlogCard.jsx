import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FaHeart, FaBookmark, FaEdit, FaTrash, FaRegHeart, FaRegBookmark } from 'react-icons/fa'
import { formatDate } from '../utils/formatDate'
import { toggleLike, toggleBookmark } from '../redux/features/blogs/blogSlice'

// this card is reused in Home page and Blogs page
// showActions prop decides if edit/delete buttons should show (not needed on home page)
const BlogCard = ({ blog, onDeleteClick, showActions = true }) => {
  const dispatch = useDispatch()

  const handleLike = () => {
    dispatch(toggleLike(blog.id))
  }

  const handleBookmark = () => {
    dispatch(toggleBookmark(blog.id))
  }

  return (
    <div className="blog-card">
      <img src={blog.image} alt={blog.title} />
      <div className="blog-card-body">
        <span className="category-badge">{blog.category}</span>
        <h3>{blog.title}</h3>
        <p>{blog.description}</p>

        <div className="blog-meta">
          By {blog.author} &nbsp;|&nbsp; {formatDate(blog.publishDate)}
        </div>

        <span className={`status-badge ${blog.status === 'Published' ? 'status-published' : 'status-draft'}`}>
          {blog.status}
        </span>

        <div className="card-actions">
          <Link to={`/blogs/${blog.id}`} className="btn btn-outline">Read More</Link>

          <button className="icon-btn" onClick={handleLike}>
            {blog.liked ? <FaHeart color="red" /> : <FaRegHeart />} {blog.likes}
          </button>

          <button className="icon-btn" onClick={handleBookmark}>
            {blog.bookmarked ? <FaBookmark color="#2563eb" /> : <FaRegBookmark />}
          </button>

          {showActions && (
            <>
              <Link to={`/edit-blog/${blog.id}`} className="icon-btn">
                <FaEdit />
              </Link>
              <button className="icon-btn" onClick={() => onDeleteClick(blog.id)}>
                <FaTrash />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default BlogCard
