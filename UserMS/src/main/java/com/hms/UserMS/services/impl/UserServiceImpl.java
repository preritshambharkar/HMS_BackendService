package com.hms.UserMS.services.impl;

import com.hms.UserMS.dto.UserDTO;
import com.hms.UserMS.entity.Users;
import com.hms.UserMS.exception.HmsException;
import com.hms.UserMS.repository.UserRepository;
import com.hms.UserMS.services.ProfileService;
import com.hms.UserMS.services.UserServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
public class UserServiceImpl implements UserServices {

    @Autowired
    public UserRepository userRepository;

    @Autowired
    public PasswordEncoder passwordEncoder;

    @Autowired
    private ProfileService profileService;

    @Override
    public void regieterUser(UserDTO user) throws HmsException {
        boolean usr = userRepository.findByEmail(user.getEmail()).isPresent();
        if(usr) {
            throw new HmsException("USER_ALREADY_EXISTS");
        }
        UUID uuid = profileService.addProfile(user);
        System.out.println("profile ID = " + uuid);
        user.setProfileId(uuid);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user.toEntity());
    }

    @Override
    public Users loginUser(UserDTO userDTO) throws HmsException {
        Users userdb = userRepository.findByEmail(userDTO.getEmail()).orElseThrow(() -> new RuntimeException("USER_NOT_FOUND"));
        if(!passwordEncoder.matches(userDTO.getPassword(), userdb.getPassword())) {
            throw new HmsException("INVALID_PASSWORD");
        }
        userdb.setPassword(null);
        return userdb;
    }

    @Override
    public UserDTO getUserById(UUID id) {
        UserDTO user = userRepository.findById(id).orElseThrow(() -> new HmsException("USER_NOT_FOUND")).toDto();
        return user;
    }

    @Override
    public void updateUser(UserDTO user) {

    }

    @Override
    public UserDTO getUserByUserNameOrEmail(String email) throws HmsException {
        try {
            return userRepository.findByEmail(email).orElseThrow(() -> new HmsException("USER_NOT_FOUND")).toDto();
        } catch (Exception e) {
            throw new HmsException("Exception while fetching user details");
        }
    }
}
