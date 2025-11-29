package com.centrallibrary.library.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.centrallibrary.library.models.Fine;
import com.centrallibrary.library.models.Loan;

public interface FineRepository extends JpaRepository<Fine, Integer> {
	List<Fine> findByLoanIn(List<Loan> loans);
//	List<Fine> findByLoan_Member_MemberID(Integer memberId);
    boolean existsByLoan_LoanId(Integer loanId);
}
