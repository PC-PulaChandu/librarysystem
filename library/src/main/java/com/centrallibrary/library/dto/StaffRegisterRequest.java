package com.centrallibrary.library.dto;

import lombok.Data;

@Data
public class StaffRegisterRequest {
    private String role;      // should be "STAFF"
    private String name;
    private String email;
    private String password;
    private String phone;
    private String position;
}
