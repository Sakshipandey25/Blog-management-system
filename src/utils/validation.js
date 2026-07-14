// basic validation function for the Add/Edit blog form
// returns an object with error messages, empty object means no errors
export const validateBlogForm = (formData) => {
  const errors = {}

  if (!formData.title || formData.title.trim().length < 5) {
    errors.title = 'Title must be at least 5 characters long'
  }

  if (!formData.author || formData.author.trim() === '') {
    errors.author = 'Author name is required'
  }

  if (!formData.category || formData.category.trim() === '') {
    errors.category = 'Please select a category'
  }

  if (!formData.description || formData.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters long'
  }

  if (!formData.content || formData.content.trim().length < 20) {
    errors.content = 'Content must be at least 20 characters long'
  }

  if (!formData.publishDate) {
    errors.publishDate = 'Publish date is required'
  }

  if (!formData.image || !isValidImageUrl(formData.image)) {
    errors.image = 'Please enter a valid image URL'
  }

  return errors
}

// very simple check, just checking if url starts with http
const isValidImageUrl = (url) => {
  return url.startsWith('http://') || url.startsWith('https://')
}
