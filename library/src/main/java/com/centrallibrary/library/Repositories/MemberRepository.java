package com.centrallibrary.library.Repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.centrallibrary.library.models.Loan;
import com.centrallibrary.library.models.Member;

public interface MemberRepository extends JpaRepository<Member, Integer> {
	public boolean existsById(int id);
	boolean existsByEmail(String email);
    Optional<Member> findByEmail(String email);
    List<Loan> findByMemberID(Integer id);
}
