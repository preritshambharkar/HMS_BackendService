import axiosInstance from "../intercepters/AxiosIntercepters";

const getPatientProfileDetails = async(patientUUID: any) => {
    const response = await axiosInstance.get(`/v1/profile/patient/getPatient/${patientUUID}`);
    return response.data;
};

const updatePatientProfileDetails = async(patient: any) => {
    const response = await axiosInstance.put(`/v1/profile/patient/updatePatientDetails`, patient);
    return response.data;
};

export {getPatientProfileDetails, updatePatientProfileDetails};