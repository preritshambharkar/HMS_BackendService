package com.hms.ProfileMS.dto;

import com.hms.ProfileMS.entity.Doctor;
import com.hms.ProfileMS.entity.Roles;
import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
public class DoctorDTO {

    private UUID userId;

    private String name;

    private String phone;

    @Email
    private String email;

    private String dateOfBirth;

    private Roles roles;

    private String address;

    private String aadharNo;

    private String specialization;

    private String department;

    private String licenseNo;

    private String totalExp;

    private Double consultancyFee = 0.0;

    public Doctor toEntity() {
        return new Doctor(this.userId, this.name, this.phone, this.email, this.dateOfBirth, this.roles, this.address, this.aadharNo,
                this.specialization, this.department, this.licenseNo, this.totalExp, this.consultancyFee);
    }
}
