import axiosInstance from '../intercepters/AxiosIntercepters';

export const registerUser = async(user: any) => {
    return axiosInstance.post('/v1/user/createUser', user)
            .then((response: any) => response.data)
            .catch((error: any) => {throw error;})
}

export const loginUser = async(user: any) => {
    return axiosInstance.post('/v1/user/login', user)
            .then((response: any) => response.data)
            .catch((error: any) => {throw error;})
}
