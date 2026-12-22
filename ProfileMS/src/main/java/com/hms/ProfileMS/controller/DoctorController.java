package com.hms.ProfileMS.controller;

import com.hms.ProfileMS.dto.DoctorDTO;
import com.hms.ProfileMS.dto.PatientDTO;
import com.hms.ProfileMS.exception.HmsException;
import com.hms.ProfileMS.services.DoctorService;
import com.hms.ProfileMS.services.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;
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
@RequestMapping("/v1/profile/doctor")
@Validated
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @GetMapping("/getPatient/{patientUUID}")
    public ResponseEntity<?> getDoctor(@PathVariable UUID doctorUUID) throws HmsException {
        return new ResponseEntity(doctorService.getDoctorById(doctorUUID), HttpStatus.OK);
    }

    @PostMapping("/addDoctor")
    public ResponseEntity<?> createDoctor(@RequestBody DoctorDTO doctorDTO) throws HmsException {
        return new ResponseEntity(doctorService.addDoctor(doctorDTO), HttpStatus.CREATED);
    }

    @PutMapping("/updatePatientDetails")
    public ResponseEntity<?> updatePatientDetails(@RequestBody DoctorDTO doctorDTO) throws HmsException {
        return new ResponseEntity(doctorService.updateDoctorDetails(doctorDTO), HttpStatus.OK);
    }
}
