package com.centrallibrary.library.services;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.StaffRepository;
import com.centrallibrary.library.models.Staff;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
@Service
@RequiredArgsConstructor
public class StaffService {
	private final StaffRepository staffRepository;
	private final PasswordEncoder passwordEncoder;
	public List<Staff> getAllStaff() {
		return staffRepository.findAll();
	}

	public Staff getStaffById(Integer id) {
		return staffRepository.findById(id).orElseThrow(() -> new RuntimeException("Staff not found"));
	}

	public Staff createStaff(Staff s) {
		s.setPassword(passwordEncoder.encode(s.getPassword()));
		return staffRepository.save(s);
	}

	public Staff updateStaff(Integer id, Staff updated) {
		Staff existing = getStaffById(id);
		existing.setName(updated.getName());
		existing.setEmail(updated.getEmail());
		existing.setPhone(updated.getPhone());
		existing.setPosition(updated.getPosition());
		// do not change password here unless an explicit method
		return staffRepository.save(existing);
	}

	@Transactional
	public void deleteStaff(Integer id) {
		staffRepository.deleteById(id);
	}
}
