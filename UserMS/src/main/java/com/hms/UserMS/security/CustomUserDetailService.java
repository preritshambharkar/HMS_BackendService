package com.hms.UserMS.security;

import com.hms.UserMS.dto.UserDTO;
import com.hms.UserMS.exception.HmsException;
import com.hms.UserMS.services.UserServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailService implements UserDetailsService {


    @Autowired
    private UserServices userServices;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        try {
            UserDTO userDTO = userServices.getUserByUserNameOrEmail(email);
            System.out.println(userDTO);
            return new CustomUserDetails(userDTO.getName(), userDTO.getPassword(), userDTO.getUserId(), userDTO.getRoles().getVal(), userDTO.getEmail(), userDTO.getProfileId(),null);
        } catch (Exception e) {
            throw new HmsException("Not able to find user " + e.getMessage());
        }
    }
}

