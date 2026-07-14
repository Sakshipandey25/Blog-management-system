import React from 'react'
import { useSelector } from 'react-redux'
import BlogCard from './BlogCard'
import EmptyState from './EmptyState'

// simply shows latest 6 blogs sorted by date
const LatestBlogs = () => {
  const { blogs } = useSelector((state) => state.blogs)

  const latest = [...blogs]
    .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
    .slice(0, 6)

  return (
    <div>
      <h2 className="section-title">Latest Blogs</h2>
      {latest.length === 0 ? (
        <EmptyState message="No blogs found" />
      ) : (
        <div className="blog-grid">
          {latest.map((blog) => (
            <BlogCard key={blog.id} blog={blog} showActions={false} />
          ))}
        </div>
      )}
    </div>
  )
}

export default LatestBlogs
