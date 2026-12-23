import axiosInstance from "../intercepters/AxiosIntercepters";

const getPatientProfileDetails = async(patientUUID: any) => {
    axiosInstance.get(`/v1/profile/patient/getpatient/${patientUUID}`)
        .then((response) => {response.data})
        .catch((error: any) => {throw error});
}

const updatePatientProfileDetails = async(doctor: any) => {
    axiosInstance.put(`/v1/profile/patient/updatePatientDetails`)
        .then((response) => {response.data})
        .catch((error: any) => {throw error});
}