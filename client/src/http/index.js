import axios from 'axios'

let api = axios.create({
    withCredentials: true,
    baseURL: 'http://localhost:3333'
})

api.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
    return config
})

api.interceptors.response.use((config) => {
    return config
}, async (error) => {
    let originalRequest = error.config
    try {
        if(error.response.status === 401 && error.config && !error.config._isRetry) {
            originalRequest._isRetry = true
            let response = await axios.get('/api/refresh')
            localStorage.setItem('token', response.data.accessToken)
            return api.request(originalRequest)
        }
    } catch (error) {
        console.log('не авторизован');
    }

    throw error
})
 
export default api