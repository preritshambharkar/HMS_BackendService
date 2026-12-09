package com.hms.ProfileMS.exception;

import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.io.Serializable;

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
