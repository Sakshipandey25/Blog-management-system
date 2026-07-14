import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Blogs from '../pages/Blogs'
import BlogDetails from '../pages/BlogDetails'
import AddBlog from '../pages/AddBlog'
import EditBlog from '../pages/EditBlog'
import Categories from '../pages/Categories'
import NotFound from '../pages/NotFound'

// all app routes are defined here
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:id" element={<BlogDetails />} />
      <Route path="/add-blog" element={<AddBlog />} />
      <Route path="/edit-blog/:id" element={<EditBlog />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
