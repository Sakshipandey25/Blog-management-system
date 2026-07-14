import React from 'react'
import { useSelector } from 'react-redux'
import BlogCard from './BlogCard'
import EmptyState from './EmptyState'

// shows blogs where featured is true
const FeaturedBlogs = () => {
  const { blogs } = useSelector((state) => state.blogs)
  const featured = blogs.filter((b) => b.featured)

  return (
    <div>
      <h2 className="section-title">Featured Blogs</h2>
      {featured.length === 0 ? (
        <EmptyState message="No featured blogs yet" />
      ) : (
        <div className="blog-grid">
          {featured.map((blog) => (
            <BlogCard key={blog.id} blog={blog} showActions={false} />
          ))}
        </div>
      )}
    </div>
  )
}

export default FeaturedBlogs
