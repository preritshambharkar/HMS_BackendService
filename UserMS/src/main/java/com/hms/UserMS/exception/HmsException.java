package com.hms.UserMS.exception;

import com.hms.UserMS.utility.ErrorInfo;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.io.Serializable;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class HmsException  extends RuntimeException implements Serializable {

    private static final long serialVersionUID = 1L;

    public HmsException(String exception){
        super(exception);
    }

    public HmsException() {
        super("Resource Not Found Exception!!!");
    }

}
