# Blog Management System

A simple Blog Management System built as a college/self project using React.js
for the frontend and JSON Server as a fake backend.

## Tech Stack

- React 19 + Vite
- React Router DOM
- Redux Toolkit + Redux Thunk (for API calls)
- Axios
- React Icons
- React Toastify (for notifications)
- JSON Server (backend)

## Features

- Home page with Hero banner, Featured Blogs, Latest Blogs, Categories, Stats and Newsletter section
- Blog listing page with Search, Filter (category/status), Sort (latest/oldest/A-Z/Z-A) and Pagination (10 per page)
- Blog Details page with related posts, likes, bookmark and a simple comments section
- Add Blog page with form validation
- Edit Blog page (loads existing data and updates)
- Delete Blog with a confirmation modal
- Category management page (Add / Edit / Delete categories)
- Responsive design for desktop, tablet and mobile
- Toast notifications for create/update/delete actions

## Folder Structure

```
src/
  assets/
  components/
    Navbar.jsx
    Footer.jsx
    BlogCard.jsx
    Loader.jsx
    Pagination.jsx
    SearchBar.jsx
    CategoryFilter.jsx
    ConfirmDeleteModal.jsx
    EmptyState.jsx
    Hero.jsx
    FeaturedBlogs.jsx
    LatestBlogs.jsx
  pages/
    Home.jsx
    Blogs.jsx
    BlogDetails.jsx
    AddBlog.jsx
    EditBlog.jsx
    Categories.jsx
    NotFound.jsx
  redux/
    store.js
    features/
      blogs/
        blogSlice.js
        blogThunk.js
      categories/
        categorySlice.js
        categoryThunk.js
  services/
    axiosInstance.js
  utils/
    generateSlug.js
    formatDate.js
    validation.js
  routes/
    AppRoutes.jsx
  App.jsx
  main.jsx
```

## Installation

1. Install dependencies

```bash
npm install
```

2. Start JSON Server (this runs the fake backend on port 3000)

```bash
npm run server
```

or directly:

```bash
json-server --watch db.json --port 3000
```

3. In another terminal, start the React app

```bash
npm run dev
```

4. Open the app in browser at `http://localhost:5173`

## API Endpoints (JSON Server)

Blogs
- GET /blogs
- GET /blogs/:id
- POST /blogs
- PUT /blogs/:id
- DELETE /blogs/:id

Categories
- GET /categories
- POST /categories
- PUT /categories/:id
- DELETE /categories/:id

## Notes

- All API calls go through Redux Thunk (blogThunk.js / categoryThunk.js), the components never call axios directly.
- Likes/Bookmarks are stored locally in redux state for demo purposes (json-server db does get the initial fields but toggle is instant on UI).
- Comments on the Blog Details page are stored in local component state only (not persisted to db.json).

## Screenshots

(Add screenshots of Home page, Blogs page, Blog Details, Add Blog form, Categories page here)

## Author

Made as a practice project to learn React + Redux Toolkit + JSON Server.
