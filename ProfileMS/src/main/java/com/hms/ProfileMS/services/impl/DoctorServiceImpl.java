package com.hms.ProfileMS.services.impl;

import com.hms.ProfileMS.dto.DoctorDTO;
import com.hms.ProfileMS.exception.HmsException;
import com.hms.ProfileMS.repository.DoctorRepository;
import com.hms.ProfileMS.services.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class DoctorServiceImpl implements DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    @Override
    public UUID addDoctor(DoctorDTO doctorDTO) throws HmsException {
        if((doctorDTO.getEmail() != null && doctorRepository.findByEmail(doctorDTO.getEmail()).isPresent()) ||
                (doctorDTO.getLicenseNo() != null && doctorRepository.findByLicenseNo(doctorDTO.getLicenseNo()).isPresent())) {
            throw new HmsException("DOCTOR_ALREADY_EXISTS");
        }
        return doctorRepository.save(doctorDTO.toEntity()).getUserId();
    }

    @Override
    public DoctorDTO getDoctorById(UUID doctorId) throws HmsException {
        return doctorRepository.findById(doctorId).orElseThrow(() -> new HmsException("DOCTOR_NOT_FOUND")).toDTO();
    }

    @Override
    public DoctorDTO updateDoctorDetails(DoctorDTO doctorDTO) throws HmsException {
        DoctorDTO updatedDoctorDetails = null;
        if(doctorRepository.findById(doctorDTO.getUserId()).isPresent()) {
             updatedDoctorDetails = doctorRepository.save(doctorDTO.toEntity()).toDTO();
        } else throw new HmsException("DOCTOR_NOT_FOUND");
        return updatedDoctorDetails;
    }
}
