import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'http://localhost:9000/'
});

axiosInstance.interceptors.request.use((config) => {
    console.log('Request Interceptor:', config);
    const token = localStorage.getItem('token');
    if(token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosInstance;