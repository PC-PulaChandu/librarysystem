package com.centrallibrary.library.Controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.centrallibrary.library.dto.CreateLoanRequest;
import com.centrallibrary.library.models.Loan;
import com.centrallibrary.library.services.LoanService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/loans")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class LoanController {
	private final LoanService loanService;

    @GetMapping
    public List<Loan> getAll() {
        return loanService.getAllLoans();
    }

    @GetMapping("/{id}")
    public Loan getOne(@PathVariable Integer id) {
        return loanService.getLoanById(id);
    }

    @PostMapping
    public ResponseEntity<Loan> create(@RequestBody CreateLoanRequest req) {
        return ResponseEntity.ok(loanService.createLoan(req));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<Loan> markReturned(@PathVariable Integer id) {
        return ResponseEntity.ok(loanService.markLoanReturned(id));
    }

    @GetMapping("/overdue")
    public List<Loan> overdue() {
        return loanService.getOverdueLoans();
    }
}
