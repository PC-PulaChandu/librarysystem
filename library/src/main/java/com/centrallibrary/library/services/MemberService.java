package com.centrallibrary.library.services;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.FineRepository;
import com.centrallibrary.library.Repositories.LoanRepository;
import com.centrallibrary.library.Repositories.MemberRepository;
import com.centrallibrary.library.Repositories.ReservationRepository;
import com.centrallibrary.library.models.Fine;
import com.centrallibrary.library.models.Loan;
import com.centrallibrary.library.models.Member;
import com.centrallibrary.library.models.Reservation;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MemberService {
	private final MemberRepository mr;
	private final LoanRepository lr;
	private final ReservationRepository rr;
	private final FineRepository fr;
	private final PasswordEncoder passwordEncoder;
	// retriving
	public List<Member> getAllMembers() {
        return mr.findAll();
    }

    public Member getMemberById(Integer id) {
        return mr.findById(id)
                .orElseThrow(() -> new RuntimeException("Member not found"));
    }

    public Member createMember(Member m) {
        // you can add validation if needed
    	m.setPassword(passwordEncoder.encode(m.getPassword()));
        return mr.save(m);
    }

    public Member updateMember(Integer id, Member updated) {
        Member existing = getMemberById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setAddress(updated.getAddress());
        return mr.save(existing);
    }

    public void deleteMember(Integer id) {
        mr.deleteById(id);
    }

    public List<Loan> getLoansOfMember(Integer memberId) {
        return lr.findByMemberID(memberId);
    }

    public List<Reservation> getReservationsOfMember(Integer memberId) {
        return rr.findByMemberID(memberId);
    }

    public List<Fine> getFinesOfMember(Integer memberId) {
    	List<Loan> loans=mr.findByMemberID(memberId);
        return fr.findByLoanIn(loans);
    }
}
