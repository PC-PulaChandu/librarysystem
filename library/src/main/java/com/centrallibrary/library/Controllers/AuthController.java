package com.centrallibrary.library.Controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.centrallibrary.library.dto.AuthResponse;
import com.centrallibrary.library.dto.LoginRequest;
import com.centrallibrary.library.dto.MemberRegisterRequest;
import com.centrallibrary.library.dto.StaffRegisterRequest;
import com.centrallibrary.library.services.AuthService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // or your frontend URL
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register/member")
    public ResponseEntity<AuthResponse> registerMember(@RequestBody MemberRegisterRequest request) {
    	System.out.println("callinggg        .........................................");
        AuthResponse response = authService.registerMember(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register/staff")
    public ResponseEntity<AuthResponse> registerStaff(@RequestBody StaffRegisterRequest request) {
        AuthResponse response = authService.registerStaff(request);
        return ResponseEntity.ok(response);
    }

    // later: @PostMapping("/login") here as well
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

}
