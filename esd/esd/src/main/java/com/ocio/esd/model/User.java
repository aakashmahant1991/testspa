package com.ocio.esd.model;

import java.util.List;

public class User {

    private Long id;
    private String userName;
    private String userFirstName;
    private String userLastName;
    private boolean isRecAdmin;
    private boolean isActive;


    // Constructors
    public User() {}

    public User(String userName, String userFirstName, String userLastName, boolean isRecAdmin, boolean isActive) {
        this.userName = userName;
        this.userFirstName = userFirstName;
        this.userLastName = userLastName;
        this.isRecAdmin = isRecAdmin;
        this.isActive = isActive;
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserFirstName() {
        return userFirstName;
    }

    public void setUserFirstName(String userFirstName) {
        this.userFirstName = userFirstName;
    }

    public String getUserLastName() {
        return userLastName;
    }

    public void setUserLastName(String userLastName) {
        this.userLastName = userLastName;
    }

    public boolean isRecAdmin() {
        return isRecAdmin;
    }

    public void setRecAdmin(boolean recAdmin) {
        isRecAdmin = recAdmin;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

}
