package com.hms.UserMS.dto;

import com.hms.UserMS.entity.Roles;
import com.hms.UserMS.entity.Users;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class UserDTO {

    private UUID userId;

    @NotBlank(message = "Name cannot be blank")
    private String name;

    @NotEmpty
    @NotBlank(message = "Password cannot be blank")
    private String password;

    @NotBlank(message = "phone cannot be empty")
    @NotEmpty
    private String phone;

    @Email
    private String email;

    private String dateOfBirth;

    private Roles roles;

    private UUID profileId;

    public Users toEntity() {
        return new Users(this.userId, this.name, this.password, this.phone, this.email, this.dateOfBirth, this.roles, this.profileId);
    }

}
