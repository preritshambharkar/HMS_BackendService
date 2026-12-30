import type { AxiosResponse } from "axios";
import axiosInstance from "../intercepters/AxiosIntercepters";

const getDoctorProfileDetails = async(doctorUUID: any) => {
    return axiosInstance.get(`/v1/profile/doctor/getDoctor/${doctorUUID}`)
        .then((response: AxiosResponse) => {return response.data})
        .catch((error: any) => {throw error});
}

const updateDoctorProfileDetails = async(doctor: any) => {
    return axiosInstance.put(`/v1/profile/doctor/updateDoctorDetails`, doctor)
        .then((response: AxiosResponse) => {return response.data})
        .catch((error: any) => {throw error});
}

export {getDoctorProfileDetails, updateDoctorProfileDetails};