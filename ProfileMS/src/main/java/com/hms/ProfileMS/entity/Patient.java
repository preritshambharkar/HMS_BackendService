package com.hms.ProfileMS.entity;


import com.hms.ProfileMS.dto.PatientDTO;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.UUID;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @JdbcTypeCode(SqlTypes.CHAR)
    @Column(name = "patientId", columnDefinition = "char(36)", length = 36, nullable = false, updatable = false)
    private UUID patientId;

    @Column(name = "name")
    private String name;

    @Column(name = "phone")
    private String phone;

    @Column(name = "email")
    private String email;

    @Column(name = "dateOfBirth")
    private String dateOfBirth;

    @Column(name = "roles")
    private Roles roles;

    @Column(name = "address")
    private String address;

    @Column(name = "aadherNo",  unique = true)
    private String aadharNo;

    @Column(name = "bloodGroup")
    private BloodGroup bloodGroup;

    @Column(name = "allergies")
    private String allergies;

    @Column(name = "chronicalDisease")
    private String chronicalDisease;

    public PatientDTO toDTO() {
        return new PatientDTO(this.patientId, this.name, this.phone, this.email, this.dateOfBirth, this.roles, this.address, this.aadharNo,
                this.bloodGroup, this.allergies, this.chronicalDisease);
    }
}
