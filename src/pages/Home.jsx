import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Hero from '../components/Hero'
import FeaturedBlogs from '../components/FeaturedBlogs'
import LatestBlogs from '../components/LatestBlogs'
import Loader from '../components/Loader'
import { fetchBlogs } from '../redux/features/blogs/blogThunk'
import { fetchCategories } from '../redux/features/categories/categoryThunk'

const Home = () => {
  const dispatch = useDispatch()
  const { blogs, loading } = useSelector((state) => state.blogs)
  const { categories } = useSelector((state) => state.categories)

  // fetch blogs and categories once when page loads
  useEffect(() => {
    dispatch(fetchBlogs())
    dispatch(fetchCategories())
  }, [dispatch])

  const publishedCount = blogs.filter((b) => b.status === 'Published').length
  const draftCount = blogs.filter((b) => b.status === 'Draft').length

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for subscribing!')
  }

  if (loading) return <Loader />

  return (
    <div>
      <Hero />

      {/* stats cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h2>{blogs.length}</h2>
          <p>Total Blogs</p>
        </div>
        <div className="stat-card">
          <h2>{categories.length}</h2>
          <p>Categories</p>
        </div>
        <div className="stat-card">
          <h2>{publishedCount}</h2>
          <p>Published</p>
        </div>
        <div className="stat-card">
          <h2>{draftCount}</h2>
          <p>Drafts</p>
        </div>
      </div>

      <FeaturedBlogs />
      <LatestBlogs />

      {/* categories list */}
      <h2 className="section-title">Browse Categories</h2>
      <div className="tags-list">
        {categories.map((cat) => (
          <span key={cat.id} className="tag">{cat.name}</span>
        ))}
      </div>

      {/* newsletter section, just for UI, not connected to backend */}
      <div className="newsletter">
        <h2>Subscribe to our Newsletter</h2>
        <p>Get the latest blogs delivered to your inbox</p>
        <form onSubmit={handleNewsletterSubmit}>
          <input type="email" placeholder="Enter your email" required />
          <button className="btn btn-primary" type="submit">Subscribe</button>
        </form>
      </div>
    </div>
  )
}

export default Home
