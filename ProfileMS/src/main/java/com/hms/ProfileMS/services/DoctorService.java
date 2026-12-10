package com.hms.ProfileMS.services;

import com.hms.ProfileMS.dto.DoctorDTO;
import com.hms.ProfileMS.exception.HmsException;

import java.util.UUID;

public interface DoctorService {
    public UUID addDoctor(DoctorDTO doctorDTO) throws HmsException;
    public DoctorDTO getDoctorById(UUID doctorId) throws HmsException;
    public DoctorDTO updateDoctorDetails(DoctorDTO doctorDTO) throws HmsException;
}
