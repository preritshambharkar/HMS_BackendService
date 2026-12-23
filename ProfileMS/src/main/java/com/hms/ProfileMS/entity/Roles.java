package com.hms.ProfileMS.entity;

public enum Roles {

    ADMIN("ADMIN", "ADMIN"),
    DOCTOR_ROLES("DOCTOR_ROLES","DOCTOR_ROLES"),
    PATIENT_ROLES("PATIENT_ROLES", "PATIENT_ROLES");

    private String roles;
    private String val;

    Roles(String roles, String val) {
        this.roles = roles;
        this.val = val;
    }

    public String getRoles() {
        return roles;
    }

    public void setRoles(String roles) {
        this.roles = roles;
    }

    public String getVal() {
        return val;
    }

    public void setVal(String val) {
        this.val = val;
    }
}
