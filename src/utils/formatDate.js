// formats date string like 2026-06-20 into 20 Jun 2026
export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const options = { day: '2-digit', month: 'short', year: 'numeric' }
  return date.toLocaleDateString('en-GB', options)
}
