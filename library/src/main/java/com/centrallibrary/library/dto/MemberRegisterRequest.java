package com.centrallibrary.library.dto;

import lombok.Data;

@Data
public class MemberRegisterRequest {
    private String role;      // should be "MEMBER" (from frontend)
    private String name;
    private String email;
    private String password;
    private String phone;
    private String address;
}