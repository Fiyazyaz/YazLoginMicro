package com.yaz.be.model;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Represents a user account. All 10 fields map directly to the redis hash
 * stored at key "user:{username}".
 */
public class User {

    private String firstName;
    private String middleName;
    private String lastName;
    private String username;
    private String password;   // stored as a bcrypt hash, never plain text
    private String aadhar;
    private String pan;
    private String phoneNumber;
    private String address;

    public User() {
    }

    /** Converts this User into a Map<String,String> for storage as a redis hash. */
    public Map<String, String> toMap() {
        Map<String, String> map = new LinkedHashMap<>();
        map.put("firstName", nullToEmpty(firstName));
        map.put("middleName", nullToEmpty(middleName));
        map.put("lastName", nullToEmpty(lastName));
        map.put("username", nullToEmpty(username));
        map.put("password", nullToEmpty(password));
        map.put("aadhar", nullToEmpty(aadhar));
        map.put("pan", nullToEmpty(pan));
        map.put("phoneNumber", nullToEmpty(phoneNumber));
        map.put("address", nullToEmpty(address));
        return map;
    }

    /** Rebuilds a User from a redis hash. */
    public static User fromMap(Map<String, String> map) {
        User user = new User();
        user.setFirstName(map.get("firstName"));
        user.setMiddleName(map.get("middleName"));
        user.setLastName(map.get("lastName"));
        user.setUsername(map.get("username"));
        user.setPassword(map.get("password"));
        user.setAadhar(map.get("aadhar"));
        user.setPan(map.get("pan"));
        user.setPhoneNumber(map.get("phoneNumber"));
        user.setAddress(map.get("address"));
        return user;
    }

    private static String nullToEmpty(String s) {
        return s == null ? "" : s;
    }

    // --- getters / setters ---

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getMiddleName() {
        return middleName;
    }

    public void setMiddleName(String middleName) {
        this.middleName = middleName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getAadhar() {
        return aadhar;
    }

    public void setAadhar(String aadhar) {
        this.aadhar = aadhar;
    }

    public String getPan() {
        return pan;
    }

    public void setPan(String pan) {
        this.pan = pan;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}
