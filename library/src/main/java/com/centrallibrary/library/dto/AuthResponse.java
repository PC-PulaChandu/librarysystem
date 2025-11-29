package com.centrallibrary.library.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private Integer id;
    private String name;
    private String email;
    private String role;   // "MEMBER" or "STAFF"
    private String token;  // JWT or dummy string for now
}
