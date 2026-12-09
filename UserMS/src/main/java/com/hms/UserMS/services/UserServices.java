package com.hms.UserMS.services;

import com.hms.UserMS.dto.UserDTO;
import com.hms.UserMS.entity.Users;
import com.hms.UserMS.exception.HmsException;

import java.util.UUID;

public interface UserServices {
    public void regieterUser(UserDTO user) throws HmsException;
    public Users loginUser(UserDTO user) throws HmsException;
    public UserDTO getUserById(UUID id) throws HmsException;
    public void updateUser(UserDTO user);
    UserDTO getUserByUserNameOrEmail(String username) throws HmsException;
}
