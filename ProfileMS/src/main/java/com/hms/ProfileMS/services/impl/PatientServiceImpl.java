package com.hms.ProfileMS.services.impl;

import com.hms.ProfileMS.dto.PatientDTO;
import com.hms.ProfileMS.exception.HmsException;
import com.hms.ProfileMS.repository.PatientRepository;
import com.hms.ProfileMS.services.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PatientServiceImpl implements PatientService {

    @Autowired
    private PatientRepository patientRepository;

    @Override
    public UUID addPatient(PatientDTO patient) throws HmsException {
        if((patient.getEmail() != null && patientRepository.findByEmail(patient.getEmail()).isPresent())
                || (patient.getAadharNo() != null && patientRepository.findByAadharNo(patient.getAadharNo()).isPresent())) {
            throw new HmsException("PATIENT_ALREADY_EXISTS");
        }
        return patientRepository.save(patient.toEntity()).getPatientId();
    }

    @Override
    public PatientDTO getPatientById(UUID patientId) throws HmsException {
        return patientRepository.findById(patientId).orElseThrow(() -> new HmsException("PATIENT_NOT_FOUND")).toDTO();
    }

    @Override
    public PatientDTO udpatePatient(PatientDTO patientDTO) throws HmsException {
        PatientDTO updatedPatientDetails = null;
        if(patientRepository.findById(patientDTO.getPatientId()).isPresent()) {
            updatedPatientDetails = patientRepository.save(patientDTO.toEntity()).toDTO();
        } else throw new HmsException("PATIENT_NOT_FOUND");
        return updatedPatientDetails;
    }
}
