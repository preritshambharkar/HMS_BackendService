package com.hms.ProfileMS.entity;

import com.hms.ProfileMS.dto.DoctorDTO;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Entity
@Data
@ToString
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @JdbcTypeCode(SqlTypes.CHAR)
    @Column(name = "userID", columnDefinition = "char(36)", length = 36, nullable = false, updatable = false)
    private UUID userId;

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

    @Column(name = "specialization")
    private String specialization;

    @Column(name = "department")
    private String department;

    @Column(name = "licenseNo", unique = true)
    private String licenseNo;

    @Column(name = "totalExp")
    private String totalExp;

    @Column(name = "consultancyFee")
    private Double consultancyFee;

    public DoctorDTO toDTO() {
        return new DoctorDTO(this.userId, this.name, this.phone, this.email, this.dateOfBirth, this.roles, this.address, this.aadharNo,
                this.specialization, this.department, this.licenseNo, this.totalExp, this.consultancyFee);
    }

}
