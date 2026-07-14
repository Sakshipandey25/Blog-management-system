// simple function to convert a title into a url friendly slug
export const generateSlug = (title) => {
  if (!title) return ''
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
}
