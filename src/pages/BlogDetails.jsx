import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBlogById, fetchBlogs } from '../redux/features/blogs/blogThunk'
import { toggleLike, toggleBookmark, clearSelectedBlog } from '../redux/features/blogs/blogSlice'
import { formatDate } from '../utils/formatDate'
import Loader from '../components/Loader'
import BlogCard from '../components/BlogCard'
import { FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from 'react-icons/fa'

const BlogDetails = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selectedBlog, blogs, loading } = useSelector((state) => state.blogs)

  // simple local state for comments, not saved to backend
  const [comments, setComments] = useState([
    { id: 1, name: 'Ravi', text: 'Great post! Very helpful.' },
    { id: 2, name: 'Sneha', text: 'Thanks for sharing this.' },
  ])
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    dispatch(fetchBlogById(id))
    // also fetching all blogs so we can show related posts
    if (blogs.length === 0) {
      dispatch(fetchBlogs())
    }
    return () => {
      dispatch(clearSelectedBlog())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleLike = () => {
    dispatch(toggleLike(id))
  }

  const handleBookmark = () => {
    dispatch(toggleBookmark(id))
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (newComment.trim() === '') return
    setComments([...comments, { id: Date.now(), name: 'Guest', text: newComment }])
    setNewComment('')
  }

  if (loading || !selectedBlog) return <Loader />

  const relatedBlogs = blogs
    .filter((b) => b.category === selectedBlog.category && b.id !== selectedBlog.id)
    .slice(0, 3)

  return (
    <div>
      <img src={selectedBlog.image} alt={selectedBlog.title} className="blog-details-cover" />

      <h1>{selectedBlog.title}</h1>
      <p className="blog-meta">
        By {selectedBlog.author} | {formatDate(selectedBlog.publishDate)} | {selectedBlog.category}
      </p>

      <div className="tags-list">
        {selectedBlog.tags && selectedBlog.tags.map((tag, i) => (
          <span className="tag" key={i}>{tag}</span>
        ))}
      </div>

      <div style={{ margin: '15px 0' }}>
        <button className="icon-btn" onClick={handleLike}>
          {selectedBlog.liked ? <FaHeart color="red" /> : <FaRegHeart />} {selectedBlog.likes} Likes
        </button>
        <button className="icon-btn" onClick={handleBookmark} style={{ marginLeft: '15px' }}>
          {selectedBlog.bookmarked ? <FaBookmark color="#2563eb" /> : <FaRegBookmark />} Bookmark
        </button>
      </div>

      <div className="blog-details-content">
        <p>{selectedBlog.content}</p>
      </div>

      {/* related posts section */}
      {relatedBlogs.length > 0 && (
        <div>
          <h2 className="section-title">Related Posts</h2>
          <div className="blog-grid">
            {relatedBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} showActions={false} />
            ))}
          </div>
        </div>
      )}

      {/* comments section, kept simple, just local state */}
      <h2 className="section-title">Comments ({comments.length})</h2>
      <div>
        {comments.map((c) => (
          <div className="comment-box" key={c.id}>
            <strong>{c.name}:</strong> {c.text}
          </div>
        ))}
      </div>

      <form onSubmit={handleAddComment} style={{ marginTop: '15px' }}>
        <div className="form-group">
          <textarea
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows="3"
          ></textarea>
        </div>
        <button className="btn btn-primary" type="submit">Post Comment</button>
      </form>

      <div style={{ marginTop: '20px' }}>
        <Link to="/blogs" className="btn btn-outline">Back to Blogs</Link>
      </div>
    </div>
  )
}

export default BlogDetails
