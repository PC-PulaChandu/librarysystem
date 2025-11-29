package com.centrallibrary.library.services;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.BookRepository;
import com.centrallibrary.library.Repositories.MemberRepository;
import com.centrallibrary.library.Repositories.ReservationRepository;
import com.centrallibrary.library.dto.CreateReservationRequest;
import com.centrallibrary.library.models.Book;
import com.centrallibrary.library.models.Member;
import com.centrallibrary.library.models.Reservation;

import lombok.RequiredArgsConstructor;
@Service
@RequiredArgsConstructor
public class ReservationService {
	private final ReservationRepository reservationRepository;
    private final MemberRepository memberRepository;
    private final BookRepository bookRepository;
    // you can inject LoanService later if you want to actually create a Loan on fulfill

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Reservation getReservation(Integer id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));
    }

    public Reservation createReservation(CreateReservationRequest request) {
    	 if (request.getMemberId() == null || request.getBookId() == null) {
    	        throw new IllegalArgumentException("memberId and bookId must not be null");
    	    }
        Member member = memberRepository.findById(request.getMemberId())
                .orElseThrow(() -> new RuntimeException("Member not found"));

        Book book = bookRepository.findById(request.getBookId())
                .orElseThrow(() -> new RuntimeException("Book not found"));
        String status = book.getStatus();

        // You can decide rules: here we allow reservation only if book is Available
        if (status == null || status.isBlank()) {
            status = "Available";
            book.setStatus(status);
            bookRepository.save(book);
        }
        if ("Available".equalsIgnoreCase(status)) {
            throw new RuntimeException("Book is  available get loan and no need reservation");
        }

        Reservation reservation = Reservation.builder()
                .member(member)
                .book(book)
                .reservationDate(LocalDate.now())
                .status("ACTIVE")
                .build();

        // update book status to Reserved
//        book.setStatus("Reserved");
        bookRepository.save(book);

        return reservationRepository.save(reservation);
    }

    public Reservation cancelReservation(Integer id) {
        Reservation reservation = getReservation(id);

        if (!"ACTIVE".equalsIgnoreCase(reservation.getStatus())) {
            return reservation; // already cancelled/fulfilled
        }

        reservation.setStatus("CANCELLED");
        reservationRepository.save(reservation);

        Book book = reservation.getBook();

        // if no other ACTIVE reservations for this book, free it
        long activeCount = reservationRepository.countByBook_BookIdAndStatus(book.getBookId(), "ACTIVE");
        if (activeCount == 0) {
            book.setStatus("Available");
            bookRepository.save(book);
        }

        return reservation;
    }

    public Reservation fulfillReservation(Integer id) {
        Reservation reservation = getReservation(id);

        if (!"ACTIVE".equalsIgnoreCase(reservation.getStatus())) {
            return reservation;
        }

        Book book = reservation.getBook();

        // basic check
        if (!"Reserved".equalsIgnoreCase(book.getStatus())
                && !"Available".equalsIgnoreCase(book.getStatus())) {
            throw new RuntimeException("Book is not in a reservable state");
        }

        // At this stage you have two choices:
        // 1) just change statuses (simple, enough for your frontend),
        // 2) also create a Loan entry.
        //
        // For now we'll do status changes only; you can later inject LoanService
        // and create a proper Loan.

        reservation.setStatus("FULFILLED");
        reservationRepository.save(reservation);

        // mark book as Borrowed
        book.setStatus("Borrowed");
        bookRepository.save(book);

        return reservation;
    }

    // For member dashboard
    public List<Reservation> getReservationsForMember(Integer memberId) {
        return reservationRepository.findByMember_MemberID(memberId);
    }	
}
