package com.centrallibrary.library.services;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.MemberRepository;
import com.centrallibrary.library.Repositories.StaffRepository;
import com.centrallibrary.library.dto.AuthResponse;
import com.centrallibrary.library.dto.LoginRequest;
import com.centrallibrary.library.dto.MemberRegisterRequest;
import com.centrallibrary.library.dto.StaffRegisterRequest;
import com.centrallibrary.library.models.Member;
import com.centrallibrary.library.models.Staff;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final MemberRepository memberRepository;
    private final StaffRepository staffRepository;
    private final PasswordEncoder passwordEncoder;
    // later you can add JwtService here

    public AuthResponse registerMember(MemberRegisterRequest request) {
        // 1. Check if email already exists (optional but recommended)
        if (memberRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Member email already registered");
        }

        // 2. Create Member entity
        Member member = new Member();
        member.setName(request.getName());
        member.setEmail(request.getEmail());
        member.setPhone(request.getPhone());
        member.setAddress(request.getAddress());
        member.setPassword(passwordEncoder.encode(request.getPassword()));

        // 3. Save to DB
        Member saved = memberRepository.save(member);

        // 4. Create token (for now dummy; later use JWT)
        String token = "dummy-token-for-" + saved.getMemberID();

        // 5. Build response
        return AuthResponse.builder()
                .id(saved.getMemberID())
                .name(saved.getName())
                .email(saved.getEmail())
                .role("MEMBER")
                .token(token)
                .build();
    }

    public AuthResponse registerStaff(StaffRegisterRequest request) {
        if (staffRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Staff email already registered");
        }

        Staff staff = new Staff();
        staff.setName(request.getName());
        staff.setEmail(request.getEmail());
        staff.setPhone(request.getPhone());
        staff.setPosition(request.getPosition());
        staff.setPassword(passwordEncoder.encode(request.getPassword()));

        Staff saved = staffRepository.save(staff);

        String token = "dummy-token-for-staff-" + saved.getStaffId();

        return AuthResponse.builder()
                .id(saved.getStaffId())
                .name(saved.getName())
                .email(saved.getEmail())
                .role("STAFF")
                .token(token)
                .build();
    }
    public AuthResponse login(LoginRequest request) {
        // 1. Try member
        var memberOpt = memberRepository.findByEmail(request.getEmail());
        if (memberOpt.isPresent()) {
            var member = memberOpt.get();
            if (!passwordEncoder.matches(request.getPassword(), member.getPassword())) {
                throw new RuntimeException("Invalid credentials");
            }
            String token = "dummy-token-for-member-" + member.getMemberID(); // later: real JWT
            return AuthResponse.builder()
                    .id(member.getMemberID())
                    .name(member.getName())
                    .email(member.getEmail())
                    .role("MEMBER")
                    .token(token)
                    .build();
        }

        // 2. Try staff
        var staffOpt = staffRepository.findByEmail(request.getEmail());
        if (staffOpt.isPresent()) {
            var staff = staffOpt.get();
            if (!passwordEncoder.matches(request.getPassword(), staff.getPassword())) {
                throw new RuntimeException("Invalid credentials");
            }
            String token = "dummy-token-for-staff-" + staff.getStaffId();
            return AuthResponse.builder()
                    .id(staff.getStaffId())
                    .name(staff.getName())
                    .email(staff.getEmail())
                    .role("STAFF")
                    .token(token)
                    .build();
        }

        throw new RuntimeException("User not found");
    }

}


