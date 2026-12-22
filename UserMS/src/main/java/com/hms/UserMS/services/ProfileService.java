package com.hms.UserMS.services;

import com.hms.UserMS.dto.UserDTO;
import com.hms.UserMS.entity.Roles;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.UUID;

@Service
public class ProfileService {

    @Autowired
    private WebClient.Builder webBuilder;

    public @Nullable UUID addProfile(UserDTO userDTO) {
        if(userDTO.getRoles().equals(Roles.DOCTOR_ROLES)) {
            return webBuilder.build().post()
                    .uri("http://localhost:8082/v1/profile/doctor/addDoctor").bodyValue(userDTO)
                    .retrieve()
                    .bodyToMono(UUID.class)
                    .block();
        } else if(userDTO.getRoles().equals(Roles.PATIENT_ROLES)) {
            return webBuilder.build().post()
                    .uri("http://localhost:8082/v1/profile/patient/addPatient").bodyValue(userDTO)
                    .retrieve()
                    .bodyToMono(UUID.class)
                    .block();
        }
        return null;
    }
}
