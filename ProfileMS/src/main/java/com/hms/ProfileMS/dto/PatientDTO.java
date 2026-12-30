package com.hms.ProfileMS.dto;

import com.hms.ProfileMS.entity.Roles;
import com.hms.ProfileMS.entity.Patient;
import com.hms.ProfileMS.entity.BloodGroup;
import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class PatientDTO {

    private UUID patientId;

    private String name;

    private String phone;

    @Email
    private String email;

    private String dateOfBirth;

    private Roles roles;

    private String address;

    private String aadharNo;

    private BloodGroup bloodGroup;

    private String allergies;

    private String chronicalDisease;

    public Patient toEntity() {
        return new Patient(this.patientId, this.name, this.phone, this.email, this.dateOfBirth, this.roles, this.address, this.aadharNo, this.bloodGroup,
                this.allergies, this.chronicalDisease);
    }
}
