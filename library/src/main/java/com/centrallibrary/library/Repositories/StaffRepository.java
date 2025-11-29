package com.centrallibrary.library.Repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.centrallibrary.library.models.Staff;
public interface StaffRepository extends JpaRepository<Staff,Integer>{
	boolean existsByEmail(String email);
    Optional<Staff> findByEmail(String email);
}
