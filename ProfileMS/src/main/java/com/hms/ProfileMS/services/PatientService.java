package com.hms.ProfileMS.services;

import com.hms.ProfileMS.dto.PatientDTO;
import com.hms.ProfileMS.exception.HmsException;

import java.util.UUID;

public interface PatientService {
    public UUID addPatient(PatientDTO patient) throws HmsException;
    public PatientDTO getPatientById(UUID patientId) throws HmsException;
    public PatientDTO udpatePatient(PatientDTO patientDTO) throws HmsException;
}
