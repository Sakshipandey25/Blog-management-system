import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSearch } from '../redux/features/blogs/blogSlice'

const SearchBar = () => {
  const dispatch = useDispatch()
  const search = useSelector((state) => state.blogs.search)

  const handleChange = (e) => {
    dispatch(setSearch(e.target.value))
  }

  return (
    <input
      type="text"
      placeholder="Search by title, author or description..."
      value={search}
      onChange={handleChange}
      style={{ minWidth: '250px' }}
    />
  )
}

export default SearchBar
