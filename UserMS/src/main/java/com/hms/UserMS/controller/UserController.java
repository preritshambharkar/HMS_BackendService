package com.hms.UserMS.controller;

import com.hms.UserMS.dto.LoginDTO;
import com.hms.UserMS.dto.UserDTO;
import com.hms.UserMS.exception.HmsException;
import com.hms.UserMS.security.JwtService;
import com.hms.UserMS.services.UserServices;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/user")
@Validated
@CrossOrigin
public class UserController {

    @Autowired
    public UserServices userServices;

    @Autowired
    public AuthenticationManager authenticationManager;

    @Autowired
    public UserDetailsService userDetailsService;

    @Autowired
    public JwtService jwtService;


    @RequestMapping(method = RequestMethod.POST, value = "/createUser", produces = "application/json")
    public ResponseEntity<?> createUser(@RequestBody @Valid UserDTO userDTO) throws HmsException {
        userServices.regieterUser(userDTO);
        return new ResponseEntity<>("User have been create successfully", HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginDTO loginDTO) throws HmsException {
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginDTO.getEmail(), loginDTO.getPassword()));
        } catch (Exception e) {
            throw new HmsException("INVALID_CREDENTIALS");
        }
        final UserDetails userDetails = userDetailsService.loadUserByUsername(loginDTO.getEmail());
        String token = jwtService.generateAccessToken(userDetails);
        return new ResponseEntity<>(token, HttpStatus.OK);
    }

    @GetMapping("/test")
    public ResponseEntity<?> testingApi() {
        return new ResponseEntity<>("Testing with JWT Token",HttpStatus.OK);
    }
}
