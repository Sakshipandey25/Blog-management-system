import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCategoryFilter, setStatusFilter, setSort } from '../redux/features/blogs/blogSlice'

// combined filter and sort dropdowns
const CategoryFilter = () => {
  const dispatch = useDispatch()
  const { categories } = useSelector((state) => state.categories)
  const { filter, sort } = useSelector((state) => state.blogs)

  return (
    <>
      <select
        value={filter.category}
        onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.name}>{cat.name}</option>
        ))}
      </select>

      <select
        value={filter.status}
        onChange={(e) => dispatch(setStatusFilter(e.target.value))}
      >
        <option value="">All Status</option>
        <option value="Published">Published</option>
        <option value="Draft">Draft</option>
      </select>

      <select value={sort} onChange={(e) => dispatch(setSort(e.target.value))}>
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
        <option value="az">A-Z</option>
        <option value="za">Z-A</option>
      </select>
    </>
  )
}

export default CategoryFilter
