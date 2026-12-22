package com.hms.ProfileMS.controller;

import com.hms.ProfileMS.dto.PatientDTO;
import com.hms.ProfileMS.exception.HmsException;
import com.hms.ProfileMS.services.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@CrossOrigin
@RequestMapping("/v1/profile/patient")
@Validated
public class PatientController {

    @Autowired
    private PatientService patientService;

    @GetMapping("/getPatient/{patientUUID}")
    public ResponseEntity<?> getPatient(@PathVariable UUID patientUUID) throws HmsException {
        return new ResponseEntity(patientService.getPatientById(patientUUID), HttpStatus.OK);
    }

    @PostMapping("/addPatient")
    public ResponseEntity<?> createPatient(@RequestBody PatientDTO patientDTO) throws HmsException {
        return new ResponseEntity(patientService.addPatient(patientDTO), HttpStatus.CREATED);
    }

    @PutMapping("/updatePatientDetails")
    public ResponseEntity<?> updateDoctorDetails(@RequestBody PatientDTO patientDTO) throws HmsException {
        return new ResponseEntity<>(patientService.udpatePatient(patientDTO), HttpStatus.OK);
    }

}
