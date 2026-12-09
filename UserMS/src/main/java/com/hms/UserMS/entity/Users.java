package com.hms.UserMS.entity;


import com.hms.UserMS.dto.UserDTO;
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
@Table(name = "users")
public class Users {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @JdbcTypeCode(SqlTypes.CHAR)
    @Column(name = "userID", columnDefinition = "char(36)", length = 36, nullable = false, updatable = false)
    private UUID userId;

    @Column(name = "name")                                            
    private String name;

    @Column(name = "password", unique = true)
    private String password;

    @Column(name = " ")
    private String phone;

    @Column(name = "email")
    private String email;

    @Column(name = "dateOfBirth")
    private String dateOfBirth;

    @Column(name = "roles")
    private Roles roles;

    @Column(name = "profileId", columnDefinition = "char(36)", length = 36)
    @JdbcTypeCode(SqlTypes.CHAR)
    private UUID profileId;

    public UserDTO toDto() {
        return new UserDTO(this.userId, this.name, this.password, this.phone, this.email, this.dateOfBirth, this.roles, this.profileId);
    }
}
