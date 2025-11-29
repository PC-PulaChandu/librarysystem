package com.centrallibrary.library.services;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.BookRepository;
import com.centrallibrary.library.Repositories.LoanDetailsRepository;
import com.centrallibrary.library.Repositories.LoanRepository;
import com.centrallibrary.library.Repositories.MemberRepository;
import com.centrallibrary.library.Repositories.StaffRepository;
import com.centrallibrary.library.dto.CreateLoanRequest;
import com.centrallibrary.library.models.Book;
import com.centrallibrary.library.models.Loan;
import com.centrallibrary.library.models.LoanDetail;
import com.centrallibrary.library.models.LoanDetailId;
import com.centrallibrary.library.models.Member;
import com.centrallibrary.library.models.Staff;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class LoanService {
	private final LoanRepository loanRepository;
    private final LoanDetailsRepository loanDetailsRepository;
    private final MemberRepository memberRepository;
    private final StaffRepository staffRepository;
    private final BookRepository bookRepository;

    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

    public Loan getLoanById(Integer id) {
        return loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found"));
    }
    public List<Loan> getLoansForMember(Integer memberId) {
        return loanRepository.findByMemberID(memberId);
    }

    public Loan createLoan(CreateLoanRequest request) {
        Member member = memberRepository.findById(request.getMemberId())
                .orElseThrow(() -> new RuntimeException("Member not found"));
        Staff staff = staffRepository.findById(request.getStaffId())
                .orElseThrow(() -> new RuntimeException("Staff not found"));

        // 1. Create Loan
        Loan loan = new Loan();
        loan.setMember(member);
        loan.setStaff(staff);
        loan.setLoanDate(LocalDate.now());
        loan.setReturnDate(request.getReturnDate());

        Loan savedLoan = loanRepository.save(loan);

        // 2. For each book, create Loan_Detail and mark book as Borrowed
        for (Integer bookId : request.getBookIds()) {
            Book book = bookRepository.findById(bookId)
                    .orElseThrow(() -> new RuntimeException("Book not found: " + bookId));
            String status = book.getStatus();

            // You can decide rules: here we allow reservation only if book is Available
            if (status == null || status.isBlank()) {
                status = "Available";
                book.setStatus(status);
                bookRepository.save(book);
            }
            if (!"Available".equalsIgnoreCase(book.getStatus())) {
                throw new RuntimeException("Book is not available: " + bookId);
            }

            // create loan detail
            LoanDetail ld = new LoanDetail();
            LoanDetailId ldId = new LoanDetailId(loan.getLoanId(), book.getBookId());
            ld.setId(ldId);
            ld.setLoan(savedLoan);
            ld.setBook(book);
            ld.setDueDate(request.getReturnDate()); // or however your entity is defined
            loanDetailsRepository.save(ld);

            // update book status
            book.setStatus("Borrowed");
            bookRepository.save(book);
        }

        return savedLoan;
    }
    @Transactional
    public Loan markLoanReturned(Integer id) {
    	Loan loan = getLoanById(id);
        if (loan.getReturned() != null && loan.getReturned()) {
            return loan; // already returned
        }

        // mark details
        List<LoanDetail> details = loanDetailsRepository.findByLoanId(id);
        for (LoanDetail ld : details) {
            ld.setActualReturnDate(LocalDate.now());
            loanDetailsRepository.save(ld);

            Book b = ld.getBook();
            // If there are ACTIVE reservations for this book, keep it Available 
            // and let reservation handling decide fulfillment.
            b.setStatus("Available");
            bookRepository.save(b);
        }

        loan.setReturned(true);
        loanRepository.save(loan);
        return loan;
    }


    public List<Loan> getOverdueLoans() {
        LocalDate today = LocalDate.now();
        // simplest: all loans whose Return_Date is before today
        // (optionally only those not returned)
        return loanRepository.findByReturnDateBefore(today);
    }
}
