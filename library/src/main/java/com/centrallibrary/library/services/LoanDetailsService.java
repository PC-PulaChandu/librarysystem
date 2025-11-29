package com.centrallibrary.library.services;

import java.time.LocalDate;

import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.LoanDetailsRepository;
import com.centrallibrary.library.models.Book;
import com.centrallibrary.library.models.Loan;
import com.centrallibrary.library.models.LoanDetail;
@Service
public class LoanDetailsService {
	private final LoanDetailsRepository ldr;
	public LoanDetailsService(LoanDetailsRepository ldr) {
		this.ldr=ldr;
	}
	public LoanDetail createLoanDetails(Book book,Loan loan,LocalDate returndate) {
		var loan_details=LoanDetail.builder()
				.book(book)
				.loan(loan)
				.actualReturnDate(returndate)
				.build();
		ldr.save(loan_details);
		return loan_details;
	}
}
