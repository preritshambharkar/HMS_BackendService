import axiosInstance from "../intercepters/AxiosIntercepters";

const getDoctorProfileDetails = async(doctorUUID: any) => {
    axiosInstance.get(`/v1/profile/doctor/getDoctor/${doctorUUID}`)
        .then((response) => {response.data})
        .catch((error: any) => {throw error});
}

const updateDoctorProfileDetails = async(doctor: any) => {
    axiosInstance.put(`/v1/profile/doctor/updateDoctorDetails`)
        .then((response) => {response.data})
        .catch((error: any) => {throw error});
}