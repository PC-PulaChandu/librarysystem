package com.centrallibrary.library.services;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.FineRepository;
import com.centrallibrary.library.Repositories.LoanRepository;
import com.centrallibrary.library.dto.CreateFineRequest;
import com.centrallibrary.library.models.Fine;
import com.centrallibrary.library.models.Loan;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FineService {
	
	private final FineRepository fineRepository;
    private final LoanRepository loanRepository;
    private final MemberService memberService;
	 public List<Fine> getAllFines() {
	        return fineRepository.findAll();
	    }

	    public Fine getFine(Integer id) {
	        return fineRepository.findById(id)
	                .orElseThrow(() -> new RuntimeException("Fine not found"));
	    }
	 // com.centrallibrary.library.services.FineService.java
	    @Transactional
	    public Fine createFine(CreateFineRequest req) {
	        if (req == null) {
	            throw new IllegalArgumentException("Request body is missing");
	        }
	        if (req.getLoanId() == null) {
	            throw new IllegalArgumentException("loanId is required");
	        }
	        if (req.getAmount() == null) {
	            throw new IllegalArgumentException("amount is required");
	        }
	        // optional: validate positive amount
	        if (req.getAmount() <= 0) {
	            throw new IllegalArgumentException("amount must be positive");
	        }

	        // Now safe to call repository.findById(...)
	        Loan loan = loanRepository.findById(req.getLoanId())
	                .orElseThrow(() -> new RuntimeException("Loan not found: " + req.getLoanId()));

	        // Optionally prevent duplicate fine for same loan
	        if (fineRepository.existsByLoan_LoanId(loan.getLoanId())) {
	            throw new RuntimeException("Fine already exists for loan " + loan.getLoanId());
	        }

	        Fine fine = Fine.builder()
	                .loan(loan)
	                .amount(req.getAmount())
	                .paid(false)
	                .build();

	        return fineRepository.save(fine);
	    }

	    @Transactional
	    public Fine payFine(Integer fineId) {
	        Fine f = getFine(fineId);
	        if (f.getPaid() != null && f.getPaid()) return f;
	        f.setPaid(true);
	        f.setPaidDate(LocalDate.now());
	        return fineRepository.save(f);
	    }

	    public List<Fine> getFinesForMember(Integer memberId) {
	    	List<Loan> loans=memberService.getLoansOfMember(memberId);
	        return fineRepository.findByLoanIn(loans);
	    }
}
