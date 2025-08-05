package com.ocio.esd.model;

public class AppRole {
    private Long esdRoleId;
    private Long applicationId;
    private String applicationRole;

    // Default constructor
    public AppRole() {}

    // Parameterized constructor
    public AppRole(Long esdRoleId, Long applicationId, String applicationRole) {
        this.esdRoleId = esdRoleId;
        this.applicationId = applicationId;
        this.applicationRole = applicationRole;
    }

    // Getters and Setters
    public Long getEsdRoleId() {
        return esdRoleId;
    }

    public void setEsdRoleId(Long esdRoleId) {
        this.esdRoleId = esdRoleId;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public String getApplicationRole() {
        return applicationRole;
    }

    public void setApplicationRole(String applicationRole) {
        this.applicationRole = applicationRole;
    }
}
