import axios from 'axios'

// creating one axios instance so we dont have to repeat baseURL everywhere
// rule: never call axios directly inside components, always use this instance via thunks
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default axiosInstance
