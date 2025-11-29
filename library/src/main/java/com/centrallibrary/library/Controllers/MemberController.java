package com.centrallibrary.library.Controllers;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.centrallibrary.library.models.Fine;
import com.centrallibrary.library.models.Loan;
import com.centrallibrary.library.models.Member;
import com.centrallibrary.library.models.Reservation;
import com.centrallibrary.library.services.MemberService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/api/members")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class MemberController {
	private final MemberService ms;
	// STAFF: get all members
    @GetMapping
    public List<Member> getAll() {
        return ms.getAllMembers();
    }

    // STAFF: get one member
    @GetMapping("/{id}")
    public Member getOne(@PathVariable Integer id) {
        return ms.getMemberById(id);
    }

    // STAFF: create member (used by MembersPage)
    @PostMapping
    public Member create(@RequestBody Member m) {
        return ms.createMember(m);
    }

    // STAFF: update member
    @PutMapping("/{id}")
    public Member update(@PathVariable Integer id, @RequestBody Member m) {
        return ms.updateMember(id, m);
    }

    // STAFF: delete member
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        ms.deleteMember(id);
    }

    // MEMBER DASHBOARD: loans of a member
    @GetMapping("/{id}/loans")
    public List<Loan> getLoans(@PathVariable Integer id) {
        return ms.getLoansOfMember(id);
    }

    // MEMBER DASHBOARD: reservations of a member
    @GetMapping("/{id}/reservations")
    public List<Reservation> getReservations(@PathVariable Integer id) {
        return ms.getReservationsOfMember(id);
    }

    // MEMBER DASHBOARD: fines of a member
    @GetMapping("/{id}/fines")
    public List<Fine> getFines(@PathVariable Integer id) {
        return ms.getFinesOfMember(id);
    }
}
