package com.yaz.be.dto;

import com.yaz.be.model.User;

/** Same 10 fields as User, minus the password - safe to send back to clients. */
public class UserResponse {

    private String firstName;
    private String middleName;
    private String lastName;
    private String username;
    private String aadhar;
    private String pan;
    private String phoneNumber;
    private String address;

    public static UserResponse from(User user) {
        UserResponse r = new UserResponse();
        r.firstName = user.getFirstName();
        r.middleName = user.getMiddleName();
        r.lastName = user.getLastName();
        r.username = user.getUsername();
        r.aadhar = user.getAadhar();
        r.pan = user.getPan();
        r.phoneNumber = user.getPhoneNumber();
        r.address = user.getAddress();
        return r;
    }

    public String getFirstName() { return firstName; }
    public String getMiddleName() { return middleName; }
    public String getLastName() { return lastName; }
    public String getUsername() { return username; }
    public String getAadhar() { return aadhar; }
    public String getPan() { return pan; }
    public String getPhoneNumber() { return phoneNumber; }
    public String getAddress() { return address; }
}
